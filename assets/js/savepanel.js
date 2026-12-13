/* SAVE / RESTORE panel: COPY SAVE CODE, RESTORE (merge best-of-both + undo), SHARE… */
(function (root) {
  'use strict';
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function copy(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); }); } else fallback();
    function fallback() { var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { } document.body.removeChild(t); done(ok); }
  }
  function open() {
    var S = root.RTPStore, code = root.RTPSave.encode(S.get()), ro = S.readOnly();
    var back = el('<div class="modal-back" role="dialog" aria-modal="true" aria-label="Save and restore"><div class="modal">' +
      '<div class="kicker">SAVE / RESTORE</div><h2>Your save code</h2><p class="muted small">Progress lives on this device. Copy the code to keep a backup or move to another device.</p>' +
      '<textarea readonly class="code" aria-label="Save code"></textarea><div class="row" style="margin:8px 0 16px"><button class="btn primary" data-a="copy">' + ic('copy') + 'COPY SAVE CODE</button><button class="btn" data-a="share">' + ic('next') + 'SHARE…</button></div>' +
      '<h3>Restore</h3><p class="muted small">Paste a code. Restore keeps the best of both saves, and you can undo it.</p><textarea class="in" aria-label="Paste a save code" placeholder="RTP1.…"></textarea>' +
      '<div class="row" style="margin-top:8px"><button class="btn gold" data-a="restore"' + (ro ? ' disabled' : '') + '>' + ic('restore') + 'RESTORE</button><button class="btn" data-a="undo"' + (ro ? ' disabled' : '') + '>' + ic('undo') + 'UNDO LAST RESTORE</button><span style="flex:1"></span><button class="btn ghost" data-a="close">CLOSE</button></div>' +
      '<div class="feedback info msg" aria-live="polite">' + (ro ? 'Professor / Demo Mode is read-only: restore is off.' : '') + '</div></div></div>');
    document.body.appendChild(back);
    back.querySelector('.code').value = code;
    var msg = back.querySelector('.msg');
    back.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a');
      if (e.target === back || a === 'close') { back.remove(); return; }
      if (a === 'copy') copy(code, function (ok) { msg.textContent = ok ? 'Copied. Paste it somewhere safe.' : 'Copy blocked: select the code and copy it by hand.'; });
      if (a === 'share') { if (navigator.share) navigator.share({ title: 'Run the Planet save', text: code }).catch(function () { }); else copy(code, function (ok) { msg.textContent = ok ? 'Sharing is not available here, so the code was copied instead.' : 'Select the code and copy it by hand.'; }); }
      if (a === 'restore') {
        var r = root.RTPSave.decode(back.querySelector('.in').value);
        if (!r.ok) { msg.textContent = r.err; return; }
        try { root.localStorage.setItem('rtp.undo', JSON.stringify(S.get())); } catch (x) { }
        S.replace(root.RTPSave.merge(S.get(), r.save));
        msg.textContent = 'Restored (best of both saves). Reloading…'; setTimeout(function () { location.reload(); }, 700);
      }
      if (a === 'undo') { var u = null; try { u = JSON.parse(root.localStorage.getItem('rtp.undo') || 'null'); } catch (x) { } if (!u) { msg.textContent = 'Nothing to undo.'; return; } S.replace(u); root.localStorage.removeItem('rtp.undo'); msg.textContent = 'Undone. Reloading…'; setTimeout(function () { location.reload(); }, 600); }
    });
  }
  root.RTPSavePanel = { open: open, copy: copy };
})(window);
