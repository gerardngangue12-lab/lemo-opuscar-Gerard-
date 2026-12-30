// LE VOYAGE DES GRAISSES · 60 s. Ocre = graisse, rouge = sang, turquoise = barges de l'intestin, crème = pirogues du foie.
const BOUCHE = 43.75;                                    // le passage se ferme : tout s'arrête
const FT = t => Math.min(t, BOUCHE);
// ---------- navires et cargaison ----------
function goutte(x, y, k = 1, rot = 0) {
  out(`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(k * 100) / 100})">`);
  shape('M0 -34C10 -16 26 -4 26 12A26 26 0 0 1 -26 12C-26 -4 -10 -16 0 -34Z', C.sun, 3); out(`<path d="M-13 12A13 13 0 0 0 -2 25" fill="none" stroke="${C.sunL}" stroke-width="6" stroke-linecap="round"/>`); out('</g>');
}
const bille = (x, y, k = 1) => { shape(E(x, y, 17 * k), C.sun, 2.8); fillOnly(E(x - 5 * k, y - 5 * k, 5 * k), C.sunL); };
function barge(x, y, n = 3, o = {}) {                    // grand bateau de l'intestin
  out(`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)})">`);
  for (let i = 0; i < n; i++) goutte(-52 + i * 48, -26, .92);
  if (o.fanion) { line([[86, 0], [86, -84]], 4); shape('M86 -84L128 -70L86 -56Z', C.cream, 2.8); }
  shape('M-104 -14H104Q98 44 58 46H-62Q-98 42 -104 -14Z', C.teal, 3.6); fillOnly('M-96 -2H97L95 10H-94Z', C.tealL);
  for (const a of [-56, -8, 40]) shape(E(a, 26, 7), C.cream, 2.4); out('</g>');
}
function pirogue(x, y, k = 1, rot = 0, plein = 3) {      // petit bateau du foie, chargé de cholestérol
  out(`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(k * 100) / 100})">`);
  for (let i = 0; i < plein; i++) bille(-28 + i * 28, -10, .85);
  shape('M-72 -20Q-52 -4 0 -4Q52 -4 72 -20Q58 26 0 27Q-58 26 -72 -20Z', C.cream, 3.2); fillOnly('M-54 4Q0 14 54 4L49 11Q0 20 -49 11Z', C.blushD); out('</g>');
}
// ---------- le fleuve ----------
const RV = [[-640, 1670], [560, 1670], [560, 860], [-600, 860], [-600, 60], [600, 60], [600, -615], [0, -615], [0, -1290]], RL = lens(RV);
const XM = 600, YM = -285, SV = RL[5] , vit = 300;       // l'artère verticale du plan signature : x = 600
// ---------- le dépôt ----------
const G = t => steps([[35.9, 0], [38.6, .3], [40.2, .55], [42.9, .86], [43.7, .95]], t, x => x);
const bosse = (y, t) => 112 * G(t) * Math.exp(-Math.pow((y - YM) / 125, 2));
function flot(t) {
  const T = FT(t);
  for (let k = 0; k < 90; k++) { const s = (T * 230 + k * 150) % RL[8]; let [x, y] = along(RV, RL, s); const d = (k % 3 - 1) * 66; if (Math.abs(x - XM) < 1 && y < 20 && y > -560) x += d * (1 - bosse(y, t) / 118); else if (s < RL[1] || (s > RL[2] && s < RL[3]) || (s > RL[4] && s < RL[5]) || (s > RL[6] && s < RL[7])) y += d; else x += d; if (inV(x - 40, y - 40, 80, 80)) globule(x, y, .9); }
}
const convoi = monotone([[7.0, -260], [8.7, 620], [14.5, 620], [16.6, RL[2] + 60], [18.2, RL[2] + 330], [21.0, RL[2] + 520], [22.2, RL[2] + 860], [25.6, RL[2] + 1010], [27.6, RL[4] + 40], [30.2, RL[4] + 1500], [34, RL[7]]]);
const chargees = t => Math.floor(clamp((t - 12.75) / .55, 0, 3));
function barges(t) {
  if (t > 31) return; const s = convoi(t);
  for (let i = 2; i >= 0; i--) { const q = s - i * 285; if (q < 0) continue; const [x, y] = along(RV, RL, q), n = i ? 3 : t < 14.6 ? chargees(t) : t < 18.2 ? 3 : t < 23 ? 2 : 1; if (inV(x - 160, y - 120, 320, 240)) barge(x, y + 4 * Math.sin(t * 3 + i) + 18, n, { fanion: !i }); }
}
const S0 = RL[4] + 520;                                   // la cale de lancement, sous le chantier
const ECHOUE = []; for (let i = 0; i < 14; i++) ECHOUE.push([i % 2 ? 1 : -1, YM + 150 - ((i * 53) % 290), 35.7 + i * .52]);
function pirogues(t) {
  const T = FT(t);
  const trains = [[27.9, 1.0, 0, 200], [30.4, .8, -52, 200], [30.7, .8, 52, 200], [33.4, .62, -18, 200], [33.6, .7, 34, 200]];
  trains.forEach(([a, pas, voie, n], j) => { for (let k = 0; k < n; k++) { const t0 = a + k * pas; if (T < t0 || t0 > 42.6) break; const s = S0 + (T - t0) * vit; if (s > RL[7] + 500) continue; let [x, y] = along(RV, RL, s), v = voie; const vert = s > SV + 60 && s < RL[6] - 60; if (vert) x += v * (1 - bosse(y, t) / 100); else y += v * .8; if (inV(x - 90, y - 50, 180, 100)) pirogue(x, y + 3 * Math.sin(T * 4 + k + j), .62, vert ? 5 * Math.sin(T * 3 + k) : 0); } });
}
function depot(t) {
  if (t < 35.5 || !inV(XM - 130, -520, 260, 500)) return;
  for (const c of [-1, 1]) {
    const bord = [], n = 40; for (let i = 0; i <= n; i++) { const y = YM + 260 - i * 13; bord.push([XM + c * (115 - bosse(y, t)), y]); }
    if (G(t) > .02) {
      shape(PL([[XM + c * 115, YM + 260], ...bord, [XM + c * 115, YM - 260]]) + 'Z', C.sunL, 0);
      const e = 11 * clamp(G(t) * 5), ext = bord.map(([x, y]) => [x + c * Math.min(e, bosse(y, t) * .6), y]);   // la paroi soulevée : bande rouge effilée aux deux bouts
      out(`<path d="${PL([...bord, ...ext.reverse()])}Z" fill="${C.red}"/>`); line(ext, 2.6); line(bord, 3.4);
      for (let i = 0; i < 26; i++) { const y = YM + 120 - hash(i) * 240, x = 102 - hash(i + 40) * 92; if (x > 119 - bosse(y, t) + 8) bille(XM + c * x, y, .42 + hash(i + 9) * .3); }
    }
  }
  for (const [c, y, a] of ECHOUE) {
    const u = seg(t, a - 1.0, a); if (u <= 0) continue; const xm = 115 - bosse(y, Math.max(a, Math.min(t, a + 1.2))) - 14, d = 115 - bosse(y, t); if (xm > d + 26) continue;
    pirogue(XM + c * lerp(10, xm, ei(u)), lerp(y + 270, y, eo(u)), .5, c * 62 * ei(u), 3);
  }
  if (t > BOUCHE - .06) { const k = backE(seg(t, BOUCHE - .06, BOUCHE + .16), 2.4); out(`<g transform="translate(${XM} ${YM}) scale(${f1(k * 100) / 100})">`); shape('M-30 -52Q-4 -72 26 -50Q46 -22 32 8Q44 40 14 58Q-18 72 -34 44Q-52 12 -36 -14Q-46 -38 -30 -52Z', C.blushK, 4); for (const [a, b] of [[-8, -26], [10, 6], [-12, 28], [12, -40], [2, 44]]) shape(E(a, b, 10, 7), C.red, 1.8); out('</g>'); }
}
function compteur(t) {                                   // les années passent, au même endroit
  if (t < 37.9 || t > 44.6) return; const d = bounce(t - 37.95), x = XM - 172, y = lerp(-640, -470, Math.min(d, 1.06));
  for (const a of [18, 90]) line([[x + a, -700], [x + a, y]], 1.6, C.ink, 'stroke-dasharray="4 2.5"');
  shadow(R(x, y, 108, 74, 4), 4, 4, C.redD); shape(R(x, y, 108, 74, 4), C.cream, 3); const n = [5, 10, 15, 20, 25, 30], i = Math.min(5, Math.floor(clamp((t - 38.5) / .78, 0, 5)));
  txt(x + 54, y + 42, String(n[i]), 46, { w: 900, anchor: 'middle' }); txt(x + 54, y + 66, 'ANNÉES', 23, { w: 800, anchor: 'middle', ls: .8 });
}
// ---------- poste 1 : le port de l'intestin ----------
const MOTS = { a: 9.95, b: 10.5, c: 11.15 };
function aliment(q, x, y, rot) {
  out(`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})">`);
  if (q === 'a') for (const [a, b, r] of [[-22, 4, -20], [20, -4, 24]]) { out(`<g transform="translate(${a} ${b}) rotate(${r})">`); shape('M0 -34C20 -34 22 -10 13 0C24 12 20 36 0 36C-20 36 -24 12 -13 0C-22 -10 -20 -34 0 -34Z', C.bread, 3); for (const [c, d] of [[-6, -18], [7, -12], [-7, 16], [7, 22]]) out(`<path d="M${c} ${d}v7" stroke="${C.sunD}" stroke-width="4" stroke-linecap="round"/>`); out('</g>'); }
  if (q === 'b') { shape('M0 -56C20 -56 24 -22 38 2C52 34 26 56 0 56C-26 56 -52 34 -38 2C-24 -22 -20 -56 0 -56Z', C.tealD, 3.2); shape('M0 -42C14 -42 17 -16 28 5C38 30 18 45 0 45C-18 45 -38 30 -28 5C-17 -16 -14 -42 0 -42Z', C.sunL, 2.4); shape(E(0, 14, 17), C.blushD, 2.6); }
  if (q === 'c') { shape('M-13 -62H13V-40Q32 -30 32 -8V54Q32 60 26 60H-26Q-32 60 -32 54V-8Q-32 -30 -13 -40Z', C.red, 3.2); shape(R(-15, -76, 30, 18, 4), C.cream, 2.8); shape(R(-32, -2, 64, 38), C.cream, 2.6); txt(0, 26, 'HUILE', 25, { w: 800, anchor: 'middle' }); }
  out('</g>');
}
function port(t) {
  if (!inV(-720, 980, 1440, 860)) return; const r = room(-700, 1010, 1400, 800, C.sun);
  fillOnly(R(-686, 1548, 1372, 240), C.wallD); shape(R(-686, 1530, 640, 22), C.blush, 3); shape(R(90, 1530, 340, 22), C.blush, 3);
  // enseigne-titre
  const d = bounce(t - 6.3), y = lerp(560, 1062, Math.min(d, 1.05));
  if (t > 6.28) { for (const x of [-300, 330]) line([[x, 1024], [x, y]], 5, C.ink, 'stroke-dasharray="11 6"'); shadow(R(-360, y, 750, 214, 6), 10, 9); shape(R(-360, y, 750, 214, 6), C.cream, 4); fillOnly(R(-346, y + 14, 722, 14), C.sun); txt(15, y + 108, 'LE VOYAGE', 88, { w: 900, anchor: 'middle', ls: 2 }); txt(15, y + 192, 'DES GRAISSES', 88, { w: 900, anchor: 'middle', ls: 2 }); }
  // arrivée du repas, presse
  shape('M-590 1096H-450L-425 1132H-615Z', C.wallD, 3);
  for (const [q, a] of [['a', MOTS.a], ['b', MOTS.b], ['c', MOTS.c], ['a', 12.2], ['b', 13], ['c', 13.8]]) { const u = (t - a) / .42; if (u > 0 && u < 1) aliment(q, -520, lerp(1150, 1370, u * u), 14 * Math.sin(a * 9) * u); }
  const on = t > 10.3 && t < 15 ? 1 : 0, vib = on * Math.sin(t * 60) * 2;
  shape(`M${-620 + vib} 1300H${-420 + vib}L${-450 + vib} 1376H${-590 + vib}Z`, C.wallD, 3.4); shape(R(-606, 1376, 172, 154, 8), C.blush, 3.6); const pr = on * Math.abs(Math.sin(t * 5.7)); line([[-520, 1400], [-520, 1420 + 30 * pr]], 14); shape(R(-582, 1420 + 30 * pr, 124, 18, 4), C.blushD, 3); shape(R(-582, 1484, 124, 28, 4), C.sun, 3);
  // rampe des gouttes vers le quai
  belt([-420, 1470], [-70, 1470], 1.05); trestle(-330, 1482, 1530); trestle(-160, 1482, 1530);
  for (let k = 0; k < 8; k++) { const a = 10.9 + k * .55, x = -410 + (t - a) * 190; if (t < a || x > -52) continue; goutte(x, 1436, .9); }
  for (let k = 0; k < 3; k++) { const a = 12.75 + k * .55, u = seg(t, a - .3, a); if (u > 0 && u < 1) goutte(lerp(-56, -72 + k * 48, u), lerp(1440, 1636, u * u), .92); }
  worker(-250, 1530, { s: 1.75, cap: C.red, front: [110 + 16 * Math.sin(t * 6), 20], back: [-30, -10] }); worker(230, 1530, { s: 1.85, cap: C.sun, front: [150 + 18 * Math.sin(t * 5), 0], back: [-20, 0] });
  plaque(-280, 1310, 'INTESTIN', null, { n: 1, size: 58 });
}
// ---------- poste 2 : cœur et muscles ----------
const COEUR = 'M0 96C-84 40 -118 -6 -104 -54C-90 -102 -30 -108 0 -62C30 -108 90 -102 104 -54C118 -6 84 40 0 96Z';
function coeur(t) {
  if (!inV(90, 170, 740, 600)) return; const r = room(130, 190, 640, 530, C.red), mort = t > BOUCHE + .4, run = t > 18.1 && !mort;
  if (mort) fillOnly(R(144, 204, 612, 502), C.groundL, 'opacity=".45"');
  const b = run ? Math.pow(Math.max(0, Math.sin(t * Math.PI * 2)), 6) + .6 * Math.pow(Math.max(0, Math.sin(t * Math.PI * 2 - .9)), 6) : 0;
  if (run && t > 19.3) out(`<circle cx="585" cy="352" r="${128 + 10 * b}" fill="${C.sunL}" opacity=".6"/>`);
  out(`<g transform="translate(585 356) scale(${f1((1 + .09 * b) * 1000) / 1000})">`); shape(COEUR, mort ? C.wallS : C.red, 4.4); out(`<path d="M-72 -50Q-62 -76 -38 -76" fill="none" stroke="${mort ? C.shade : C.redL}" stroke-width="13" stroke-linecap="round"/>`); out('</g>');
  line([[585, 452], [585, 540]], 13);
  shape(R(490, 530, 190, 154, 10), C.blush, 3.6); shape('M524 684V610Q524 566 585 566Q646 566 646 610V684Z', C.ink, 0);
  const f = run ? 1 : mort ? 0 : .22; if (f) for (const [x, h, p] of [[560, 66, 0], [586, 96, 2], [612, 70, 4]]) { const H = h * f * (1 + .14 * Math.sin(t * 20 + p)); shape(`M${x - 22} 684Q${x - 25} ${684 - H * .5} ${x} ${684 - H}Q${x + 25} ${684 - H * .5} ${x + 22} 684Z`, C.sun, 2.4); }
  // noria : la goutte monte du fleuve au foyer
  shape(R(172, 470, 74, 236, 6), C.wallD, 3.4); belt([256, 560], [486, 560], 1); trestle(330, 570, r.fl); trestle(430, 570, r.fl);
  if (!mort) for (let k = 0; k < 12; k++) { const a = 16.9 + k * .62, u = t - a; if (u < 0 || u > 1.6 || a > 26) continue; if (u < .55) goutte(209, lerp(800, 512, ss(u / .55)), .82); else goutte(lerp(209, 490, (u - .55) / 1.05), 526, .82); }
  // l'haltérophile : les muscles
  const l = run ? .5 + .5 * Math.sin(t * 4.2) : 0, hy = r.fl - lerp(118, 176, l); worker(384, r.fl, { s: 1.9, cap: C.sun, front: [lerp(120, 172, l), 10], back: [lerp(-120, -172, l), -10] }); line([[322, hy], [446, hy]], 6); for (const x of [322, 446]) shape(R(x - 9, hy - 32, 18, 64, 4), C.ink, 0);
  plaque(152, 212, 'CŒUR', null, { n: 2, size: 56 }); plaque(230, 306, 'MUSCLES', null, { size: 44 });
}
// ---------- poste 3 : la réserve ----------
function jarre(x, y, v) {
  const d = 'M-26 -98H26L22 -84Q50 -66 48 -36Q44 0 20 0H-20Q-44 0 -48 -36Q-50 -66 -22 -84Z', id = 'j' + (UID++);
  out(`<g transform="translate(${x} ${y})">`); shape(d, C.blushD, 0); out(`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><rect x="-60" y="${f1(-100 * v)}" width="120" height="110" fill="${C.sun}"/></g>`); shape(d, null, 3.4); shape(R(-30, -106, 60, 14, 5), C.blush, 3); out('</g>');
}
function reserve(t) {
  if (!inV(-500, 170, 620, 600)) return; const r = room(-470, 190, 540, 530, C.blushD), H = [['PEAU', 420, 22.9], ['VENTRE', 650, 23.6]];
  for (const [n, y, a] of H) { shape(R(-440, y, 480, 18, 3), C.blush, 3.2); for (let i = 0; i < 4; i++) jarre(-370 + i * 112, y, clamp(.18 + .74 * seg(t, a + i * .28, a + i * .28 + .5) + (t > 26 ? .02 : 0), 0, .92)); }
  for (let i = 0; i < 8; i++) { const a = 22.75 + i * .28 + (i > 3 ? -.42 : 0), k = i % 4, y = i > 3 ? 650 : 420, u = seg(t, a, a + .32); if (u > 0 && u < 1) goutte(-370 + k * 112, lerp(y - 210, y - 104, u * u), .7); }
  plaque(-446, 212, 'RÉSERVE', null, { n: 3, size: 52 });
  if (t > 23.4) legende(-440, 454, 'PEAU', C.sun, 38); if (t > 24.1) legende(-440, 672, 'VENTRE', C.sun, 38);
}
// ---------- poste 4 : le chantier naval du foie ----------
function foie(t) {
  if (!inV(-740, -500, 1240, 460)) return; const r = room(-700, -474, 1130, 390, C.blushD), T = FT(t);
  // cale
  shape('M-430 -190H-60L-60 -106H-430Z', C.wallD, 3); line([[-400, -190], [-400, -106]], 4); line([[-250, -190], [-250, -106]], 4);
  shape(R(-110, -140, 100, 40, 4), C.redD, 3.2);
  for (let k = 0; k < 40; k++) { const a = 26.6 + k * 1.0; if (T < a - .7) break; const u = T - a; if (u > 1.35) continue; const x = u < 0 ? -350 : lerp(-350, -80, ss(u / 1.0)), y = u < 1.0 ? -204 : lerp(-204, 0, ei((u - 1.0) / .35)); pirogue(x, y, .95, u > 1 ? 14 : 0, Math.min(3, Math.floor((u + .75) / .2))); }
  // grue du cholestérol
  line([[-560, -106], [-560, -350], [-330, -350]], 13); line([[-560, -290], [-500, -350]], 7); for (let k = 0; k < 40; k++) { const a = 26.05 + k * 1.0, u = seg(T, a, a + .35); if (u > 0 && u < 1) bille(-350, lerp(-330, -226, u * u), 1); } line([[-350, -350], [-350, -322]], 4);
  worker(-470, r.fl, { s: 1.75, cap: C.sun, front: [95 + 22 * Math.sin(T * 9), 15], back: [-20, 0] }); worker(60, r.fl, { s: 1.75, cap: C.red, front: [60 + 50 * Math.max(0, Math.sin(T * 7)), 20], back: [-40, 0] });
  // mur de cellules : à quoi sert le cholestérol
  const nb = Math.floor(clamp((T - 29.2) / .13, 0, 15)); for (let i = 0; i < 15; i++) { const x = 180 + (i % 3) * 74, y = -140 - Math.floor(i / 3) * 50; if (i < nb) { shape(R(x, y, 70, 46, 12), C.tealL, 3); shape(E(x + 35, y + 23, 11), C.teal, 2.4); } }
  plaque(-676, -456, 'FOIE', null, { n: 4, size: 52 });
  if (t > 28.85) legende(-300, lerp(-560, -444, Math.min(1.04, bounce(t - 28.85))), 'CHOLESTÉROL', C.sun, 44);
  if (t > 30.0) legende(168, lerp(-560, -444, Math.min(1.04, bounce(t - 30.0))), 'CELLULES', C.teal, 42);
}
function cerveau(t) {
  if (!inV(-460, -1990, 920, 720)) return; const mort = t > BOUCHE + .4; room(-430, -1960, 860, 660, C.sun); if (mort) fillOnly(R(-416, -1946, 832, 632), C.groundL, 'opacity=".45"');
  shape('M-210 -1470C-330 -1500 -330 -1660 -220 -1690C-210 -1800 -60 -1840 0 -1770C60 -1840 210 -1800 220 -1690C330 -1660 330 -1500 210 -1470C150 -1420 -150 -1420 -210 -1470Z', mort ? C.wallS : C.blushL, 5); line([[0, -1770], [0, -1450]], 5); for (const c of [-1, 1]) out(`<path d="M${c * 60} -1700q${c * 50} -20 ${c * 60} 40M${c * 210} -1610q${c * -60} -20 ${c * -80} 40M${c * 60} -1560q${c * 40} 40 ${c * 90} 10" fill="none" stroke="${C.ink}" stroke-width="${f1(5 * KS)}" stroke-linecap="round"/>`);
}
function alertes(t) {                                    // vue d'ensemble : ce qui s'éteint
  ZL = 1; const an = (x, y, r, a) => { if (t < a) return; const k = 1 + .08 * Math.sin((t - a) * 9); out(`<circle cx="${x}" cy="${y}" r="${f1(r * k)}" fill="none" stroke="${C.ink}" stroke-width="58"/><circle cx="${x}" cy="${y}" r="${f1(r * k)}" fill="none" stroke="${C.red}" stroke-width="38"/>`); };
  an(450, 455, 400, 44.45); an(0, -1630, 480, 45.2);
  if (t > 44.45) legende(660, lerp(-1100, 20, Math.min(1.04, bounce(t - 44.45))), 'INFARCTUS', C.red, 205); if (t > 45.2) legende(620, lerp(-2900, -1960, Math.min(1.04, bounce(t - 45.2))), 'AVC', C.red, 205);
}
// ---------- caméra ----------
const cam = camera([
  [5.4, -110, 1390, .98], [9.6, -130, 1395, 1.0], [11.4, -260, 1400, 1.12], [14.5, -130, 1420, 1.12], [15.2, 200, 1480, 1.0], [15.9, 480, 1000, .95], [16.7, 450, 500, 1.3], [21.1, 460, 490, 1.36], [22.2, -200, 500, 1.4], [25.4, -200, 495, 1.46], [26.5, -300, -190, 1.12], [28.6, -230, -210, 1.12], [29.9, 60, -200, 1.12], [31.9, 90, -190, 1.12],
  [33.2, 560, 0, 1.5], [34.4, 600, -285, 2.9], [43.9, 600, -285, 3.2], [44.35, 600, -285, 3.2], [45.15, 60, 381, .225], [60, 60, 381, .225]]);
function monde(t, c) {
  objectif(c); out(versEcran(c)); if (c.z < .8) { fillOnly(R(-9000, 4440, 18000, 3000), C.paperD); line([[-9000, 4440], [9000, 4440]], 3); }
  silhouette(); pipe([[-520, 690], [-520, 1100]], 96, C.blush, C.blushL); port(t); reserve(t); coeur(t); foie(t); cerveau(t);
  tube(RV, 230, 120); flot(t); barges(t); pirogues(t); depot(t); compteur(t);
  if (t > 44) alertes(t); out('</g>'); KS = 1; ZL = 1;
}
// ---------- scène 1 : le verre ----------
const NIV = 700, versee = t => ss(seg(t, .7, 2.4)), vg = 'M300 540L336 1290Q340 1330 380 1330H700Q740 1330 744 1290L780 540';
function verre(t) {
  const z = t < 4.3 ? 1 + .03 * ss(t / 4.3) : Math.exp(lerp(Math.log(1.03), Math.log(9), ei(seg(t, 4.3, 5.45)))), v = ss(seg(t, 4.3, 5.4)), fy = NIV + 45;
  out(`<g transform="translate(540 ${f1(lerp(fy, CY, v))}) scale(${z.toFixed(4)}) translate(-540 ${-fy})">`);
  fillOnly(R(-600, -600, 2300, 3200), C.ground); shape(R(-600, 1330, 2300, 60), C.blush, 4); fillOnly(R(-600, 1392, 2300, 1500), C.blushD);
  const id = 'vr' + (UID++); out(`<clipPath id="${id}"><path d="${vg}Z"/></clipPath>`); shape(vg + 'Z', C.cream, 0); out(`<g clip-path="url(#${id})">`);
  fillOnly(R(200, NIV, 700, 700), C.eau); const sang = eio(seg(t, 2.6, 3.7)); // l'eau devient sang, du fond vers le haut
  if (sang > 0) { const y = lerp(1340, NIV, sang); let d = `M200 1400V${f1(y)}`; for (let x = 200; x <= 900; x += 25) d += `L${x} ${f1(y + 9 * Math.sin(x * .03 + t * 7) * (1 - sang))}`; fillOnly(d + 'V1400Z', C.red); for (let k = 0; k < 22; k++) { const gx = 340 + hash(k) * 400, gy = NIV + 120 + ((hash(k + 30) * 520 + t * 26) % 500); if (gy > y + 26) globule(gx, gy, .95); } }
  const e = 92 * ss(seg(t, 1.2, 2.7)); if (e > 0) { let d = `M200 ${f1(NIV - e * .35)}`; for (let x = 200; x <= 900; x += 20) d += `L${x} ${f1(NIV - e * .35 + 3 * Math.sin(x * .025 + t * 4))}`; shape(d + `V${f1(NIV + e * .65)}H200Z`, C.sun, 3.4); fillOnly(R(330, NIV - e * .35 + 12, 150, 9, 4), C.sunL); }
  for (let k = 0; k < 13; k++) { const a = .95 + k * .13, u = (t - a) / 1.25; if (u < 0 || u > 1) continue; const p = 150 + hash(k) * 280, y = u < .4 ? lerp(NIV, NIV + p, eo(u / .4)) : lerp(NIV + p, NIV + 40, ei((u - .4) / .6) * .4 + (u - .4) / .6 * .6); const x = 540 + (hash(k + 5) - .5) * 300 * ss(u * 1.4); shape(E(x, y, 15 + 13 * hash(k + 3)), C.sun, 3); }
  out('</g>'); shape(vg, null, 7); line([[288, 540], [312, 540]], 7); line([[768, 540], [792, 540]], 7); out(`<path d="M352 620L374 1180" stroke="${C.cream}" stroke-width="12" stroke-linecap="round" opacity=".75"/>`);
  // la bouteille verse
  const q = t < 2.2 ? eo(seg(t, .1, .7)) : 1 - ei(seg(t, 2.4, 3)); if (q > 0) { const j0 = seg(t, .7, .95), j1 = seg(t, 2.25, 2.45); if (j0 > 0 && j1 < 1) gline([[540, lerp(330, NIV, j1)], [540, lerp(330, NIV, j0)]], 30, C.ink), gline([[540, lerp(330, NIV, j1)], [540, lerp(330, NIV, j0)]], 23, C.sun);
    out(`<g transform="translate(${f1(lerp(1250, 545, q))} 318) rotate(${f1(lerp(-20, -112, q))})">`); shape('M-24 0H24V80Q92 104 92 170V420Q92 440 72 440H-72Q-92 440 -92 420V170Q-92 104 -24 80Z', C.red, 4.4); shape(R(-30, -8, 60, 30, 5), C.cream, 3.6); shape(R(-92, 200, 184, 130), C.cream, 3.6); out('</g>'); }
  if (t > 1.0) legende(796, NIV - 60, 'HUILE', C.sun, 44); if (t > .25) { const s = t > 2.95; const k = s ? 1 + .12 * pulse(t, 2.95, .35) : 1; out(`<g transform="translate(796 960) scale(${f1(k * 100) / 100})">`); legende(0, 0, s ? 'SANG' : 'EAU', s ? C.red : C.eau, 44); out('</g>'); }
  out('</g>');
}
function rideau(t) {                                     // l'huile couvre l'image puis se retire vers le bas
  const y = lerp(-140, 2050, eio(seg(t, 5.42, 6.15))); let d = 'M-20 2000'; for (let x = -20; x <= 1100; x += 28) d += `L${x} ${f1(y + 34 * Math.sin(x * .0105 + t * 9) + 12 * Math.sin(x * .03 - t * 6))}`; out(`<path d="${d}V2000Z" fill="${C.sun}" stroke="${C.ink}" stroke-width="6"/>`);
}
// ---------- scène finale : l'hôpital ----------
const PX = [150, 410, 670, 930], hc = camera([[47, 540, 868, 1.05], [53.7, 540, 880, 1.08], [55.0, 540, 816, 1.0], [60, 540, 816, 1.012]]);
function hublot(t) { return (cx, cy, i) => {
  const o = eo(seg(t, 49.55 + i * .3, 49.8 + i * .3)), plein = i === 2; shape(E(cx, cy, 82), plein && o > .9 ? C.red : C.wallD, 3.8); shape(E(cx, cy, 68), C.redD, 3);
  const id = 'hu' + (UID++); out(`<clipPath id="${id}"><circle cx="${cx}" cy="${f1(cy)}" r="67"/></clipPath><g clip-path="url(#${id})">`);
  if (plein) for (let k = 0; k < 13; k++) pirogue(cx - 46 + (k * 37 % 92), cy - 58 + Math.floor(k / 2) * 21 + 2 * Math.sin(t * 5 + k), .5, (k * 23 % 30) - 15); else { globule(cx - 24, cy + 28 - (t * 22 + i * 20) % 60, .8); pirogue(cx + lerp(-90, 90, (t * .32 + i * .4) % 1), cy - 6, .52); }
  if (o < 1) { out(`<g transform="translate(${f1(o * 150)} 0)">`); shape(E(cx, cy, 70), C.cream, 3); out('</g>'); } out('</g>'); shape(E(cx, cy, 68), null, 3); }; }
function hopital(t) {
  const c = hc(t); out(versEcran(c)); KS = 1; ZL = 1;
  fillOnly(R(-600, -600, 2300, 3400), C.ground); for (let k = 0; k < 24; k++) out(`<circle cx="${(k * 173) % 1300 - 100}" cy="${(k * 97) % 190 + 6}" r="${2 + k % 3}" fill="${C.sunL}" opacity=".7"/>`);
  shape(R(30, 226, 1020, 1700), C.wallD, 4.5); shape(R(0, 196, 1080, 42, 4), C.blushD, 4);
  enseigne(84, 268, 'FAITES DOSER VOTRE CHOLESTÉROL', 'Dès 19 ans, puis au moins tous les 5 ans.');
  // le laboratoire : quatre tubes
  shadow(R(70, 776, 940, 196, 6), 10, 8, C.wallS); shape(R(70, 776, 940, 196, 6), C.blushD, 4); shape(R(84, 790, 912, 168), t > 54.3 ? C.sunL : C.wall, 3); shape(R(84, 918, 912, 16), C.blush, 3);
  PX.forEach((x, i) => { const f = ss(seg(t, 54.75 + i * .2, 55.1 + i * .2)), X = x - 40; const d = `M${X - 22} 800V912Q${X - 22} 934 ${X} 934Q${X + 22} 934 ${X + 22} 912V800`; shape(d, C.cream, 0); const y = lerp(934, 836, f), id = 'tb' + (UID++); out(`<clipPath id="${id}"><path d="${d}Z"/></clipPath><g clip-path="url(#${id})"><rect x="${X - 30}" y="${f1(y)}" width="60" height="120" fill="${C.red}"/></g>`); shape(d, null, 3.6); shape(R(X - 27, 790, 54, 14, 4), C.teal, 3); const k = backE(seg(t, 56.0 + i * .25, 56.25 + i * .25), 2.4); if (k > 0.01) coche(x + 22, 866, .34 * k); });
  // les quatre voisins, derrière un muret
  PX.forEach((x, i) => { out(`<g transform="translate(${x} 1370) scale(.86)">`); personne(i, 0, 0, t, hublot(t)); out('</g>'); });
  shape(R(-600, 1366, 2300, 700), C.blush, 4.2); for (let y = 1420; y < 2000; y += 74) for (let x = -560 + (y / 74 % 2 | 0) * 90; x < 1700; x += 180) out(`<path d="M${x} ${y}h150" stroke="${C.blushD}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`); shape(R(-600, 1356, 2300, 26, 4), C.blushD, 4);
  // l'affiche de l'étude couvre l'enseigne, puis s'enroule vers le haut et découvre le nom de l'hôpital
  const o = eio(seg(t, 53.72, 54.35)), ha = 470 * (1 - o); if (ha > 1) { const id = 'af' + (UID++); out(`<clipPath id="${id}"><rect x="60" y="250" width="960" height="${f1(18 + ha)}"/></clipPath><g clip-path="url(#${id})">`);
    shape(R(84, 268, 912, 470, 4), C.cream, 4.6); fillOnly(R(100, 284, 26, 438), C.red); if (t > 48.45) txt(150, 548, '1 ADULTE SUR 4', ajuste('1 ADULTE SUR 4', 800, 170, 1), { w: 900, ls: 1 });
    if (t > 50.55) txt(150, 640, 'TROP DE CHOLESTÉROL', ajuste('TROP DE CHOLESTÉROL', 800, 130, 1), { w: 900, ls: 1 }); txt(150, 702, 'Ngaoundéré, 932 adultes, étude de 2015', 38, { fam: FONT.sans, w: 600 }); out('</g>');
    shape(R(70, 256 + ha, 940, 26, 12), C.blushD, 4); }
  const q = bounce(t - 52.35); if (t > 52.3 && t < 54.0) { const y = lerp(700, 980, Math.min(q, 1.05)); shadow(R(PX[2] + 40, y, 104, 108, 6), 7, 6, C.wallS); shape(R(PX[2] + 40, y, 104, 108, 6), C.sun, 3.8); txt(PX[2] + 92, y + 90, '?', 100, { w: 900, anchor: 'middle' }); }
  out('</g>');
}
// ---------- montage ----------
const F0 = 46.95, F1 = 47.6;
filmer({ dur: 60, scene(t) {
  if (t < 5.42) return verre(t);
  if (t < F1) { const c = cam(t), a = cam(t - 1 / 48), b = cam(t + 1 / 48), u = eio(seg(t, F0, F1)), du = (eio(seg(t + 1 / 48, F0, F1)) - eio(seg(t - 1 / 48, F0, F1))) * 1240;
    flou(Math.abs(b.x - a.x) * c.z + du, Math.abs(b.y - a.y) * c.z, () => { out(`<g transform="translate(${f1(-1240 * u)} 0)">`); monde(t, c); out('</g>'); if (u > 0) { out(`<g transform="translate(${f1(1240 * (1 - u))} 0)">`); hopital(t); out('</g>'); } });
    if (t < 6.15) rideau(t); return; }
  hopital(t);
} });
