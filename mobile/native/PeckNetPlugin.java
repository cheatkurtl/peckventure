package de.peckventure.game;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Brücke zwischen Spiel (JavaScript) und dem Mehrspieler-Server auf dem Handy. */
@CapacitorPlugin(name = "PeckNet")
public class PeckNetPlugin extends Plugin {
    private PeckServer server;

    private JSArray ips() {
        JSArray a = new JSArray();
        for (String ip : PeckServer.lanIPs()) a.put(ip);
        return a;
    }

    @PluginMethod
    public void start(PluginCall call) {
        int port = call.getInt("port", 24680);
        try {
            if (server == null || !server.isRunning()) server = PeckServer.open(port);
            JSObject r = new JSObject();
            r.put("port", server.port);
            r.put("ips", ips());
            call.resolve(r);
        } catch (Exception e) {
            server = null;
            call.reject("Server konnte nicht starten: " + e.getMessage());
        }
    }

    @PluginMethod
    public void stop(PluginCall call) {
        if (server != null) { server.stop(); server = null; }
        call.resolve();
    }

    @PluginMethod
    public void info(PluginCall call) {
        JSObject r = new JSObject();
        r.put("ips", ips());
        r.put("running", server != null && server.isRunning());
        call.resolve(r);
    }

    @Override
    protected void handleOnDestroy() {
        if (server != null) { server.stop(); server = null; }
    }
}
