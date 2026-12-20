package de.peckventure.game;

// ============================================================
//  Peckventure – Mehrspieler-Server fürs Handy
//  Gleiches Protokoll wie desktop/src/mpserver.js: der Host-Spieler hält die Welt,
//  der Server verteilt nur Nachrichten. Reines Java (kein Android nötig),
//  damit er auch auf dem PC getestet werden kann:
//    javac -d out PeckServer.java && java -cp out de.peckventure.game.PeckServer 24680
// ============================================================

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.ByteArrayOutputStream;
import java.io.EOFException;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.Charset;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.atomic.AtomicInteger;

public class PeckServer {
    public static final int PROTO = 1;
    public static final int MAX_PLAYERS = 8;
    static final int MAX_MSG = 96 * 1024 * 1024;
    static final Charset UTF8 = Charset.forName("UTF-8");
    static final Charset LATIN1 = Charset.forName("ISO-8859-1");
    static final Set<String> KEYS = new HashSet<>(Arrays.asList("t", "proto", "name", "host", "to"));
    static final byte[] POISON = new byte[0];

    public final int port;
    private final ServerSocket ss;
    private volatile boolean running = true;
    private final AtomicInteger nextId = new AtomicInteger(1);
    private final List<Conn> clients = new ArrayList<>();      // angemeldete Spieler (unter Sperre "this")
    private final Set<Conn> all = Collections.synchronizedSet(new HashSet<Conn>());
    private Conn host;

    private PeckServer(ServerSocket ss, int port) { this.ss = ss; this.port = port; }

    /** Startet den Server auf dem Port oder einem der nächsten vier freien. */
    public static PeckServer open(int port) throws IOException {
        IOException last = null;
        for (int p = port; p < port + 5; p++) {
            ServerSocket s = new ServerSocket();
            try {
                s.setReuseAddress(true);
                s.bind(new InetSocketAddress(p));
                final PeckServer srv = new PeckServer(s, p);
                Thread t = new Thread(new Runnable() { public void run() { srv.acceptLoop(); } }, "peck-accept");
                t.setDaemon(true);
                t.start();
                return srv;
            } catch (IOException e) {
                last = e;
                try { s.close(); } catch (IOException ignored) { }
            }
        }
        throw last != null ? last : new IOException("Port belegt");
    }

    public void stop() {
        running = false;
        try { ss.close(); } catch (IOException ignored) { }
        List<Conn> copy;
        synchronized (all) { copy = new ArrayList<>(all); }
        for (Conn c : copy) c.close();
    }

    public boolean isRunning() { return running; }

    private void acceptLoop() {
        while (running) {
            try {
                Socket s = ss.accept();
                Conn c = new Conn(s, nextId.getAndIncrement());
                all.add(c);
                c.start();
            } catch (IOException e) {
                if (!running) break;
            }
        }
    }

    // ---------------------------------------------------------
    //  Nachrichten verteilen (gleiche Regeln wie der PC-Server)
    // ---------------------------------------------------------
    synchronized void onMessage(Conn c, String s) {
        Map<String, Object> m = Json.top(s, KEYS);
        Object t = m.get("t");
        if ("ping".equals(t)) {
            c.sendText("{\"t\":\"pong\",\"proto\":" + PROTO + ",\"name\":" + Json.str(host != null ? host.name : "")
                    + ",\"open\":" + (host != null) + ",\"players\":" + clients.size() + ",\"max\":" + MAX_PLAYERS + "}");
            c.close();
            return;
        }
        if ("hello".equals(t)) {
            if (c.member) return;
            Object pv = m.get("proto");
            if (!(pv instanceof Double) || ((Double) pv).intValue() != PROTO) {
                error(c, "Andere Spielversion - bitte beide auf die neueste Version aktualisieren.");
                return;
            }
            if (clients.size() >= MAX_PLAYERS) { error(c, "Die Welt ist voll (" + MAX_PLAYERS + " Spieler)."); return; }
            Object nm = m.get("name");
            String name = nm instanceof String && !((String) nm).isEmpty() ? (String) nm : "Specht";
            if (name.length() > 16) name = name.substring(0, 16);
            c.name = name;
            clients.add(c);
            c.member = true;
            if (Boolean.TRUE.equals(m.get("host")) && host == null) {
                host = c;
                c.ready = true;
                c.sendText("{\"t\":\"welcome\",\"id\":" + c.id + ",\"host\":true}");
            } else if (host == null) {
                error(c, "Hier ist noch keine Welt geöffnet.");
            } else {
                c.sendText("{\"t\":\"welcome\",\"id\":" + c.id + ",\"host\":false}");
                host.sendText("{\"t\":\"need-world\",\"id\":" + c.id + ",\"name\":" + Json.str(c.name) + "}");
            }
            return;
        }
        if (!c.member) return;
        if ("world".equals(t) && c == host) {
            // Weltdaten nur an den neuen Spieler, danach gehört er dazu
            Object to = m.get("to");
            int tid = to instanceof Double ? ((Double) to).intValue() : -1;
            Conn target = null;
            for (Conn x : clients) if (x.id == tid) target = x;
            if (target == null) return;
            target.sendText(s);
            target.ready = true;
            StringBuilder sb = new StringBuilder("{\"t\":\"roster\",\"list\":[");
            boolean first = true;
            for (Conn x : clients) {
                if (x == target || !x.ready) continue;
                if (!first) sb.append(',');
                first = false;
                sb.append("{\"id\":").append(x.id).append(",\"name\":").append(Json.str(x.name)).append('}');
            }
            sb.append("]}");
            target.sendText(sb.toString());
            broadcast(target, "{\"t\":\"join\",\"id\":" + target.id + ",\"name\":" + Json.str(target.name) + "}");
            return;
        }
        broadcast(c, Json.withFrom(s, c.id));
    }

    synchronized void onClose(Conn c) {
        all.remove(c);
        if (!c.member) return;
        c.member = false;
        clients.remove(c);
        if (c == host) {
            host = null;
            List<Conn> rest = new ArrayList<>(clients);
            clients.clear();
            for (Conn x : rest) {
                x.member = false;
                x.sendText("{\"t\":\"hostgone\"}");
                x.close();
            }
        } else {
            broadcast(c, "{\"t\":\"left\",\"id\":" + c.id + ",\"name\":" + Json.str(c.name) + "}");
        }
    }

    private void error(Conn c, String msg) {
        c.sendText("{\"t\":\"error\",\"msg\":" + Json.str(msg) + "}");
        c.close();
    }

    private void broadcast(Conn from, String s) {
        byte[] f = frame(1, s.getBytes(UTF8));
        for (Conn x : clients) if (x != from && x.ready) x.enqueue(f);
    }

    // ---------------------------------------------------------
    //  WebSocket (RFC 6455), nur was das Spiel braucht
    // ---------------------------------------------------------
    static byte[] frame(int op, byte[] p) {
        int n = p.length, h = n < 126 ? 2 : n < 65536 ? 4 : 10;
        byte[] f = new byte[h + n];
        f[0] = (byte) (0x80 | op);
        if (n < 126) f[1] = (byte) n;
        else if (n < 65536) { f[1] = 126; f[2] = (byte) (n >> 8); f[3] = (byte) n; }
        else { f[1] = 127; long L = n; for (int i = 0; i < 8; i++) f[2 + i] = (byte) (L >> (56 - 8 * i)); }
        System.arraycopy(p, 0, f, h, n);
        return f;
    }

    final class Conn {
        final Socket sock;
        final int id;
        String name = "Specht";
        volatile boolean ready = false;
        boolean member = false;           // unter Sperre des Servers
        private volatile boolean open = true;
        private final LinkedBlockingQueue<byte[]> out = new LinkedBlockingQueue<>();
        private InputStream is;
        private OutputStream os;

        Conn(Socket s, int id) { this.sock = s; this.id = id; }

        void start() {
            Thread t = new Thread(new Runnable() { public void run() { readLoop(); } }, "peck-r" + id);
            t.setDaemon(true);
            t.start();
        }

        void enqueue(byte[] f) { if (open) out.offer(f); }

        void sendText(String s) { enqueue(frame(1, s.getBytes(UTF8))); }

        void close() {
            if (!open) return;
            enqueue(frame(8, new byte[] { 0x03, (byte) 0xE8 }));
            open = false;
            out.offer(POISON);
            onClose(this);
        }

        private int readByte() throws IOException {
            int b = is.read();
            if (b < 0) throw new EOFException();
            return b;
        }

        private void readFully(byte[] b) throws IOException {
            int o = 0;
            while (o < b.length) {
                int r = is.read(b, o, b.length - o);
                if (r < 0) throw new EOFException();
                o += r;
            }
        }

        private String readLine() throws IOException {
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            while (true) {
                int c = is.read();
                if (c < 0) return null;
                if (c == '\n') break;
                if (c != '\r') b.write(c);
                if (b.size() > 8192) return null;
            }
            return new String(b.toByteArray(), LATIN1);
        }

        private boolean handshake() throws IOException {
            String first = readLine();
            if (first == null || !first.startsWith("GET ")) return false;
            String key = null, line;
            int n = 0;
            while ((line = readLine()) != null && line.length() > 0) {
                if (++n > 100) return false;
                int c = line.indexOf(':');
                if (c > 0 && line.substring(0, c).trim().equalsIgnoreCase("Sec-WebSocket-Key")) key = line.substring(c + 1).trim();
            }
            if (key == null) return false;
            String acc;
            try {
                MessageDigest md = MessageDigest.getInstance("SHA-1");
                acc = b64(md.digest((key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").getBytes(LATIN1)));
            } catch (Exception e) { return false; }
            String resp = "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + acc + "\r\n\r\n";
            os.write(resp.getBytes(LATIN1));
            os.flush();
            return true;
        }

        private void readLoop() {
            try {
                sock.setTcpNoDelay(true);
                is = new BufferedInputStream(sock.getInputStream(), 65536);
                os = new BufferedOutputStream(sock.getOutputStream(), 65536);
                if (!handshake()) { open = false; all.remove(this); sock.close(); return; }
                Thread w = new Thread(new Runnable() { public void run() { writeLoop(); } }, "peck-w" + id);
                w.setDaemon(true);
                w.start();
                ByteArrayOutputStream msg = null;
                int msgOp = 0;
                while (open) {
                    int b0 = readByte(), b1 = readByte();
                    boolean fin = (b0 & 0x80) != 0, masked = (b1 & 0x80) != 0;
                    int op = b0 & 0x0F;
                    long len = b1 & 0x7F;
                    if (len == 126) len = (readByte() << 8) | readByte();
                    else if (len == 127) { len = 0; for (int i = 0; i < 8; i++) len = (len << 8) | readByte(); }
                    if (len < 0 || len > MAX_MSG) break;
                    byte[] mask = new byte[4];
                    if (masked) readFully(mask);
                    byte[] data = new byte[(int) len];
                    readFully(data);
                    if (masked) for (int i = 0; i < data.length; i++) data[i] ^= mask[i & 3];
                    if (op == 8) break;                                   // Verbindung schließen
                    if (op == 9) { enqueue(frame(10, data)); continue; }  // Ping -> Pong
                    if (op == 10) continue;
                    if (op == 1 || op == 2) {
                        if (fin) { if (op == 1) onMessage(this, new String(data, UTF8)); continue; }
                        msgOp = op;
                        msg = new ByteArrayOutputStream();
                        msg.write(data, 0, data.length);
                        continue;
                    }
                    if (op == 0 && msg != null) {
                        msg.write(data, 0, data.length);
                        if (msg.size() > MAX_MSG) break;
                        if (fin) { if (msgOp == 1) onMessage(this, new String(msg.toByteArray(), UTF8)); msg = null; }
                    }
                }
            } catch (IOException ignored) {
            } catch (RuntimeException e) {
                e.printStackTrace();
            } finally {
                close();
            }
        }

        private void writeLoop() {
            try {
                while (true) {
                    byte[] f = out.take();
                    if (f == POISON) break;
                    os.write(f);
                    if (out.isEmpty()) os.flush();
                }
                os.flush();
            } catch (Exception ignored) {
            } finally {
                try { sock.close(); } catch (IOException ignored) { }
            }
        }
    }

    // ---------------------------------------------------------
    //  Hilfen
    // ---------------------------------------------------------
    static String b64(byte[] d) {
        final String A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < d.length; i += 3) {
            int b = (d[i] & 0xFF) << 16 | (i + 1 < d.length ? (d[i + 1] & 0xFF) << 8 : 0) | (i + 2 < d.length ? d[i + 2] & 0xFF : 0);
            sb.append(A.charAt(b >> 18 & 63)).append(A.charAt(b >> 12 & 63));
            sb.append(i + 1 < d.length ? A.charAt(b >> 6 & 63) : '=');
            sb.append(i + 2 < d.length ? A.charAt(b & 63) : '=');
        }
        return sb.toString();
    }

    /** IPv4-Adressen im lokalen Netz, WLAN/Hotspot zuerst, Mobilfunk weggelassen. */
    public static List<String> lanIPs() {
        List<String> first = new ArrayList<>(), rest = new ArrayList<>();
        try {
            for (NetworkInterface ni : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!ni.isUp() || ni.isLoopback()) continue;
                String n = ni.getName() == null ? "" : ni.getName().toLowerCase();
                if (n.startsWith("rmnet") || n.startsWith("ccmni") || n.startsWith("pdp") || n.startsWith("dummy") || n.startsWith("v4-") || n.startsWith("tun")) continue;
                for (InetAddress a : Collections.list(ni.getInetAddresses())) {
                    if (!(a instanceof Inet4Address) || a.isLoopbackAddress() || a.isLinkLocalAddress()) continue;
                    String ip = a.getHostAddress();
                    if (n.startsWith("wlan") || n.startsWith("swlan") || n.startsWith("ap") || n.startsWith("eth") || n.startsWith("en")) first.add(ip);
                    else rest.add(ip);
                }
            }
        } catch (Exception ignored) { }
        first.addAll(rest);
        return first;
    }

    public static void main(String[] a) throws Exception {
        int p = a.length > 0 ? Integer.parseInt(a[0]) : 24680;
        PeckServer s = open(p);
        System.out.println("Peckventure-Server (Java) läuft auf Port " + s.port + " · " + lanIPs());
        while (s.isRunning()) Thread.sleep(1000);
    }

    // ---------------------------------------------------------
    //  Mini-JSON: liest nur einfache Felder der obersten Ebene
    // ---------------------------------------------------------
    static final class Json {
        static Map<String, Object> top(String s, Set<String> keys) {
            Map<String, Object> m = new HashMap<>();
            int[] p = { 0 };
            int n = s.length();
            try {
                ws(s, p);
                if (p[0] >= n || s.charAt(p[0]) != '{') return m;
                p[0]++;
                while (true) {
                    ws(s, p);
                    if (p[0] >= n) return m;
                    char c = s.charAt(p[0]);
                    if (c == '}') return m;
                    if (c == ',') { p[0]++; continue; }
                    if (c != '"') return m;
                    String k = readStr(s, p);
                    ws(s, p);
                    if (p[0] >= n || s.charAt(p[0]) != ':') return m;
                    p[0]++;
                    ws(s, p);
                    if (keys.contains(k)) m.put(k, readVal(s, p));
                    else skipVal(s, p);
                }
            } catch (RuntimeException e) {
                return m;
            }
        }

        static void ws(String s, int[] p) {
            while (p[0] < s.length()) {
                char c = s.charAt(p[0]);
                if (c == ' ' || c == '\t' || c == '\n' || c == '\r') p[0]++;
                else break;
            }
        }

        static String readStr(String s, int[] p) {
            StringBuilder sb = new StringBuilder();
            p[0]++;
            while (true) {
                char c = s.charAt(p[0]++);
                if (c == '"') break;
                if (c != '\\') { sb.append(c); continue; }
                char e = s.charAt(p[0]++);
                switch (e) {
                    case 'b': sb.append('\b'); break;
                    case 'f': sb.append('\f'); break;
                    case 'n': sb.append('\n'); break;
                    case 'r': sb.append('\r'); break;
                    case 't': sb.append('\t'); break;
                    case 'u': sb.append((char) Integer.parseInt(s.substring(p[0], p[0] + 4), 16)); p[0] += 4; break;
                    default: sb.append(e);
                }
            }
            return sb.toString();
        }

        static Object readVal(String s, int[] p) {
            char c = s.charAt(p[0]);
            if (c == '"') return readStr(s, p);
            if (s.startsWith("true", p[0])) { p[0] += 4; return Boolean.TRUE; }
            if (s.startsWith("false", p[0])) { p[0] += 5; return Boolean.FALSE; }
            if (s.startsWith("null", p[0])) { p[0] += 4; return null; }
            if (c == '-' || (c >= '0' && c <= '9')) {
                int st = p[0];
                while (p[0] < s.length() && "+-.eE0123456789".indexOf(s.charAt(p[0])) >= 0) p[0]++;
                return Double.valueOf(s.substring(st, p[0]));
            }
            skipVal(s, p);
            return null;
        }

        static void skipStr(String s, int[] p) {
            p[0]++;
            int n = s.length();
            while (p[0] < n) {
                char c = s.charAt(p[0]++);
                if (c == '\\') p[0]++;
                else if (c == '"') return;
            }
        }

        static void skipVal(String s, int[] p) {
            int n = s.length();
            char c = s.charAt(p[0]);
            if (c == '"') { skipStr(s, p); return; }
            if (c == '{' || c == '[') {
                int d = 0;
                while (p[0] < n) {
                    c = s.charAt(p[0]);
                    if (c == '"') { skipStr(s, p); continue; }
                    if (c == '{' || c == '[') d++;
                    else if (c == '}' || c == ']') d--;
                    p[0]++;
                    if (d == 0) return;
                }
                return;
            }
            while (p[0] < n && ",}] \t\r\n".indexOf(s.charAt(p[0])) < 0) p[0]++;
        }

        static String str(String v) {
            StringBuilder sb = new StringBuilder("\"");
            for (int i = 0; i < v.length(); i++) {
                char c = v.charAt(i);
                if (c == '"' || c == '\\') sb.append('\\').append(c);
                else if (c < 0x20) sb.append(String.format("\\u%04x", (int) c));
                else sb.append(c);
            }
            return sb.append('"').toString();
        }

        /** Hängt "from" als letztes Feld an (gewinnt bei doppelten Namen, wie beim PC-Server). */
        static String withFrom(String s, int id) {
            int k = s.lastIndexOf('}');
            if (k < 0) return s;
            int j = k - 1;
            while (j >= 0 && " \t\r\n".indexOf(s.charAt(j)) >= 0) j--;
            boolean empty = j >= 0 && s.charAt(j) == '{';
            return s.substring(0, k) + (empty ? "" : ",") + "\"from\":" + id + s.substring(k);
        }
    }
}
