// LE VOYAGE DU SUCRE · 60 s · 1080×1920 · 24 i/s
let TL, ZL = 1, VB = [0, 0, 1080, 1920]; window.DUR = 60;
const CX = 540, CY = 790;                                // le sujet vit au-dessus des sous-titres
// [t, x, y, z] : tenues et déplacements (interpolation monotone, zoom logarithmique)
const CAM = [
  [5.9, 0, 1180, 1.9], [6.7, -110, 1200, 1.0], [10.2, -90, 1205, 1.05], [11.2, 170, 1290, 1.05], [14.4, 230, 1290, 1.08],
  [15.0, 330, 1130, 1.05], [15.6, 260, 760, 1.0], [16.2, 0, 100, .92], [17.4, 0, -1600, 1.12], [20.0, 0, -1610, 1.17],
  [21.0, 455, 270, 1.4], [23.6, 440, 290, 1.45], [24.3, 240, 60, 1.15], [24.9, 520, -480, 1.05], [25.6, 1250, -60, 1.08], [26.4, 1330, 60, 1.22], [27.3, 1360, 60, 1.18], [30.5, 1430, 70, 1.12],
  [31.5, -440, 30, 1.32], [34.7, -440, 30, 1.38], [36.0, 0, 381, .225], [37.4, 0, 381, .225],
  [38.3, 1290, 60, 1.25], [41.9, 1300, 80, 1.3], [42.7, 1070, 80, 1.02], [46.25, 1062, 30, .98],
  [46.95, 0, -1640, 1.12], [50.3, 0, -1660, 1.2], [50.62, 0, -900, 1.0], [50.8, 900, -300, .95], [51.05, 1250, 1300, .95], [51.45, 1400, 3080, 1.02], [51.9, 1400, 3260, 1.02], [52.6, 1400, 3560, 1.0], [54.6, 1400, 3620, 1.08], [54.95, 1400, 3648, 2.4], [60, 1400, 3648, 2.4]];
const cx = monotone(CAM.map(k => [k[0], k[1]])), cy = monotone(CAM.map(k => [k[0], k[2]])), cz = monotone(CAM.map(k => [k[0], Math.log(k[3])]));
const camera = t => ({ x: cx(t), y: cy(t), z: Math.exp(cz(t)) });
const CUT0 = 5.95, CUT1 = 54.95;                         // hublot d'entrée · raccord sur le ✓
function monde(t, cam) {
  ZL = cam.z; KS = cam.z < 1 ? Math.pow(cam.z, -.6) : Math.pow(cam.z, -.75); const m = 160 / cam.z;
  VB = [cam.x - CX / cam.z - m, cam.y - CY / cam.z - m, cam.x + (1080 - CX) / cam.z + m, cam.y + (1920 - CY) / cam.z + m];
  out(`<g transform="translate(${CX} ${CY}) scale(${cam.z.toFixed(5)}) translate(${(-cam.x).toFixed(2)} ${(-cam.y).toFixed(2)})">`);
  if (cam.z < .8) { fillOnly(R(-9000, 4440, 18000, 3000), C.paperD); line([[-9000, 4440], [9000, 4440]], 3); }
  corps(t);
  if (t > 50.9) { fillOnly(R(-9000, 4130, 18000, 3000), C.paperD); fillOnly(R(-9000, 3700, 10080, 430), C.paper); line([[-9000, 4130], [9000, 4130]], 3.4); }
  lecteur(t);
  if (t > 35 && t < 38) numeros(t);
  out('</g>'); KS = 1; ZL = 1;
}
function numeros(t) {                                    // vue d'ensemble : les cinq postes s'allument sur la grille
  [[1, 0, 1275], [2, 0, -1640], [3, 475, 295], [4, 1490, 70], [5, -460, 15]].forEach(([n, x, y], i) => {
    const a = 35.5 + i * .25, q = seg(t, a, a + .3); if (q <= 0) return; const r = 205 * lerp(.6, 1, backE(q, 2.2)), off = t > STOP_T;
    shape(E(x, y, r), off ? C.wallS : C.sun, 3.4); txt(x, y + r * .42, String(n), r * 1.2, { w: 900, anchor: 'middle' });
  });
}
function soustitres(t) {
  for (const s of TL.subs) {
    if (t < s.t0 || t > s.t1) continue;
    const pin = eo(seg(t, s.t0, s.t0 + .2)), po = ei(seg(t, s.t1 - .14, s.t1)), L = s.text.split('|'), fs = 43, stub = 84, pad = 24;
    const w = stub + pad * 2 + Math.max(...L.map(l => tw(l, fs, 600, 'ARC'))), h = 44 + L.length * 54, x = 48, y = 1556 - h + (1 - pin) * 34 + po * 30;
    out(`<g data-sub="1" opacity="${f1(Math.min(pin, 1 - po) * 100) / 100}">`); out(`<path d="${R(x, y, w, h, 5)}" fill="${C.ink}" opacity=".3" transform="translate(8 8)"/>`);
    shape(R(x, y, w, h, 5), C.cream, 3.4); fillOnly(R(x + 2, y + 2, stub - 2, h - 4, 4), s.n ? C.sun : C.red); out(`<path d="M${x + stub} ${y + 9}V${y + h - 9}" stroke="${C.ink}" stroke-width="2.8" stroke-dasharray="6 6"/>`);
    const mx = x + stub / 2, my = y + h / 2; shape(E(mx, my, 27), C.cream, 3); if (s.n) txt(mx, my + 13, String(s.n), 36, { w: 900, anchor: 'middle' }); else { line([[mx, my], [mx, my - 16]], 4); line([[mx, my], [mx + 12, my + 5]], 4); }
    L.forEach((l, i) => txt(x + stub + pad, y + 62 + i * 54, l, fs, { fam: 'ARC', w: 600 })); out('</g>');
  }
}
function frame(t) {
  S.length = 0; UID = 0; KS = 1; ZL = 1;
  out(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="${C.paper}"/>`);
  if (t < CUT0 || t >= CUT1) {
    // ouverture : lente poussée puis plongée dans le hublot ; fin : on ressort du ✓ de la quatrième fenêtre
    let z, px, py, qx, qy;
    if (t < 50) { const u = ei(seg(t, 4.9, CUT0)); z = (1 + .035 * ss(seg(t, 0, 5))) * Math.exp(u * Math.log(11)); [px, py] = PORT; const v = ss(seg(t, 4.9, CUT0)); qx = lerp(px, 540, v); qy = lerp(py, CY, v); }
    else { const u = eio(seg(t, CUT1, 55.5)); z = Math.exp(lerp(Math.log(5.3), Math.log(1), u)) * (1 + .012 * seg(t, 55.35, 60)); px = WIN[3][0] + WW - 78; py = WIN[3][1] + 52; qx = lerp(540, px, u); qy = lerp(CY, py, u); }
    out(`<g transform="translate(${f1(qx)} ${f1(qy)}) scale(${z.toFixed(4)}) translate(${-px} ${-py})">`); voisins(t); out('</g>');
  } else {
    const cam = camera(t), dt = 1 / 48, a = camera(t - dt), b = camera(t + dt), vx = Math.abs(b.x - a.x) * cam.z, vy = Math.abs(b.y - a.y) * cam.z;
    const bx = Math.min(22, Math.max(0, vx - 34) * .24), by = Math.min(22, Math.max(0, vy - 34) * .24);
    if (bx + by > .8) { out(`<defs><filter id="mb" filterUnits="userSpaceOnUse" x="-60" y="-60" width="1200" height="2040"><feGaussianBlur stdDeviation="${f1(bx)} ${f1(by)}"/></filter></defs><g filter="url(#mb)">`); monde(t, cam); out('</g>'); } else monde(t, cam);
  }
  KS = 1; ZL = 1; soustitres(t); out('</svg>'); return S.join('\n');
}
function grain() {
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920; cv.id = 'grain'; const g = cv.getContext('2d'), im = g.createImageData(1080, 1920), d = im.data; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < d.length; i += 4) { const v = 255 - r() * 30; d[i] = v; d[i + 1] = v - 2; d[i + 2] = v - 5; d[i + 3] = 255; } g.putImageData(im, 0, 0);
  g.globalAlpha = .05; g.strokeStyle = '#6B5A40'; for (let i = 0; i < 900; i++) { const x = r() * 1080, y = r() * 1920; g.lineWidth = .6 + r(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + r() * 70, y + r() * 4 - 2); g.stroke(); } document.body.appendChild(cv);
}
(async () => {
  TL = await (await fetch('timeline.json')).json();
  await Promise.all(['900 40px BSD', '800 40px BSD', '800 40px ARC', '600 40px ARC'].map(f => document.fonts.load(f, 'AÉéœ'))); await document.fonts.ready; grain();
  const st = document.getElementById('stage'); window.render = t => { st.innerHTML = frame(Math.min(t, 59.999)); };
  window.EV = [];
  window.TEXTS = t => { window.render(t); const res = []; for (const el of st.querySelectorAll('text')) { if (el.closest('[data-sub]')) continue; let op = 1; for (let n = el; n && n.id !== 'stage'; n = n.parentElement) { const o = n.getAttribute('opacity'); if (o != null) op *= +o; } if (op < .5) continue; const s = el.textContent.trim(), r = el.getBoundingClientRect(); if (s === 'Z' || /^\d$/.test(s) || r.height < 14 || r.right <= 0 || r.bottom <= 0 || r.left >= 1080 || r.top >= 1920) continue; res.push({ id: s, text: s, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }); } return res; };
  window.render(0); window.READY = true;
})();
