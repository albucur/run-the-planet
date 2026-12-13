/* Save codes: RTP1.<base64url JSON>.<6-hex CRC-32>; payload {v:1, t:<unix>, p:<save>} */
(function (root) {
  'use strict';
  var T = (function () { var t = [], c; for (var n = 0; n < 256; n++) { c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(str) { var b = new TextEncoder().encode(str), c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function crc6(s) { return ('000000' + (crc32(s) & 0xFFFFFF).toString(16)).slice(-6); }
  function b64u(str) { var b = new TextEncoder().encode(str), s = ''; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var bin = atob(s), b = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return new TextDecoder().decode(b); }
  function encode(save) { var body = b64u(JSON.stringify({ v: 1, t: Math.floor(Date.now() / 1000), p: save })); return 'RTP1.' + body + '.' + crc6(body); }
  function decode(code) {
    code = String(code || '').trim().replace(/\s+/g, '');
    var m = /^RTP1\.([A-Za-z0-9_-]+)\.([0-9a-f]{6})$/.exec(code);
    if (!m) return { ok: false, err: 'That is not a Run the Planet save code (it should start with RTP1.).' };
    if (crc6(m[1]) !== m[2]) return { ok: false, err: 'Checksum mismatch: a character is missing or changed.' };
    try { var o = JSON.parse(unb64u(m[1])); if (o.v !== 1 || !o.p || o.p.v !== 1) throw 0; return { ok: true, t: o.t, save: o.p }; } catch (e) { return { ok: false, err: 'The code decoded, but the save inside is damaged.' }; }
  }
  function maxMap(a, b) { var o = {}, k; a = a || {}; b = b || {}; for (k in a) o[k] = a[k]; for (k in b) { if (typeof b[k] === 'object' && b[k]) o[k] = maxMap(o[k], b[k]); else if (typeof b[k] === 'number') o[k] = Math.max(o[k] || 0, b[k]); else o[k] = o[k] || b[k]; } return o; }
  function union(a, b) { var o = (a || []).slice(); (b || []).forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
  function merge(A, B) {
    var out = { v: 1, ch: {} }, keys = union(Object.keys((A && A.ch) || {}), Object.keys((B && B.ch) || {}));
    keys.forEach(function (n) {
      var a = (A.ch || {})[n] || {}, b = (B.ch || {})[n] || {}, c = {};
      c.subs = maxMap(a.subs, b.subs); c.toy = maxMap(a.toy, b.toy); c.ft = maxMap(a.ft, b.ft); c.ex = maxMap(a.ex, b.ex); c.story = maxMap(a.story, b.story);
      c.ride = {}; union(Object.keys(a.ride || {}), Object.keys(b.ride || {})).forEach(function (k) { var x = (a.ride || {})[k] || {}, y = (b.ride || {})[k] || {}; c.ride[k] = { best: Math.max(x.best || 0, y.best || 0), pass: !!(x.pass || y.pass), perfect: !!(x.perfect || y.perfect), tries: Math.max(x.tries || 0, y.tries || 0) }; });
      c.deck = { filed: union((a.deck || {}).filed, (b.deck || {}).filed) }; c.tri = union(a.tri, b.tri);
      out.ch[n] = c;
    });
    return out;
  }
  root.RTPSave = { encode: encode, decode: decode, merge: merge, crc32: crc32, crc6: crc6 };
})(window);
