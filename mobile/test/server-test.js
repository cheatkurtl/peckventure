// Prüft einen Peckventure-Mehrspieler-Server (PC-Server in Node oder Handy-Server in Java)
// Aufruf: node server-test.js [port]
const WebSocket = require('ws');
const PORT = parseInt(process.argv[2], 10) || 24680;
const URL = 'ws://127.0.0.1:' + PORT;
let failed = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FEHL ') + msg); if (!c) failed++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

function client() {
  return new Promise((res, rej) => {
    const ws = new WebSocket(URL, { perMessageDeflate: false, maxPayload: 128 * 1024 * 1024 });
    ws.inbox = []; ws.waiters = [];
    ws.on('message', d => { const m = JSON.parse(d.toString()); const w = ws.waiters.find(x => x.t === m.t); if (w) { ws.waiters.splice(ws.waiters.indexOf(w), 1); w.r(m); } else ws.inbox.push(m); });
    ws.closedP = new Promise(r => ws.on('close', r));
    ws.on('open', () => res(ws)); ws.on('error', rej);
    ws.j = o => ws.send(JSON.stringify(o));
    ws.next = (t, ms = 5000) => { const i = ws.inbox.findIndex(m => m.t === t); if (i >= 0) return Promise.resolve(ws.inbox.splice(i, 1)[0]); return new Promise((r, j) => { const w = { t, r }; ws.waiters.push(w); setTimeout(() => { const k = ws.waiters.indexOf(w); if (k >= 0) { ws.waiters.splice(k, 1); j(new Error('wartet vergeblich auf ' + t)); } }, ms); }); };
  });
}

(async () => {
  try {
    let a = await client(); a.j({ t: 'ping' });
    let m = await a.next('pong'); ok(m.open === false && m.proto === 3, 'ping ohne Host: ' + JSON.stringify(m));
    await a.closedP;

    a = await client(); a.j({ t: 'hello', proto: 3, name: 'Gast', host: false });
    m = await a.next('error'); ok(/keine Welt/.test(m.msg), 'Beitritt ohne Host abgelehnt');

    a = await client(); a.j({ t: 'hello', proto: 99, name: 'Alt', host: true });
    m = await a.next('error'); ok(/Version/.test(m.msg), 'falsche Version abgelehnt');

    const host = await client(); host.j({ t: 'hello', proto: 3, name: 'Höst', host: true });
    m = await host.next('welcome'); ok(m.host === true && m.id > 0, 'Host begrüßt');
    const hostId = m.id;

    a = await client(); a.j({ t: 'ping' });
    m = await a.next('pong'); ok(m.open === true && m.name === 'Höst' && m.players === 1, 'ping mit Host: ' + JSON.stringify(m));

    const g = await client(); g.j({ t: 'hello', proto: 3, name: 'Gäste-Specht', host: false });
    m = await g.next('welcome'); ok(m.host === false, 'Gast begrüßt');
    const gid = m.id;
    m = await host.next('need-world'); ok(m.id === gid && m.name === 'Gäste-Specht', 'Host soll Welt schicken');

    // große Welt (6 MB) wie beim echten Spiel
    const big = 'A'.repeat(6 * 1024 * 1024 - 7) + 'üé€xyz';
    host.j({ t: 'world', to: gid, world: big, meta: { seed: 42 }, time: 0.3 });
    m = await g.next('world', 20000); ok(m.world === big && m.meta.seed === 42, 'Welt (6 MB) kommt vollständig an');
    m = await g.next('roster'); ok(m.list.length === 1 && m.list[0].id === hostId, 'Mitspielerliste an Gast');
    m = await host.next('join'); ok(m.id === gid, 'Host erfährt vom Beitritt');

    g.j({ t: 'chat', msg: 'hallo ü€ "zitat" \\ ende' });
    m = await host.next('chat'); ok(m.from === gid && m.msg === 'hallo ü€ "zitat" \\ ende', 'Chat Gast -> Host');
    host.j({ t: 'p', s: [1.5, 2, 3, 0.1, 0, 0, 1, 2] });
    m = await g.next('p'); ok(m.from === hostId && m.s[0] === 1.5, 'Position Host -> Gast');
    for (let i = 0; i < 200; i++) g.j({ t: 'b', l: [i, 1, 2, 3] });
    let cnt = 0; for (let i = 0; i < 200; i++) { m = await host.next('b'); if (m.l[0] === i) cnt++; }
    ok(cnt === 200, '200 Blockänderungen in Reihenfolge');

    g.close();
    m = await host.next('left'); ok(m.id === gid, 'Host erfährt vom Verlassen');

    const g2 = await client(); g2.j({ t: 'hello', proto: 3, name: 'Zwei', host: false });
    await g2.next('welcome'); m = await host.next('need-world');
    host.j({ t: 'world', to: m.id, world: 'xx', meta: {} }); await g2.next('world');
    host.close();
    await g2.next('hostgone'); ok(true, 'Gast erfährt, dass der Host weg ist');
    await g2.closedP;
    await sleep(200);
    a = await client(); a.j({ t: 'ping' }); m = await a.next('pong'); ok(m.open === false && m.players === 0, 'nach Host-Ende wieder leer');
  } catch (e) { ok(false, e.message); }
  console.log(failed ? failed + ' Fehler' : 'Alle Prüfungen bestanden');
  process.exit(failed ? 1 : 0);
})();
