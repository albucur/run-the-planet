/* STORY tab: comic panels with speaker badges, trilobite hotspot, half-smile beat. */
(function (root) {
  'use strict';
  var SPK = { n: 'CONTROL', a: 'AVRAM', v: 'ROX', f: 'DUSTY' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mount(box, ch, sub) {
    var D = root.RTP_CH1_DATA, panels = D.story[sub], S = root.RTPStore, BASE = root.RTP_BASE || '';
    var saved = +(S.ui('story.' + ch + '.' + sub) || 0), i = Math.min(saved, panels.length - 1);
    function draw() {
      var p = panels[i], last = i === panels.length - 1;
      var html = '<div class="panel"><div class="panel-art"><img class="art" style="width:100%;border-radius:14px;aspect-ratio:4/3;object-fit:cover;background:#1b2558" alt="' + esc(p.alt) + '" src="' + BASE + 'assets/art/ch1/' + p.img + '">';
      if (p.trilobite) { var t = p.trilobite; html += '<button class="trilobite-hit" type="button" aria-label="something small on the desk" style="left:' + t.x * 100 + '%;top:' + t.y * 100 + '%;width:' + t.w * 100 + '%;height:' + t.h * 100 + '%"></button>'; }
      html += '<div class="small muted" style="margin-top:6px">' + p.id + ' · ' + p.type + ' · panel ' + (i + 1) + ' of ' + panels.length + '</div></div><div class="lines">';
      p.lines.forEach(function (l) { html += '<div class="line ' + l.s + '"><span class="spk ' + l.s + '">' + SPK[l.s] + '</span><span class="txt">' + esc(l.t) + '</span></div>'; });
      if (p.halfsmile) html += '<div class="row" style="align-items:center"><img src="' + BASE + 'assets/art/cast/rox-halfsmile.jpg" alt="Rox, the faintest half-smile" style="width:84px;height:84px;border-radius:50%;object-fit:cover;border:2px solid var(--gold)" onerror="this.remove()"><span class="small muted">Rox signs the file.</span></div>';
      html += '</div></div><div class="story-nav"><button class="btn" type="button" data-prev ' + (i ? '' : 'disabled') + '>← BACK</button><div class="dots" aria-hidden="true">' + panels.map(function (_, k) { return '<i class="' + (k <= i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        (last ? '<button class="btn primary" type="button" data-done>' + (S.ch(ch).story[sub] ? 'STORY LOGGED ✓ · TO THE TOY →' : 'LOG STORY · TO THE TOY →') + '</button>' : '<button class="btn primary" type="button" data-next>NEXT →</button>') + '</div>';
      box.innerHTML = html;
      var img = box.querySelector('img.art'); img.onerror = function () { var d = document.createElement('div'); d.className = 'art'; d.style.cssText = 'width:100%;aspect-ratio:4/3;border-radius:14px;background:linear-gradient(135deg,#1c2a63,#3a1d24);display:flex;align-items:center;justify-content:center;color:#a8b3d8;padding:16px;text-align:center'; d.textContent = p.alt; img.replaceWith(d); };
      var tb = box.querySelector('.trilobite-hit'); if (tb) tb.onclick = function () { var nw = S.trilobite(ch, p.id), n = S.trilobites(); if (root.RTPLesson) root.RTPLesson.toast('Trilobite ' + n + ' of 10' + (nw ? '' : ' (already logged)') + ' · ROX: “Found it. Moving on.”'); };
      var pv = box.querySelector('[data-prev]'), nx = box.querySelector('[data-next]'), dn = box.querySelector('[data-done]');
      if (pv) pv.onclick = function () { go(i - 1); }; if (nx) nx.onclick = function () { go(i + 1); };
      if (dn) dn.onclick = function () { S.markStory(ch, sub); if (root.RTPLesson) { root.RTPLesson.refresh(false); root.RTPLesson.show('toy'); } };
      if (last && !S.readOnly()) S.markStory(ch, sub);
    }
    function go(k) { i = Math.max(0, Math.min(panels.length - 1, k)); S.ui('story.' + ch + '.' + sub, i); draw(); var top = box.getBoundingClientRect().top; if (top < 0) box.scrollIntoView({ block: 'start' }); }
    draw();
    return { go: go, index: function () { return i; }, count: panels.length };
  }
  root.RTPStory = { mount: mount };
})(window);
