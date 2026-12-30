// Le corps-usine : un monde unique (origine : milieu du torse), cinq postes, une artère.
const STOP_T = 37;                                   // l'arrêt net
const FT = t => t < STOP_T ? t : t < 37.8 ? STOP_T : STOP_T + (t - 37.8) * .3;   // le temps du flux : normal, arrêt, puis au ralenti
const inV = (x, y, w, h) => x < VB[2] && x + w > VB[0] && y < VB[3] && y + h > VB[1];
const bounce = u => u <= 0 ? 0 : spring(u, 6, .38);
// ---------- contour ----------
const HALF = 'M0 -2330C340 -2330 610 -2030 610 -1640C610 -1330 480 -1080 260 -1000L260 -900C260 -830 340 -800 500 -792L1500 -780C1760 -780 1890 -640 1890 -440L1890 560C1890 860 1720 1000 1700 1240L1600 2080C1600 2200 1670 2260 1670 2420L1660 2620C1660 2700 1500 2700 1500 2620L1500 2900C1500 3030 1300 3030 1300 2900L1300 2480C1230 2460 1180 2560 1140 2600C1090 2640 1050 2580 1085 2510C1130 2400 1190 2250 1210 2080L1110 1240C1100 1080 960 960 950 700L950 -300C950 -390 880 -390 876 -300C866 200 836 600 850 1000C860 1400 910 1500 910 1760L770 4150C770 4270 1000 4300 1000 4410L300 4410L300 4200L130 2010C110 1910 40 1900 0 1900';
function silhouette() {
  const g = f => { out('<g>'); f(); out('</g><g transform="scale(-1 1)">'); f(); out('</g>'); };
  out(`<g transform="translate(60 50)" fill="${C.shade}">`); g(() => out(`<path d="${HALF}Z"/>`)); out('</g>');
  g(() => out(`<path d="${HALF}Z" fill="${C.ground}"/>`));
  g(() => out(`<path d="${HALF}" fill="none" stroke="${C.ink}" stroke-width="${f1(58 + 6 * KS)}" stroke-linejoin="round"/>`));
  g(() => out(`<path d="${HALF}" fill="none" stroke="${C.blush}" stroke-width="58" stroke-linejoin="round"/>`));
  out(`<rect x="-6" y="-2280" width="12" height="4150" fill="${C.ground}"/>`);
}
// ---------- artère ----------
const AM = [[520, 1440], [520, 745], [0, 745], [0, -1290]];                // digestion → cerveau
const AA = [[0, -560], [1060, -560], [1060, 900], [1400, 1240], [1400, 2935]];  // branche du bras, jusqu'au doigt
const lens = p => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return L; };
const LM = lens(AM), LA = lens(AA);
function along(p, L, s) { s = clamp(s, 0, L[L.length - 1]); let i = 1; while (i < L.length - 1 && s > L[i]) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1]); return [lerp(p[i - 1][0], p[i][0], u), lerp(p[i - 1][1], p[i][1], u)]; }
function tube(pts, w, r) {
  const d = rpoly(pts, r);
  out(`<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${f1(w + 7 * KS)}" stroke-linejoin="round"/>`);
  out(`<path d="${d}" fill="none" stroke="${C.red}" stroke-width="${w}"${tr(C.red)}/>`);
  out(`<path d="${d}" fill="none" stroke="${C.redD}" stroke-width="${w * .74}" opacity=".55"/>`);
}
const globule = (x, y, k = 1) => { shape(E(x, y, 27 * k, 20 * k), C.redL, 2.2); fillOnly(E(x, y, 12 * k, 8 * k), C.red); };
function sucre(x, y, k = 1, o = {}) {
  const h = 27 * k, q = o.rot || 0;
  out(`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(q)})">`);
  if (o.hero) out(`<path d="${R(-h - 13, -h - 13, 2 * h + 26, 2 * h + 26, 16)}" fill="${C.cream}" stroke="${C.ink}" stroke-width="${f1(3 * KS)}"/>`);
  shape(R(-h, -h, 2 * h, 2 * h, 7 * k), C.sun, 3);
  out(`<path d="M${-h * .55} ${h * .35}V${-h * .55}H${h * .3}" fill="none" stroke="${C.sunL}" stroke-width="${7 * k}" stroke-linecap="round" stroke-linejoin="round"/>`);
  out('</g>');
}
function cle(x, y, k = 1, rot = 0) {                 // l'insuline : une clé turquoise
  out(`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${k})">`);
  const d = 'M-52 0A26 26 0 1 1 -1 7L54 7L54 28L40 28L40 14L28 14L28 24L15 24L15 14L-1 14A26 26 0 0 1 -52 0Z';
  out(`<path d="${d}" fill="${C.cream}" stroke="${C.cream}" stroke-width="13" stroke-linejoin="round"/>`);
  shape(d, C.teal, 3.4); shape(E(-27, 1, 10), C.cream, 2.6); out('</g>');
}
// flux : cubes et globules, positions déterministes
const V = 430;
function flow(p, L, t, t0, gap, off, fn, s0 = 0, s1 = 1e9) {
  const T = FT(t), end = Math.min(L[L.length - 1], s1), head = V * (T - t0); if (head < 0) return;
  let k = Math.floor((head + off - end) / gap); if (k < 0) k = 0;
  for (; ; k++) { const s = head + off - k * gap; if (s < s0) break; if (s > end) continue; if (k * gap > head + off) break; const [x, y] = along(p, L, s); if (inV(x - 60, y - 60, 120, 120)) fn(x, y, k, s); }
}
const PILE = []; for (let r = 0; r < 25; r++) for (let c = 0; c < 3; c++) PILE.push([1002 + c * 58, 868 - r * 58, r * 3 + c]);
function artere(t) {
  tube(AA.slice(2), 108, 60); tube(AA.slice(0, 4), 190, 90); tube(AM, 190, 90);
  legende(-268, 640, 'SANG', C.red, 42);
  // raccord : on efface l'encre à la bifurcation
  fillOnly(R(60, -648, 60, 176), C.red); 
  flow(AM, LM, t, -20, 170, 60, (x, y) => globule(x + 34, y)); flow(AA, LA, t, -20, 170, 90, (x, y, k, s) => s > 100 && globule(x + (s < 2900 ? 34 : 14), y, s < 2900 ? 1 : .8));
  if (t < 41.6) flow(AM, LM, t, 13.4, 260, 0, (x, y, k) => sucre(x - 32, y, .95, { rot: (k * 37 % 24) - 12 }));
  else flow(AM, LM, t, 13.4, 74, 0, (x, y, k) => sucre(x + ((k * 53) % 3 - 1) * 48, y, .95, { rot: (k * 37 % 24) - 12 }));
  flow(AA, LA, t, 17, 260, 0, (x, y, k, s) => s > 90 && sucre(x - (s < 2900 ? 32 : 10), y, s < 2900 ? .95 : .7, { rot: (k * 41 % 24) - 12 }), 0, t < 50.2 ? 2700 : 1e9);
  // l'entassement devant la porte du muscle
  if (t > 38) for (const [x, y, i] of PILE) {
    const a = 38.6 + i * .092, q = seg(t, a, a + .4); if (q <= 0 || !inV(x - 60, y - 900, 120, 1000)) continue;
    sucre(x, lerp(-560, y, ei(q)), 1, { rot: (hash(i) - .5) * 10 });
  }
}
// ---------- poste 1 : digestion ----------
const MILL = 60, FV = 165, FOOD = [['riz', 10.75], ['plantain', 11.35], ['manioc', 12.0]];
function aliment(kind, x, y) {
  out(`<g transform="translate(${f1(x)} ${y})">`);
  if (kind === 'riz') { shape('M-58 -46Q-40 -104 0 -100Q42 -106 58 -46Z', C.cream, 3); for (const [a, b] of [[-28, -66], [-6, -82], [18, -68], [34, -58], [-14, -56], [6, -60]]) out(`<path d="M${a} ${b}l9 -4" stroke="${C.wallS}" stroke-width="5" stroke-linecap="round"/>`); shape('M-68 -50H68Q62 0 24 0H-24Q-62 0 -68 -50Z', C.blush, 3.2); out(`<path d="M-52 -32H52" stroke="${C.cream}" stroke-width="6" stroke-dasharray="12 9"/>`); }
  if (kind === 'plantain') { shape('M-84 -46Q-60 6 6 0Q66 -6 88 -66L76 -74Q44 -36 -2 -38Q-46 -38 -70 -62Z', C.sunL, 3.2); out(`<path d="M-62 -36Q-20 -8 50 -30" fill="none" stroke="${C.sunD}" stroke-width="4"/>`); shape('M88 -66L98 -84L84 -84L76 -74Z', C.blushK, 2.6); }
  if (kind === 'manioc') { shape('M-88 -22Q-70 -54 -10 -56Q50 -58 66 -44L66 -8Q40 2 -20 0Q-74 0 -88 -22Z', C.blushD, 3.2); shape(E(66, -26, 13, 19), C.cream, 3); out(`<path d="M-50 -34l16 3M-14 -42l18 2M20 -22l18 -2" stroke="${C.blushK}" stroke-width="4" stroke-linecap="round"/>`); }
  out('</g>');
}
function digestion(t) {
  if (!inV(-700, 860, 1400, 820)) return;
  const r = room(-690, 880, 1380, 790, C.sun);
  pipe([[-560, 430], [-560, 1010]], 96, C.blush, C.blushL);                  // l'arrivée du repas
  shape('M-640 1000H-480L-505 1050H-615Z', C.wallD, 3);
  // enseigne : le titre est suspendu au plafond
  const d = bounce(t - 6.45), y = lerp(-420, 0, Math.min(d, 1.12));
  if (t > 6.4) {
    for (const x of [-395, 195]) line([[x, 894], [x, 950 + y]], 5, C.ink, 'stroke-dasharray="11 6"');
    shadow(R(-450, 950 + y, 700, 208, 6), 10, 9); shape(R(-450, 950 + y, 700, 208, 6), C.cream, 4); fillOnly(R(-436, 964 + y, 672, 14), C.sun); 
    txt(-100, 1056 + y, 'LE VOYAGE', 86, { w: 900, anchor: 'middle', ls: 2 }); txt(-100, 1138 + y, 'DU SUCRE', 86, { w: 900, anchor: 'middle', ls: 2 });
  }
  // tapis d'entrée, moulin, tapis de sortie
  trestle(-470, 1420, r.fl); trestle(-190, 1420, r.fl);
  for (let k = -2; k < 60; k++) {
    let kind, tm; if (k >= 0 && k < 3) [kind, tm] = FOOD[k]; else if (k < 0) continue; else { kind = FOOD[k % 3][0]; tm = 12.0 + (k - 2) * 1.5; }
    const x = -10 - FV * (tm - FT(t)); if (x < -560) continue; const f = seg(FT(t), tm, tm + .35); if (f >= 1) continue;
    const drop = x < -545 ? 0 : 1; if (drop) aliment(kind, x + f * 40, 1398 + ei(f) * 120 - (f > 0 ? 60 * Math.sin(f * 3) : 0));
  }
  belt([-620, 1410], [-20, 1410], 1.25);
  const on = t < STOP_T && t > 6 ? 1 : 0, vib = on * Math.sin(t * 60) * 2;
  shape(`M${-40 + vib} 1360H${230 + vib}L${190 + vib} 1450H${10 + vib}Z`, C.wallD, 3.4);
  shape(R(-20 + vib, 1450, 230, 166, 8), C.blush, 3.6); gear(60 + vib, 1532, 46, 9, FT(t) * 150, C.sun); gear(136 + vib, 1532, 34, 7, -FT(t) * 200 + 14, C.wallD);
  shape(R(208 + vib, 1546, 40, 58, 4), C.ink, 0);
  belt([240, 1610], [560, 1610], 1.1);
  for (let k = 0; k < 90; k++) { const a = 11.2 + k * .55, u = (FT(t) - a) * 300; if (u < 0 || u > 270) continue; sucre(255 + u, 1570, .95); }
  // élévateur : du tapis à l'artère
  shape(R(425, 1420, 190, 60, 8), C.redD, 3.4);
  for (let k = 0; k < 90; k++) { const a = 11.2 + k * .55 + .9, u = seg(FT(t), a, a + .45); if (u <= 0 || u >= 1) continue; sucre(520, lerp(1570, 1440, ss(u)), .95); }
  worker(-330, r.fl, { s: 1.75, cap: C.red, coat: C.cream, front: [120 + 14 * Math.sin(FT(t) * 6), 20], back: [-30, -10] });
  worker(330, 1588, { s: 1.5, cap: C.sun, coat: C.cream, front: [70 + 20 * Math.sin(FT(t) * 5.7), 10], back: [-60, 10] });
  plaque(-640, 1220, 'DIGESTION', null, { n: 1, size: 56 });
  const g = bounce(t - 13.45); if (t > 13.4) { line([[330, 894], [330, 1240]], 3.5, C.ink, 'stroke-dasharray="9 5"'); legende(150, lerp(980, 1236, Math.min(g, 1.1)), 'GLUCOSE', C.sun, 48); }
}
function legende(x, y, s, col, size = 46) {
  const w = tw(s, size, 800, FONT.en) + s.length * 1.4, h = size * 1.5, W = w + size * 1.75;
  shadow(R(x, y, W, h, 5), 7, 6); shape(R(x, y, W, h, 5), C.cream, 3); shape(R(x, y, size, h, 5), col, 3); txt(x + size * 1.35, y + h * .72, s, size, { w: 800, ls: 1.4 });
  return W;
}
// ---------- poste 2 : cerveau (salle de contrôle, toujours ouverte) ----------
const DIALS = [['CŒUR', -285, 0], ['YEUX', -95, 1], ['REINS', 95, 2], ['NERFS', 285, 3]];
function cerveau(t) {
  if (!inV(-460, -1990, 920, 720)) return;
  const sick = t > STOP_T, room2 = room(-440, -1990, 880, 690, C.sun), fl = room2.fl;
  if (sick) fillOnly(R(-425, -1975, 850, 640), C.groundL, `opacity="${f1(.32 * ss(seg(t, 45, 46)) * 100) / 100}"`);
  const dead = i => { const w = { 0: 48.35, 1: 48.9, 2: 49.45, 3: 49.85 }[i]; return ss(seg(t, w, w + .3)); };
  for (const [s, x, i] of DIALS) {
    const q = dead(i), k = 1 + .16 * pulse(t, [48.35, 48.9, 49.45, 49.85][i], .4);
    out(`<g transform="translate(${x} -1760) scale(${f1(k * 100) / 100})">`);
    shape(R(-84, -92, 168, 216, 10), C.wallD, 3.2); shape(E(0, -8, 66), q > .5 ? C.wallS : C.cream, 3.2);
    const a = lerp(-40 + 10 * Math.sin(FT(t) * 5 + i), -205, q) * Math.PI / 180;
    out(`<path d="M-50 -8A50 50 0 0 1 50 -8" fill="none" stroke="${q > .5 ? C.shade : C.sun}" stroke-width="13"/>`);
    out(`<path d="M-50 -8A50 50 0 0 1 -43 -33" fill="none" stroke="${C.red}" stroke-width="13"/>`);
    line([[0, -8], [Math.cos(a) * 48, -8 + Math.sin(a) * 48]], 6); shape(E(0, -8, 8), C.ink, 0);
    txt(0, 106, s, 44, { w: 800, anchor: 'middle', ls: 1 }); out('</g>');
  }
  // l'alarme, qui ne s'allume jamais
  shape(R(208, -1956, 196, 52, 6), C.cream, 3); txt(306, -1916, 'ALARME', 42, { w: 800, anchor: 'middle', ls: 1 });
  shape('M158 -1904V-1924Q158 -1956 180 -1956Q202 -1956 202 -1924V-1904Z', sick ? C.wallS : C.redL, 3.2); shape(R(150, -1906, 60, 12, 3), C.ink, 0);
  // foyer : le cerveau brûle le glucose
  const fire = t > 17.2 ? 1 : .25;   // ne baisse pas pendant la panne : le cerveau capte le glucose sans insuline
  shape(R(-150, -1540, 300, 200, 12), C.blush, 3.6); shape('M-104 -1350V-1440Q-104 -1500 0 -1500Q104 -1500 104 -1440V-1350Z', C.ink, 0);
  for (const [x, h, p] of [[-52, 88, 0], [0, 122, 1.7], [52, 92, 3.1]]) { const H = h * fire * (1 + .14 * Math.sin(t * 19 + p)); shape(`M${x - 34} -1350Q${x - 40} ${-1350 - H * .55} ${x + 4 * Math.sin(FT(t) * 9 + p)} ${-1350 - H}Q${x + 40} ${-1350 - H * .5} ${x + 34} -1350Z`, C.sun, 2.6); }
  // le veilleur
  if (!sick) { shape(R(210, -1450, 180, 16, 3), C.blushD, 3); line([[230, -1434], [230, fl]], 6); line([[370, -1434], [370, fl]], 6); worker(255, fl, { s: 2, cap: C.cream, front: [100 + 20 * Math.sin(t * 5), -20], back: [-20, 0] }); worker(-300, fl, { s: 2, cap: C.sun, front: [80 + 22 * Math.sin(t * 6), 20], back: [-40, 0] }); }
  else {
    shape(R(190, -1440, 200, 16, 3), C.blushD, 3); line([[210, -1424], [210, fl]], 6); line([[374, -1424], [374, fl]], 6);
    const br = Math.sin(t * 2.4) * 3; shape(R(330, -1400, 60, 12, 3), C.blushK, 2.6); line([[384, -1398], [384, -1500]], 6);
    out(`<g transform="translate(330 ${fl - 4}) rotate(${-24 + br * .4})">`); worker(0, 0, { s: 2, cap: C.sun, front: [-62, -20], back: [-70, -10], sit: true }); out('</g>');
    for (let k = 0; k < 3; k++) { const u = ((t * .45 + k / 3) % 1); if (t > 45.4) out(`<g opacity="${f1(Math.sin(u * Math.PI) * 100) / 100}">`), txt(236 - u * 60, -1480 - u * 120, 'Z', 40 + u * 34, { w: 900 }), out('</g>'); }
  }
  plaque(-420, -1966, 'CERVEAU', null, { n: 2, size: 54 });
}
// ---------- poste 3 : pancréas ----------
const KEYT = [22.75, 23.35, 23.95, 24.75, 25.6, 26.6, 27.6, 28.6, 29.8, 31, 32.2, 33.4, 34.6, 35.8, 36.6];
function pancreas(t) {
  if (!inV(140, -20, 660, 620)) return;
  const r = room(150, 0, 650, 590, C.teal), sick = t > STOP_T;
  const v = sick ? .97 : steps([[20.9, .28], [22.2, .8], [26.5, .8], [30, .42]], t);
  // grand cadran : le sucre dans le sang
  shape(E(610, 190, 122), C.wallD, 3.6); gauge(610, 190, 104, v); sucre(610, 246, .62);
  // presse à clés + râtelier
  const arr = sick ? 37 : KEYT.reduce((a, k) => t >= k - .25 ? k : a, -9), st = pulse(t, arr - .25, .3);
  shape(R(248, 210, 196, 40, 6), C.blush, 3.2); line([[346, 250], [346, 292 + st * 50]], 16, C.ink); shape(R(276, 286 + st * 50, 140, 34, 5), C.blushD, 3.2); shape(R(256, 392, 180, 30, 5), C.wallD, 3.2); line([[276, 422], [276, r.fl]], 6); line([[416, 422], [416, r.fl]], 6);
  if (!sick && t > 21.6) cle(346, 372, .92);
  // sortie vers l'artère
  shape(R(96, 336, 70, 74, 6), C.teal, 3.4); shape(R(110, 350, 60, 46, 3), C.ink, 0);
  for (const k of KEYT) { const u = seg(t, k, k + .3); if (u > 0 && u < 1 && !sick) cle(lerp(330, 0, ss(u)), 372, .92); }
  const pull = !sick ? pulse(t, arr - .35, .5) : 0;
  worker(520, r.fl, { s: 1.95, cap: C.sun, coat: C.cream, front: [-100, 0], back: sick ? [-10, 0] : [-110 - 40 * pull, 10], lean: sick ? 0 : -4 * pull });
  if (t > 38.6) { line([[346, 14], [346, 320]], 3.2, C.ink, 'stroke-dasharray="9 5"'); }
  plaque(176, 26, 'PANCRÉAS', null, { n: 3, size: 54 });
  if (t > 22.85) legende(236, lerp(60, 484, Math.min(bounce(t - 22.85), 1.04)), 'INSULINE', C.teal, 46);
}
// clés dans l'artère : pancréas → bras → serrure
const KP = [[0, 372], [0, -560], [1060, -560], [1060, 30]], KL = lens(KP), KEND = KL[KL.length - 1];
const keyS = (t, k) => ss(seg(t, k + .3, k + 3.0)) * KEND;
function clesEnRoute(t) {
  for (const k of KEYT) { if (t < k + .3 || t > Math.min(k + 3.0, STOP_T + 1)) continue; const s = keyS(Math.min(t, STOP_T), k), [x, y] = along(KP, KL, s); if (inV(x - 80, y - 80, 160, 160)) cle(x, y, 1.05, 8 * Math.sin(t * 5 + k)); }
}
// ---------- poste 4 : muscle ----------
const doorOpen = t => t < 26.75 ? 0 : t < STOP_T ? Math.min(1.03, bounce((t - 26.75) * .9)) : t < 38.0 ? lerp(1, 0, eo(seg(t, 37.0, 37.25))) : t < 40.8 ? .0 : .16 * bounce((t - 40.8) * 1.2) + .02 * Math.sin(t * 34) * (1 - ss(seg(t, 41.6, 42.4)));
function muscle(t) {
  if (!inV(1100, -440, 760, 1060)) return;
  const r = room(1170, -430, 640, 1000, C.red), op = doorOpen(t), run = t > 28.0 && t < STOP_T, gl = run ? ss(seg(t, 28.5, 28.9)) : t >= STOP_T ? .0 : 0;
  // porte : ouverture dans le mur commun avec l'artère
  const y0 = -40, h = 290;
  shape(R(1136, y0 - 26, 60, h + 52, 6), C.wallD, 3.4); shape(R(1143, y0, 46, h), C.redD, 3);
  const ph = h * (1 - op * .94);
  shape(R(1143, y0, 46, Math.max(14, ph)), C.wallD, 3.2); for (let y = y0 + 22; y < y0 + ph - 8; y += 26) line([[1146, y], [1186, y]], 3);
  // serrure turquoise
  const turn = t < STOP_T ? ss(seg(t, 26.3, 26.7)) : 0;
  shape(R(1206, y0 - 26, 98, 112, 8), C.teal, 3.4);
  if ((t > 26.05 && t < STOP_T) || t > 40.2) { const kx = t < STOP_T ? lerp(1070, 1254, ss(seg(t, 26.0, 26.3))) : lerp(1070, 1254, ss(seg(t, 40.1, 40.5))); cle(kx, y0 + 28, .86, t < STOP_T ? turn * 90 : 26 * seg(t, 40.5, 40.9) + 5 * Math.sin(t * 30) * (1 - seg(t, 41.6, 42.4))); }
  else { shape(E(1255, y0 + 18, 13), C.ink, 0); shape(R(1249, y0 + 20, 12, 34), C.ink, 0); }
  // tapis et foyer
  belt([1206, 274], [1540, 274], 1.1); trestle(1290, 286, r.fl); trestle(1450, 286, r.fl);
  if (t > 27.4) for (let k = 0; k < 60; k++) { const a = 27.35 + k * .42, u = (Math.min(t, STOP_T) - a) + Math.max(0, t - 37.9) * .55; if (a > STOP_T || u < 0 || u > 1.15) continue; sucre(1110 + Math.min(u, .2) * 500 + Math.max(0, u - .2) * 330, 234, .92); }
  if (t > 41.0) { const u = seg(t, 41.1, 43.5); sucre(lerp(1130, 1500, ss(u)), 234, .92); }
  shape(R(1530, 120, 210, 414, 12), C.blush, 3.6); shape('M1560 480V360Q1560 300 1635 300Q1710 300 1710 360V480Z', C.ink, 0);
  if (t > 27) for (const [x, hh, p] of [[1600, 90, 0], [1636, 130, 2], [1674, 96, 4]]) { const H = hh * Math.max(run ? 1 : 0, t > STOP_T ? .22 : .2 * seg(t, 27, 28)) * (1 + .13 * Math.sin(FT(t) * 20 + p)); shape(`M${x - 28} 480Q${x - 32} ${480 - H * .5} ${x} ${480 - H}Q${x + 32} ${480 - H * .5} ${x + 28} 480Z`, C.sun, 2.6); }
  // volant : le mouvement
  const w = t < 28 ? 0 : (Math.min(t, STOP_T) - 28) * 260 + (t > STOP_T ? 40 * eo(seg(t, 37, 38)) : 0);
  if (gl) out(`<circle cx="1500" cy="-168" r="${170 + 10 * Math.sin(t * 12)}" fill="${C.sunL}" opacity=".5"/>`);
  shape(E(1500, -168, 132), C.red, 4); shape(E(1500, -168, 98), C.wall, 3); for (let k = 0; k < 5; k++) { const a = (w + k * 72) * Math.PI / 180; line([[1500, -168], [1500 + Math.cos(a) * 98, -168 + Math.sin(a) * 98]], 13, C.red); } shape(E(1500, -168, 26), C.sun, 3.4);
  line([[1500, -36], [1590, 120]], 9);
  worker(1236, r.fl, { s: 2, cap: C.sun, coat: C.cream, front: run ? [150 + 16 * Math.sin(t * 9), 0] : [20, 10], back: run ? [-150 - 16 * Math.sin(t * 9), 0] : [-14, 0] });
  if (t > 28.7 && t < STOP_T + .4) legende(1520, lerp(-330, 34, Math.min(1.05, bounce(t - 28.7))) - 0, 'ÉNERGIE', C.sunL, 46);
  plaque(1196, -404, 'MUSCLE', null, { n: 4, size: 54 });
}
// ---------- poste 5 : foie ----------
function foie(t) {
  if (!inV(-780, -430, 700, 900)) return;
  const r = room(-770, -420, 620, 870, C.blushD), T = Math.min(t, STOP_T), nuit = ss(seg(t, 32.95, 33.35)) * (1 - ss(seg(t, 34.6, 35)));
  fillOnly(R(-756, -406, 592, 820), C.groundL, `opacity="${f1(nuit * 24) / 100}"`);
  const sh = [-60, 100, 260];
  for (const y of sh) { shape(R(-730, y, 400, 16, 3), C.blushD, 3.2); } line([[-722, -190], [-722, r.fl]], 8); line([[-338, -190], [-338, r.fl]], 8);
  // réserve : se remplit (31,6-33) puis rend (33,5-34,8)
  let nIn = Math.floor(clamp((T - 30.9) / .15, 0, 15)) + 0, nOut = Math.floor(clamp((T - 33.55) / .16, 0, 8));
  for (let i = 0; i < 15; i++) { const row = 2 - Math.floor(i / 5), x = -676 + (i % 5) * 74, y = sh[row] - 28; if (i < nIn && i < 15 - nOut) sucre(x, y, .98); }
  shape(R(-184, 116, 70, 150, 6), C.wallD, 3.4); shape(R(-176, 130, 60, 122, 3), C.redD, 0);
  for (let i = 0; i < 15; i++) { const a = 30.6 + i * .15, u = seg(T, a, a + .3); if (u > 0 && u < 1) sucre(lerp(-40, -300, u), lerp(190, 170 - 60 * Math.sin(u * 3), u), .95); }
  for (let i = 0; i < 8; i++) { const a = 33.55 + i * .16, u = seg(T, a, a + .45); if (u > 0 && u < 1) sucre(lerp(-300, -30, u), 190, .95); }
  // horloge
  const hr = 13 + 5 * ss(seg(T, 33.0, 34.4)); shape(E(-250, -250, 78), C.cream, 3.8); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; line([[-250 + Math.cos(a) * 60, -250 + Math.sin(a) * 60], [-250 + Math.cos(a) * 68, -250 + Math.sin(a) * 68]], 3.4); }
  const am = hr * 2 * Math.PI - Math.PI / 2, ah = hr / 12 * 2 * Math.PI - Math.PI / 2; line([[-250, -250], [-250 + Math.cos(ah) * 36, -250 + Math.sin(ah) * 36]], 9); line([[-250, -250], [-250 + Math.cos(am) * 54, -250 + Math.sin(am) * 54]], 5);
  worker(-262, r.fl, { s: 2, cap: C.sun, coat: C.cream, front: [80 + 40 * Math.sin(T * 8), 10], back: [-80 - 40 * Math.sin(T * 8), 10] });
  if (t > 32.5) legende(-722, lerp(-420, 318, Math.min(1.04, bounce(t - 32.5))), 'RÉSERVE', C.sun, 46);
  plaque(-744, -394, 'FOIE', null, { n: 5, size: 54 });
}
// ---------- décor d'organes muets (vue d'ensemble) ----------
function corps(t) {
  silhouette(); 
  digestion(t); foie(t); artere(t); 
  if (inV(-700, 860, 1400, 820)) shape(R(425, 1420, 190, 60, 8), C.redD, 3.4);
  pancreas(t); cerveau(t); muscle(t); clesEnRoute(t);
  // sucre vedette
  if (t > 14.6 && t < 17.55) { const s = heroS(t), [x, y] = along(AM, LM, s); sucre(x, y, 1.25, { hero: true, rot: 6 * Math.sin(t * 7) }); }
  // panneaux de la panne
  if (t > 42.9 && t < 47) panneauDiabete(t);
}
const heroS = t => LM[3] * eio(seg(t, 14.6, 17.5));
function panneauDiabete(t) {
  const d = bounce(t - 44.2); if (t < 44.18) return; const y = lerp(-900, -300, Math.min(d, 1.08));
  for (const x of [690, 1110]) line([[x, -1200], [x, y]], 6, C.ink, 'stroke-dasharray="13 7"');
  shadow(R(620, y, 560, 184, 8), 12, 10, C.groundD); shape(R(620, y, 560, 184, 8), C.cream, 4.4); fillOnly(R(634, y + 14, 532, 12), C.red); txt(900, y + 156, 'DIABÈTE', 118, { w: 900, anchor: 'middle', ls: 4 });
}
// ---------- le doigt, la goutte, le lecteur ----------
const DROP = 51.75, LAND = 52.05, OKT = 52.95;
function lecteur(t) {
  if (t < 49 || !inV(900, 2900, 1000, 1500)) return;
  const x = 1400, y = 3330;
  shape(R(x - 44, y - 96, 88, 130, 8), C.cream, 3.6); const wet = seg(t, LAND, LAND + .4); if (wet > 0) fillOnly(R(x - 24, y - 84, 48, 100 * wet, 8), C.red);
  shadow(R(x - 330, y, 660, 800, 70), 22, 18, C.shade); shape(R(x - 330, y, 660, 800, 70), C.teal, 4.4); fillOnly(R(x - 300, y + 26, 600, 16, 8), C.tealL);
  shape(R(x - 270, y + 80, 540, 480, 26), C.ink, 0); const on = t > LAND + .15; shape(R(x - 256, y + 94, 512, 452, 18), on ? C.cream : C.wallS, 3);
  if (on) {
    txt(x, y + 168, 'GLYCÉMIE', 66, { w: 800, anchor: 'middle', ls: 2 }); const k = seg(t, OKT, OKT + .28);
    if (t < OKT) { txt(x, y + 440, '?', 270, { w: 900, anchor: 'middle' }); for (let i = 0; i < 5; i++) shape(R(x - 150 + i * 62, y + 478, 48, 26, 4), (t - LAND - .3) / .55 * 5 > i ? C.sun : C.wallS, 2.6); }
    else { const b = 1 + .25 * pulse(t, OKT, .35); coche(x, y + 318, 1.1 * b); txt(x, y + 512, 'MESURÉE', 76, { w: 900, anchor: 'middle', ls: 3 }); }
  }
  shape(E(x, y + 676, 58), C.cream, 4); shape(E(x, y + 676, 26), C.red, 0);
  // goutte
  const g = seg(t, 51.05, DROP), f = seg(t, DROP, LAND);
  if (g > 0 && t < LAND) { const k = 1.25 * eo(g), cy = 3018 + 26 * k + ei(f) * 190; shape(`M${x} ${f1(cy - 48 * k)}C${f1(x + 14 * k)} ${f1(cy - 18 * k)} ${f1(x + 32 * k)} ${f1(cy)} ${f1(x + 32 * k)} ${f1(cy + 18 * k)}A${f1(32 * k)} ${f1(32 * k)} 0 0 1 ${f1(x - 32 * k)} ${f1(cy + 18 * k)}C${f1(x - 32 * k)} ${f1(cy)} ${f1(x - 14 * k)} ${f1(cy - 18 * k)} ${x} ${f1(cy - 48 * k)}Z`, C.red, 3.6); sucre(x, cy + 16 * k, .46 * k); }
}
function coche(x, y, k = 1) { out(`<path d="M${f1(x - 88 * k)} ${f1(y + 4 * k)}L${f1(x - 26 * k)} ${f1(y + 66 * k)}L${f1(x + 92 * k)} ${f1(y - 70 * k)}" fill="none" stroke="${C.ink}" stroke-width="${54 * k}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${f1(x - 88 * k)} ${f1(y + 4 * k)}L${f1(x - 26 * k)} ${f1(y + 66 * k)}L${f1(x + 92 * k)} ${f1(y - 70 * k)}" fill="none" stroke="${C.teal}" stroke-width="${38 * k}" stroke-linecap="round" stroke-linejoin="round"/>`); }
