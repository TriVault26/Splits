// Links two phones directly with PeerJS. The host's phone runs the game; the guest only ever receives its own view.
(function (g) {
  const opt = () => g.UNDERTOW_PEER || {}, ID = c => 'undertow-isle-' + c;
  const code = () => { const a = 'BCDFGHJKLMNPQRSTVWXZ', r = crypto.getRandomValues(new Uint32Array(5)); return [...r].map(x => a[x % a.length]).join(''); };
  // cb: status(text|null), join(info) -> true to accept, msg(data), left()
  function host(c, cb) {
    let peer, conn = null, dead = false, seen = 0;
    const open = () => {
      if (dead) return; peer = new Peer(ID(c), opt());
      peer.on('open', () => cb.status(null));
      peer.on('connection', k => {
        k.on('data', d => { seen = Date.now(); if (d?.hello) { if (!cb.join(d.hello)) { k.send({ full: 1 }); return; } if (conn && conn !== k) conn.close(); conn = k; cb.ready(); } else if (d?.ping) k.send({ pong: 1 }); else if (k === conn) cb.msg(d); });
        k.on('close', () => { if (k === conn) { conn = null; cb.left(); } });
      });
      peer.on('disconnected', () => { if (!dead) setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch { } }, 2000); });
      peer.on('error', e => { if (dead) return; if (['unavailable-id', 'network', 'server-error', 'socket-error', 'socket-closed'].includes(e.type)) { cb.status(e.type === 'unavailable-id' ? 'Reclaiming your island' : 'Looking for a signal'); peer.destroy(); setTimeout(open, 3000); } });
    };
    open(); const iv = setInterval(() => { if (conn && Date.now() - seen > 14000) { const k = conn; conn = null; k.close(); cb.left(); } }, 3000);
    return { send: d => { if (conn?.open) conn.send(d); }, get linked() { return !!conn?.open; }, close() { dead = true; clearInterval(iv); peer?.destroy(); } };
  }
  function guest(c, hello, cb) {
    let peer, conn, dead = false, seen = 0, timer, tries = 0;
    const again = (why) => { if (dead) return; cb.status(why || 'Reconnecting'); clearTimeout(timer); timer = setTimeout(go, 2500); };
    const go = () => {
      if (dead) return; peer?.destroy(); tries++; const me = peer = new Peer(opt());
      const lim = setTimeout(() => { if (me === peer && !conn?.open) again('Still trying to reach the other phone'); }, 12000);
      me.on('open', () => { conn = me.connect(ID(c), { reliable: true }); conn.on('open', () => { clearTimeout(lim); seen = Date.now(); conn.send({ hello }); cb.status(null); }); conn.on('data', d => { seen = Date.now(); if (d?.full) { dead = true; cb.full(); } else if (!d?.pong) cb.msg(d); }); conn.on('close', () => { if (me === peer) again(); }); });
      me.on('error', e => { if (me !== peer) return; clearTimeout(lim); again(e.type === 'peer-unavailable' ? `No island found with code ${c}. Trying again` : 'Looking for a signal'); });
    };
    go(); const iv = setInterval(() => { if (conn?.open) { conn.send({ ping: 1 }); if (Date.now() - seen > 14000) { conn.close(); again(); } } }, 4000);
    return { send: d => { if (conn?.open) conn.send(d); }, close() { dead = true; clearInterval(iv); clearTimeout(timer); peer?.destroy(); } };
  }
  g.Net = { host, guest, code };
})(window);
