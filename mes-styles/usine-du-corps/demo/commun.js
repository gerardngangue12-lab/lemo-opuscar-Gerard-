// COMMUN AU STYLE « L'usine du corps » : silhouette, logo, étiquettes, tickets de sous-titres, personnages, banc de tournage.
let TL, ZL = 1, VB = [0, 0, 1080, 1920];
const CX = 540, CY = 790;                                // le sujet vit au-dessus des sous-titres
const inV = (x, y, w, h) => x < VB[2] && x + w > VB[0] && y < VB[3] && y + h > VB[1];
const bounce = u => u <= 0 ? 0 : spring(u, 6, .38);
// ---------- logo de l'hôpital (tracé du fichier fourni, couleurs d'origine : ne pas modifier) ----------
const LOGO = 'M297.0 848.5L297.0 718.0L404.2 718.2C463.2 718.4 511.4 718.8 511.2 719.2C511.1 719.7 511.0 778.3 511.0 849.5L511.0 979.0L404.0 979.0L297.0 979.0L297.0 848.5ZM617.0 640.0L617.0 301.0L795.2 301.2L973.5 301.5L973.5 640.0L973.5 978.5L944.2 978.8L915.0 979.0L915.0 841.5L915.0 704.0L901.0 704.0L887.0 704.0L887.0 811.0C887.0 896.2 886.7 917.8 885.8 917.4C885.1 917.1 878.6 910.2 871.4 902.2C864.2 894.1 845.3 873.1 829.4 855.5C813.6 837.9 795.0 817.2 788.1 809.5C754.6 772.3 729.5 744.5 729.0 744.0C728.7 743.7 720.8 735.0 711.5 724.5C702.2 714.0 694.3 705.3 694.0 705.0C693.7 704.7 691.4 702.2 688.9 699.5C686.4 696.8 684.1 694.3 683.7 694.0C683.3 693.7 682.9 757.6 682.7 836.0L682.5 978.5L649.8 978.8L617.0 979.0L617.0 640.0ZM711.0 873.5C711.0 812.0 711.4 768.0 711.9 768.0C712.4 768.0 714.2 769.7 716.0 771.8C717.8 773.8 721.1 777.5 723.4 780.0C725.7 782.5 735.6 793.5 745.5 804.5C778.3 840.9 820.2 887.4 824.9 892.5C827.4 895.2 833.1 901.5 837.5 906.5C842.0 911.5 858.3 929.5 873.8 946.7C889.3 963.9 902.0 978.2 902.0 978.5C902.0 978.8 859.0 979.0 806.5 979.0L711.0 979.0L711.0 873.5ZM856.5 657.0C875.9 652.4 892.0 645.5 907.3 635.4L916.0 629.6L916.0 607.4L916.0 585.2L908.2 593.2C893.4 608.5 875.0 619.8 855.5 625.7C842.6 629.5 813.2 629.8 800.0 626.2C779.8 620.7 764.1 611.5 748.9 596.1C722.4 569.5 711.3 534.4 716.0 492.5C720.6 452.4 744.1 418.0 778.5 401.0C796.7 392.1 803.3 390.6 826.0 390.5C844.3 390.5 846.1 390.7 855.4 393.3C874.9 398.7 890.4 407.8 906.7 423.4L916.0 432.3L915.8 410.4L915.5 388.5L908.5 383.8C883.5 366.9 857.1 359.0 826.1 359.0C795.3 359.0 770.0 366.1 747.7 381.1C701.5 412.2 677.7 463.8 682.1 523.3C684.8 559.4 698.5 590.9 722.0 615.4C743.8 638.0 767.7 651.6 797.8 658.1C810.3 660.8 843.3 660.2 856.5 657.0ZM296.9 619.6C296.7 619.4 296.6 547.6 296.8 460.1L297.0 301.0L404.0 301.2L511.0 301.5L511.0 460.5L511.0 619.5L404.2 619.8C345.4 619.9 297.2 619.8 296.9 619.6ZM813.1 565.8C826.0 559.9 832.5 550.0 832.5 536.5C832.5 529.6 832.1 527.8 829.5 523.2C824.7 514.3 819.3 510.6 801.4 503.7C788.4 498.7 782.7 495.6 779.3 491.6C773.5 485.1 773.7 477.3 779.9 471.1C788.0 463.0 803.1 464.4 811.4 474.1L814.7 478.0L820.4 474.8C823.5 473.0 826.0 471.2 826.0 470.7C826.0 468.5 815.6 460.0 810.7 458.2C792.3 451.3 770.2 457.6 763.4 471.8C760.9 477.1 760.5 484.8 762.4 490.8C765.8 500.9 772.4 505.9 793.1 513.9C804.7 518.4 812.0 522.7 814.9 526.8C821.9 536.9 819.1 549.4 808.3 555.7C804.0 558.2 802.6 558.5 794.5 558.5C786.4 558.5 785.1 558.2 781.4 555.8C776.8 552.8 773.9 549.2 771.2 543.2L769.4 539.2L763.3 542.0L757.1 544.8L758.7 549.0C760.9 554.5 767.3 561.6 772.4 564.2C780.2 568.3 784.0 569.0 796.0 568.7C806.0 568.5 808.2 568.1 813.1 565.8ZM877.0 566.9C883.0 564.2 884.9 562.4 887.6 556.5L890.0 551.5L890.0 504.8L890.0 458.0L883.0 458.0L876.0 458.0L876.0 501.8C876.0 556.9 875.8 557.5 863.7 557.5C857.9 557.5 856.6 557.1 852.6 554.2C850.0 552.5 847.6 551.0 847.2 551.0C846.8 551.0 844.7 552.8 842.5 555.0C838.7 558.9 838.7 559.0 840.5 561.0C841.5 562.1 845.0 564.3 848.3 566.0C856.1 569.9 869.5 570.3 877.0 566.9Z';
function logo(x, y, w) { out(`<g transform="translate(${f1(x)} ${f1(y)}) scale(${w / 1280})"><path d="M0 0H1280V1280H0Z" fill="#19347B"/><path d="${LOGO}" fill="#fff" fill-rule="evenodd"/></g>`); }
const NOM = ['HÔPITAL CATHOLIQUE', 'SAINT JOSEPH', 'DE NKOLONDOM'];
const ajuste = (s, w, max, ls = 0, poids = 900, fam = 'BSD') => Math.min(max, Math.floor(max * w / (tw(s, max, poids, fam) + ls * s.length)));   // corps de texte qui tient dans w
// l'enseigne de fin : logo, nom complet, une seule action, une précision
function enseigne(x, y, action, precision) {
  const w = 912, h = 470; shadow(R(x, y, w, h, 8), 12, 10, C.wallS); shape(R(x, y, w, h, 8), C.cream, 4.6);
  logo(x + 26, y + 26, 262); shape(R(x + 26, y + 26, 262, 262), null, 3.4);
  NOM.forEach((l, i) => txt(x + 318, y + 104 + i * 82, l, ajuste(NOM[0], 566, 90, 1), { w: 900, ls: 1 }));
  fillOnly(R(x + 26, y + 312, w - 52, 10), C.teal);
  txt(x + w / 2, y + 392, action, ajuste(action, w - 70, 78, 1), { w: 900, anchor: 'middle', ls: 1 });
  txt(x + w / 2, y + 440, precision, 34, { fam: FONT.sans, w: 600, anchor: 'middle' });
}
// ---------- corps : moitié droite, reflétée ----------
const HALF = 'M0 -2330C340 -2330 610 -2030 610 -1640C610 -1330 480 -1080 260 -1000L260 -900C260 -830 340 -800 500 -792L1500 -780C1760 -780 1890 -640 1890 -440L1890 560C1890 860 1720 1000 1700 1240L1600 2080C1600 2200 1670 2260 1670 2420L1660 2620C1660 2700 1500 2700 1500 2620L1500 2900C1500 3030 1300 3030 1300 2900L1300 2480C1230 2460 1180 2560 1140 2600C1090 2640 1050 2580 1085 2510C1130 2400 1190 2250 1210 2080L1110 1240C1100 1080 960 960 950 700L950 -300C950 -390 880 -390 876 -300C866 200 836 600 850 1000C860 1400 910 1500 910 1760L770 4150C770 4270 1000 4300 1000 4410L300 4410L300 4200L130 2010C110 1910 40 1900 0 1900';
function silhouette() {
  const g = f => { out('<g>'); f(); out('</g><g transform="scale(-1 1)">'); f(); out('</g>'); };
  out(`<g transform="translate(60 50)" fill="${C.shade}">`); g(() => out(`<path d="${HALF}Z"/>`)); out('</g>');
  g(() => out(`<path d="${HALF}Z" fill="${C.ground}"/>`));
  g(() => out(`<path d="${HALF}" fill="none" stroke="${C.ink}" stroke-width="${f1(58 + 6 * KS)}" stroke-linejoin="round"/>`));
  g(() => out(`<path d="${HALF}" fill="none" stroke="${C.blush}" stroke-width="58" stroke-linejoin="round"/>`));
  out(`<rect x="-6" y="-2280" width="12" height="4150" fill="${C.ground}"/>`);
}

const lens = p => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return L; };
function along(p, L, s) { s = clamp(s, 0, L[L.length - 1]); let i = 1; while (i < L.length - 1 && s > L[i]) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1]); return [lerp(p[i - 1][0], p[i][0], u), lerp(p[i - 1][1], p[i][1], u)]; }
function tube(pts, w, r) {                               // vaisseau sanguin : encre, paroi rouge, sang plus sombre
  const d = rpoly(pts, r);
  out(`<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${f1(w + 7 * KS)}" stroke-linejoin="round"/>`);
  out(`<path d="${d}" fill="none" stroke="${C.red}" stroke-width="${w}"${tr(C.red)}/>`);
  out(`<path d="${d}" fill="none" stroke="${C.redD}" stroke-width="${w * .78}" opacity=".55"/>`);
}
const globule = (x, y, k = 1) => { shape(E(x, y, 27 * k, 20 * k), C.redL, 2.2); fillOnly(E(x, y, 12 * k, 8 * k), C.red); };
function legende(x, y, s, col, size = 46) {              // étiquette : pastille de couleur + mot
  const w = tw(s, size, 800, FONT.en) + s.length * 1.4, h = size * 1.5, W = w + size * 1.75;
  shadow(R(x, y, W, h, 5), 7, 6); shape(R(x, y, W, h, 5), C.cream, 3); shape(R(x, y, size, h, 5), col, 3); txt(x + size * 1.35, y + h * .72, s, size, { w: 800, ls: 1.4 }); return W;
}
function coche(x, y, k = 1) { for (const [c, w] of [[C.ink, 54], [C.teal, 38]]) out(`<path d="M${f1(x - 88 * k)} ${f1(y + 4 * k)}L${f1(x - 26 * k)} ${f1(y + 66 * k)}L${f1(x + 92 * k)} ${f1(y - 70 * k)}" fill="none" stroke="${c}" stroke-width="${w * k}" stroke-linecap="round" stroke-linejoin="round"/>`); }
// ---------- les quatre voisins : personnages récurrents de la série ; hublot(cx, cy) dessine l'intérieur ----------
function personne(i, cx, b, t, hublot) {
  const skin = ['#7A4A30', '#8A5436', '#6B3F28', '#95603E'][i], br = Math.sin(t * 2 + i * 1.7) * 2.2, col = [C.red, C.sun, C.cream, C.teal][i];
  shape(`M${cx - 142} ${b}V${b - 120 + br}Q${cx - 140} ${b - 186 + br} ${cx - 62} ${b - 190 + br}H${cx + 62}Q${cx + 140} ${b - 186 + br} ${cx + 142} ${b - 120 + br}V${b}Z`, col, 3.6);
  shape(R(cx - 30, b - 226 + br, 60, 48, 10), skin, 3.2); shape(E(cx, b - 268 + br, 56, 64), skin, 3.6);
  if (i === 0) shape(`M${cx - 60} ${b - 278 + br}Q${cx - 58} ${b - 344 + br} ${cx} ${b - 344 + br}Q${cx + 58} ${b - 344 + br} ${cx + 60} ${b - 278 + br}Q${cx} ${b - 306 + br} ${cx - 60} ${b - 278 + br}Z`, C.ink, 3);
  if (i === 1) { shape(`M${cx - 66} ${b - 272 + br}Q${cx - 76} ${b - 356 + br} ${cx} ${b - 360 + br}Q${cx + 76} ${b - 356 + br} ${cx + 66} ${b - 272 + br}Q${cx} ${b - 318 + br} ${cx - 66} ${b - 272 + br}Z`, C.red, 3.4); shape(E(cx + 58, b - 336 + br, 22, 17), C.red, 3); out(`<path d="M${cx - 48} ${b - 318 + br}Q${cx} ${b - 344 + br} ${cx + 48} ${b - 320 + br}" fill="none" stroke="${C.sunL}" stroke-width="7"/>`); }
  if (i === 2) { shape(`M${cx - 58} ${b - 290 + br}Q${cx - 54} ${b - 342 + br} ${cx} ${b - 344 + br}Q${cx + 54} ${b - 342 + br} ${cx + 58} ${b - 290 + br}Z`, C.wallS, 3); }
  if (i === 3) { shape(`M${cx - 62} ${b - 262 + br}Q${cx - 84} ${b - 350 + br} ${cx} ${b - 352 + br}Q${cx + 84} ${b - 350 + br} ${cx + 62} ${b - 262 + br}Q${cx + 44} ${b - 316 + br} ${cx} ${b - 316 + br}Q${cx - 44} ${b - 316 + br} ${cx - 62} ${b - 262 + br}Z`, C.ink, 3); }
  hublot(cx, b - 76 + br, i);
}
// ---------- tickets de sous-titres ----------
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
function grain() {
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920; cv.id = 'grain'; const g = cv.getContext('2d'), im = g.createImageData(1080, 1920), d = im.data; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < d.length; i += 4) { const v = 255 - r() * 30; d[i] = v; d[i + 1] = v - 2; d[i + 2] = v - 5; d[i + 3] = 255; } g.putImageData(im, 0, 0);
  g.globalAlpha = .05; g.strokeStyle = '#6B5A40'; for (let i = 0; i < 900; i++) { const x = r() * 1080, y = r() * 1920; g.lineWidth = .6 + r(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + r() * 70, y + r() * 4 - 2); g.stroke(); } document.body.appendChild(cv);
}

// ---------- banc de tournage : filmer({ dur, scene(t) }) ; scene écrit dans S, à 1080×1920 ----------
function versEcran(cam) { return `<g transform="translate(${CX} ${CY}) scale(${cam.z.toFixed(5)}) translate(${(-cam.x).toFixed(2)} ${(-cam.y).toFixed(2)})">`; }
function objectif(cam) { ZL = cam.z; KS = cam.z < 1 ? Math.pow(cam.z, -.6) : Math.pow(cam.z, -.75); const m = 160 / cam.z; VB = [cam.x - CX / cam.z - m, cam.y - CY / cam.z - m, cam.x + (1080 - CX) / cam.z + m, cam.y + (1920 - CY) / cam.z + m]; }
function camera(cles) { const X = monotone(cles.map(k => [k[0], k[1]])), Y = monotone(cles.map(k => [k[0], k[2]])), Z = monotone(cles.map(k => [k[0], Math.log(k[3])])); return t => ({ x: X(t), y: Y(t), z: Math.exp(Z(t)) }); }
function flou(vx, vy, dessin) {                          // flou de filé : seulement quand l'image file
  const bx = Math.min(22, Math.max(0, vx - 34) * .24), by = Math.min(22, Math.max(0, vy - 34) * .24); if (bx + by <= .8) return dessin();
  out(`<defs><filter id="mb" filterUnits="userSpaceOnUse" x="-60" y="-60" width="1200" height="2040"><feGaussianBlur stdDeviation="${f1(bx)} ${f1(by)}"/></filter></defs><g filter="url(#mb)">`); dessin(); out('</g>');
}
async function filmer({ dur, scene }) {
  window.DUR = dur; window.EV = []; TL = await (await fetch('timeline.json')).json();
  await Promise.all(['900 40px BSD', '800 40px BSD', '800 40px ARC', '600 40px ARC'].map(f => document.fonts.load(f, 'AÉéœ'))); await document.fonts.ready; grain();
  const st = document.getElementById('stage');
  window.render = t => { t = Math.min(t, dur - .001); S.length = 0; UID = 0; KS = 1; ZL = 1; out(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="${C.paper}"/>`); scene(t); KS = 1; ZL = 1; soustitres(t); out('</svg>'); st.innerHTML = S.join('\n'); };
  window.TEXTS = t => { window.render(t); const res = []; for (const el of st.querySelectorAll('text')) { if (el.closest('[data-sub]')) continue; let op = 1; for (let n = el; n && n.id !== 'stage'; n = n.parentElement) { const o = n.getAttribute('opacity'); if (o != null) op *= +o; } if (op < .5) continue; const s = el.textContent.trim(), r = el.getBoundingClientRect(); if (s === 'Z' || /^\d+$/.test(s) || r.height < 14 || r.right <= 0 || r.bottom <= 0 || r.left >= 1080 || r.top >= 1920) continue; res.push({ id: s, text: s, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }); } return res; };
  window.render(0); window.READY = true;
}
