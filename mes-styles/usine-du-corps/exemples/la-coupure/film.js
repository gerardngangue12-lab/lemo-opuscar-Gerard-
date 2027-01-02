// LA COUPURE — l'AVC : le cerveau est un quartier de nuit, et quand le courant saute ici, il ne revient pas.
// Tout se cale sur timeline.json : V(id) = début de réplique, mot(id, motif) = début d'un mot.
const V = i => TL.voice.find(v => v.id === i).t, FIN = i => { const v = TL.voice.find(v => v.id === i); return v.t + v.dur; };
const NOIR = '#2A2D3E', NUIT = '#0E1B42', PEAU = '#8A5436', GRIS = '#C9C6BE', CHEM = '#E6DCC8'; let K, camV, camT, camP;
const trait = (d, w, col, x = '') => out(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`);
const gr = (tf, f, x = '') => { out(`<g transform="${tf}" ${x}>`); f(); out('</g>'); };
const clip = (d, f) => { const id = 'cl' + (UID++); out(`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`); f(); out('</g>'); };
const pose = (t, a, d = .16) => { const u = t - a; return u < 0 ? null : u < d ? -700 * (1 - ei(u / d)) : -16 * Math.exp(-(u - d) * 9) * Math.abs(Math.sin((u - d) * 16)); };
const surgit = (t, a, x, y, f, s = 1.8) => { if (t <= a) return; const k = backE(seg(t, a, a + .22), s); gr(`translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100})`, f); };
const etoiles = (n, h, col = C.sunL) => { for (let k = 0; k < n; k++) out(`<circle cx="${(k * 173) % 1300 - 100}" cy="${(k * 97) % h + 6}" r="${2 + k % 3}" fill="${col}" opacity=".7"/>`); };
function panneau(x, y, w, h, col, lignes, o = {}) {       // lignes : [texte, corps max, police, graisse]
  if (!o.libre) for (const q of [x + w * .14, x + w * .86]) line([[q, y - 1400], [q, y]], 5, o.chaine || C.cream, 'stroke-dasharray="11 6"');
  const enc = o.fond ? C.cream : C.ink; shadow(R(x, y, w, h, 7), 11, 9, o.sh || C.groundD); shape(R(x, y, w, h, 7), o.fond || C.cream, 4.6); if (col) fillOnly(R(x + 16, y + 16, 22, h - 32), col); const dx = col ? 22 : 0; let yy = y;
  const T = lignes.map(([s, m, f, g]) => [s, f ? m : ajuste(s, w - 70 - dx * 2, m, 2), f, g]), S0 = T.reduce((a, l) => a + l[1] * (l[2] ? 1.3 : 1.02), 0); yy += (h - S0) / 2;
  for (const [s, m, f, g] of T) { yy += m * (f ? 1.3 : 1.02); txt(x + w / 2 + dx, yy - m * (f ? .32 : .14), s, m, f ? { fam: FONT.sans, w: g || 700, anchor: 'middle', fill: enc } : { w: 900, anchor: 'middle', ls: 2, fill: enc }); }
}
// ---------- le quartier : une colline de maisons, qui est un cerveau ----------
const COL = 'M-400 50C-486 -30 -478 -210 -386 -262C-380 -380 -246 -446 -132 -416C-60 -474 60 -474 132 -416C246 -446 380 -380 386 -262C478 -210 486 -30 400 50C280 104 120 70 0 92C-120 70 -280 104 -400 50Z';
const MAIS = []; [[-322, [-270, -110, -28, 54, 136, 250].map(x => x)], [-217, [-352, -268, -108, -24, 60, 110, 272, 356]], [-112, [-396, -312, -118, -34, 50, 118, 276, 360, 420]], [-7, [-400, -316, -116, -32, 52, 120, 268, 352, 424]]].forEach(([y, X], r) => X.forEach((x, i) => { if (!(r > 0 && x === 60) && !(r > 1 && x === 50) && !(r > 2 && x === 52)) MAIS.push([x, y, r * 11 + i]); }));
const DROITE = MAIS.filter(m => m[0] > 40);              // quartier desservi par l'artère de droite (hémisphère gauche de la personne)
const loin = m => Math.hypot(m[0] - 190, (m[1] - 40) * .8);
DROITE.slice().sort((a, b) => loin(a) - loin(b)).forEach((m, i) => m.rang = i);
function maison(x, y, n, e, t) {                          // e : 0 allumée, 1 éteinte
  const w = 62 + 8 * hash(n * 1.7), h = 42 + 8 * hash(n * 3.1), mur = [C.wallS, C.blushL, C.cream, C.blush][n % 4], toit = [C.blushD, '#9AA0B4', C.blushD, '#9AA0B4'][(n * 7 + 1) % 4], on = e < .5;
  if (on) fillOnly(E(x, y - 26, 58, 46), C.sunL, `opacity="${f1((.2 + .05 * Math.sin(t * 3 + n)) * 100) / 100}"`);
  shape(R(x - w / 2, y - h, w, h, 2), mur, 2.6); shape(`M${f1(x - w / 2 - 8)} ${f1(y - h)}L${f1(x - w / 2 + 6)} ${f1(y - h - 20)}H${f1(x + w / 2 - 6)}L${f1(x + w / 2 + 8)} ${f1(y - h)}Z`, toit, 2.6);
  if (!on) fillOnly(R(x - w / 2 - 1, y - h - 20, w + 2, h + 20), NUIT, 'opacity=".62"');
  const f = on ? C.sun : NOIR; if (n % 3) { shape(R(x - 21, y - h + 11, 15, 16, 1), f, 2.2); shape(R(x + 6, y - h + 11, 15, 16, 1), f, 2.2); } else { shape(R(x - 20, y - h + 10, 18, 17, 1), f, 2.2); shape(R(x + 6, y - 29, 14, 29, 1), on ? C.sunL : NOIR, 2.2); }
}
const ARB = s => [[[s * 190, 90], [s * 190, -268]], [[s * 190, -59], [s * 400, -59]], [[s * 190, -59], [s * 70, -59]], [[s * 190, -164], [s * 392, -164]], [[s * 190, -164], [s * 62, -164]], [[s * 190, -268], [s * 300, -268]], [[s * 190, -268], [s * 80, -268]]];
function arteres(t, bouche) {                             // bouche : instant où le caillot se coince
  for (const s of [-1, 1]) { const B = ARB(s); for (const [w, c] of [[27, C.ink], [21, C.red], [14, C.redD]]) for (const b of B) line(b, w / KS, c, w === 14 ? 'opacity=".6"' : '');
    const mort = s > 0 && t > bouche; if (mort) for (const b of B.slice(1).concat([[[190, -18], [190, -268]]])) line(b, 13 / KS, '#8B93A8');
    for (let i = 0; i < 26; i++) { const b = B[i % 7], u = ((t * .55 + hash(i * 3.3)) % 1), k = i % 7 ? u : u; if (mort) { if (i < 5) globule(190 + 5 * Math.sin(i * 2), 84 - i * 15 + 1.5 * Math.sin(t * 6 + i), .2); continue; } globule(lerp(b[0][0], b[1][0], k), lerp(b[0][1], b[1][1], k), .2); }
    if (mort) { const k = backE(seg(t, bouche, bouche + .2), 2.4); shape(E(190, 0, 17 * k, 22 * k), C.redD, 3); for (const [a, b] of [[-5, -8], [6, -2], [-4, 7], [5, 11]]) fillOnly(E(190 + a * k, b * k, 4 * k), C.red); } }
}
function quartier(t, o = {}) {
  shape(COL, '#6E4630', 6); clip(COL, () => { for (const y of [-322, -217, -112, -7]) fillOnly(R(-500, y - 4, 1000, 14), C.blushD); trait('M0 -470V100', 9, C.blushK, 'stroke-dasharray="14 12"'); }); arteres(t, o.bouche ?? 1e9);
  for (const m of MAIS) maison(m[0], m[1], m[2], o.noir ? o.noir(m, t) : 0, t);
}
// ---------- la personne : la tête contient le quartier ----------
const CRANE = 'M-500 150C-590 -60 -560 -400 -380 -590C-240 -730 240 -730 380 -590C560 -400 590 -60 500 150C300 210 -300 210 -500 150Z';
function main(x, y, a, k) { gr(`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${k})`, () => { for (const [q, l] of [[-34, 150], [-11, 172], [13, 168], [36, 142]]) { line([[q, -60], [q * 1.5, -l]], 44 / KS); line([[q, -60], [q * 1.5, -l]], 32 / KS, PEAU); } line([[-50, -20], [-104, -72]], 46 / KS); line([[-50, -20], [-104, -72]], 34 / KS, PEAU); shape(R(-60, -92, 120, 130, 46), PEAU, 5); fillOnly(R(-44, -96, 88, 60, 20), PEAU); }); }
function bras(s, ep, co, ha, a) { const P = [ep, co, ha].map(p => [s * p[0], p[1]]); line(P, 232 / KS); line(P, 214 / KS, PEAU); const m = [lerp(P[0][0], P[1][0], .98), lerp(P[0][1], P[1][1], .98)]; line([P[0], m], 288 / KS); line([P[0], m], 268 / KS, CHEM); main(P[2][0], P[2][1], a, 1.15); }
function bulle(t, a, mele) {                              // « BONJOUR » se défait en l'air
  const k = backE(seg(t, a, a + .25), 1.6); if (t <= a) return;
  gr(`translate(640 560) scale(${f1(k * 100) / 100}) translate(-640 -560)`, () => { const d = 'M700 -210H1500Q1580 -210 1580 -130V300Q1580 380 1500 380H960L640 560L780 380H700Q620 380 620 300V-130Q620 -210 700 -210Z'; shadow(d, 24, 20, C.groundD); shape(d, C.cream, 6);
    const u = ss(seg(t, mele, mele + .5)); 'BONJOUR'.split('').forEach((c, i) => { const x0 = 738 + i * 122, j = [4, 2, 6, 0, 5, 1, 3][i], x1 = 738 + j * 122, y = 150 + u * (110 * (hash(i * 5 + 1) - .5) + 16 * Math.sin(t * 5 + i * 2)) - 130 * Math.sin(Math.PI * u) * (i % 2 ? 1 : -.6), r = u * (70 * (hash(i * 3) - .5) + (i === 1 ? 160 : 0)); gr(`translate(${f1(lerp(x0, x1, u))} ${f1(y)}) rotate(${f1(r)})`, () => txt(0, 66, c, 190, { w: 900, anchor: 'middle', fill: u > .3 && i % 2 ? C.red : C.ink })); }); });
}
function homme(t, o = {}) {
  const ch = o.chute || 0, br = Math.sin(t * 2) * 5;
  if (inV(-1700, 900, 3400, 3000)) { gr(`translate(0 ${f1(br)})`, () => {
    if (!o.devant) for (const s of [-1, 1]) { const q = o.bras ? o.bras(s) : 0; const m = s < 0 && o.mou; bras(s, [800, 1660], [lerp(m ? 1120 : 1010, 1160, q), lerp(m ? 2080 : 2240, 1500, q)], [lerp(m ? 1330 : 930, 1290, q), lerp(m ? 2420 : 2800, 860, q)], s * lerp(m ? 142 : 176, 8, q)); }
    shape(R(-250, 860, 500, 560, 40), '#6B3F28', 6); shape('M-270 1230Q-560 1310 -800 1400Q-960 1480 -960 1700V5600H960V1700Q960 1480 800 1400Q560 1310 270 1230Q150 1420 0 1440Q-150 1420 -270 1230Z', CHEM, 7);
    trait('M0 1440V5600', 7, C.blushD); for (let i = 0; i < 6; i++) shape(E(34, 1640 + i * 330, 17), C.blushD, 4); trait('M-270 1230Q-190 1480 -60 1560L0 1440L60 1560Q190 1480 270 1230', 7, C.ink); }); }
  for (const s of [-1, 1]) { shape(E(s * 655, 330, 74, 118), PEAU, 7); trait(`M${s * 640} 280Q${s * 690} 330 ${s * 640} 380`, 8, C.blushK); }
  shape('M0 -850C440 -850 690 -560 660 -120C650 20 640 240 636 380C620 640 470 820 300 920C180 990 90 1004 0 1004C-90 1004 -180 990 -300 920C-470 820 -620 640 -636 380C-640 240 -650 20 -660 -120C-690 -560 -440 -850 0 -850Z', PEAU, 8);
  shape(`M-640 330C-610 660 -470 840 -300 930C-180 996 -90 1012 0 1012C90 1012 180 996 300 930C470 840 610 660 640 330C560 420 540 560 430 620C300 590 120 560 0 600C-120 560 -300 590 -430 620C-540 560 -560 420 -640 330Z`, GRIS, 6);
  shape(`M-230 ${690 + ch * 34}Q0 ${648} 230 ${690}Q210 ${806} 0 ${818}Q-210 ${812 + ch * 30} -230 ${690 + ch * 34}Z`, PEAU, 0);
  trait(CRANE, 42, C.ink); trait(CRANE, 30, C.cream); fillOnly(CRANE, NUIT); clip(CRANE, () => { for (let i = 0; i < 26; i++) out(`<circle cx="${f1(1000 * hash(i * 2.3) - 500)}" cy="${f1(700 * hash(i * 5.9) - 700)}" r="${f1(2.5 + 3 * hash(i))}" fill="${C.sunL}" opacity=".7"/>`); if (o.lune) { shape(E(-238, -488, 30), C.cream, 3); fillOnly(E(-225, -495, 26), NUIT); } });
  quartier(t, o);
  const cl = Math.sin(t * 1.6) > .985; for (const s of [-1, 1]) { shape(E(s * 250, 350, 86, cl ? 6 : 60), C.cream, 6); if (!cl) { shape(E(s * 250 + 22 * (o.regard || 0), 354, 35), C.ink, 0); fillOnly(E(s * 250 + 22 * (o.regard || 0) + 10, 342, 9), C.cream); } trait(`M${s * 150} ${254}Q${s * 250} ${216} ${s * 352} ${262}`, 24, GRIS); }
  trait('M-10 400Q-74 520 -40 556Q0 578 44 556', 12, C.blushK);
  trait(`M-168 ${f1(712 + ch * 74)}Q${f1(-10 + 40 * ch)} ${f1(796 - 92 * ch)} 168 ${f1(712 + ch * 2)}`, 24, C.ink); if (ch > .5) trait('M-214 640Q-246 712 -226 770', 11, C.blushK);
}
function fond(c) { fillOnly(R(-6000, -6000, 12000, 14000), C.ground); for (let i = 0; i < 60; i++) { const x = -1800 + 3600 * hash(i * 2.3), y = -1800 + 4200 * hash(i * 5.9); if (inV(x, y, 40, 40)) out(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1((4 + 4 * hash(i)) / c.z)}" fill="${C.groundL}" opacity=".6"/>`); } }
// ---------- petits personnages ----------
function visage(t, i, chute = 0, grave = false) { const y = -262 + Math.sin(t * 2 + i * 1.7) * 2.2, cl = Math.sin(t * 1.7 + i) > .985; for (const s of [-1, 1]) { shape(E(s * 22, y, 11, cl ? 1.5 : 9), C.cream, 2.4); if (!cl) shape(E(s * 22, y, 4.8), C.ink, 0); } trait(`M-16 ${f1(y + 27 + chute * 13 + grave * 7)}Q${f1(-2 * chute)} ${f1(y + 42 - 14 * chute - grave * 17)} 16 ${f1(y + 27 + grave * 7)}`, 4.4, C.ink); }
function fille(x, y, k, t) { gr(`translate(${f1(x)} ${f1(y)}) scale(${k})`, () => { for (const s of [-1, 1]) for (let j = 0; j < 4; j++) shape(E(s * (62 + j * 2), -246 + j * 24, 13, 14), C.ink, 2); personne(3, 0, 0, t, () => {}); visage(t, 3); for (const s of [-1, 1]) shape(E(s * 58, -240, 6), C.sun, 2.4); }); }
function papa(x, y, k, t, chute = 0, pen = 0) { gr(`translate(${f1(x)} ${f1(y)}) rotate(${pen}) scale(${k})`, () => { const b = Math.sin(t * 2 + 1) * 2.2; shape(`M-142 0V${-120 + b}Q-140 ${-186 + b} -62 ${-190 + b}H62Q140 ${-186 + b} 142 ${-120 + b}V0Z`, CHEM, 3.6); line([[0, -180 + b], [0, 0]], 3, C.blushD); shape(R(-30, -226 + b, 60, 48, 10), PEAU, 3.2); shape(E(0, -268 + b, 56, 64), PEAU, 3.6); shape(`M-56 ${-262 + b}Q-52 ${-200 + b} 0 ${-198 + b}Q52 ${-200 + b} 56 ${-262 + b}Q40 ${-236 + b} 0 ${-238 + b}Q-40 ${-236 + b} -56 ${-262 + b}Z`, GRIS, 3); shape(`M-58 ${-284 + b}Q-56 ${-340 + b} 0 ${-340 + b}Q56 ${-340 + b} 58 ${-284 + b}Q0 ${-316 + b} -58 ${-284 + b}Z`, GRIS, 3); const y0 = -274 + b; for (const s of [-1, 1]) { shape(E(s * 22, y0, 10, 8), C.cream, 2.4); shape(E(s * 22, y0, 4.6), C.ink, 0); } trait(`M-17 ${f1(-224 + b + chute * 9)}Q0 ${f1(-214 + b - 14 * chute)} 17 ${f1(-224 + b)}`, 4.4, C.ink); }); }
// ---------- 1. la coupure, puis la tête ----------
const fam = (t, allume) => {                              // la terrasse, devant la colline
  shape(R(-200, 1216, 1500, 1500), C.blushD, 5); for (let y = 0; y < 9; y++) for (let i = -1; i < 8; i++) out(`<path d="M${i * 170 + (y % 2) * 85} ${1290 + y * 72}h120" stroke="${C.blushK}" stroke-width="5" stroke-linecap="round" opacity=".45"/>`);
  papa(330, 1222, 1.02, t, 0); fille(770, 1222, .98, t); shape(R(-200, 1206, 1500, 30, 4), C.blush, 5);
  if (!allume) { fillOnly(R(-200, 860, 1500, 1900), NUIT, 'opacity=".5"'); const f = .5 + .5 * Math.sin(t * 17) * Math.sin(t * 7.3); surgit(t, K.bougie, 548, 1206, () => { for (const [r, o] of [[260, .13], [170, .2], [90, .3]]) fillOnly(E(0, -92, r + 10 * f), C.sunL, `opacity="${o}"`); shape(R(-15, -70, 30, 70, 3), C.cream, 4); shape(`M0 -${f1(128 + 8 * f)}Q20 -94 0 -74Q-20 -94 0 -${f1(128 + 8 * f)}Z`, C.sun, 3.4); }); } };
const noirA = (m, t) => t < K.recul ? (t > K.coupe + .012 * (m[2] % 9) && t < K.revient + .03 * (m[2] % 11) ? 1 : 0) : m.rang === undefined ? 0 : t > K.meurt(m.rang) ? 1 : t > K.bloc && Math.sin(t * 40 + m[2]) > .55 ? 1 : 0;
const loupe = (x, y, t, a, s, f) => surgit(t, a, x, y, () => { shadow(E(0, 0, 186), 11, 10, C.groundD); shape(E(0, 0, 186), NUIT, 6); clip(E(0, 0, 183), f); trait(E(0, 0, 178), 10, C.cream); trait(E(0, 0, 186), 5, C.ink); const w = tw(s, 62, 900, 'BSD') + 50; shape(R(-w / 2, 128, w, 86, 5), C.cream, 4.4); txt(0, 194, s, 62, { w: 900, anchor: 'middle', ls: 1.2 }); }, 1.5);
function ville(t) {
  const c = camV(t); objectif(c); out(versEcran(c)); fond(c); homme(t, { noir: noirA, bouche: K.bloc, lune: true, devant: true }); out('</g>'); KS = 1; ZL = 1; VB = [0, 0, 1080, 1920];
  const g = eio(seg(t, K.recul, K.recul + .8)); if (g < 1) gr(`translate(0 ${f1(g * 1100)})`, () => fam(t, t < K.coupe || t > K.revient));
  if (g < 1) gr(`translate(0 ${f1(-g * 700)})`, () => panneau(190, 226, 700, 142, C.sun, [['LA COUPURE', 128]]));
  if (t > K.jamais && t < K.bloc + .3) { const q = pose(t, K.jamais), w = ei(seg(t, K.bloc, K.bloc + .25)); gr(`translate(0 ${f1(q - 500 * w)})`, () => panneau(140, 226, 800, 140, null, [["N'ATTENDEZ JAMAIS", 118]], { fond: C.red })); }
  const s = ei(seg(t, K.mill - .3, K.mill - .05)); if (t > K.bouchee && s < 1) gr(`translate(0 ${f1(s * 900)})`, () => {
    loupe(296, 1130, t, K.bouchee, 'BOUCHÉE', () => { for (const [w, q] of [[136, C.ink], [124, C.red], [94, C.redD]]) line([[-200, 0], [200, 0]], w, q); fillOnly(R(40, -47, 180, 94), '#8B93A8'); for (let i = 0; i < 9; i++) globule(-170 + (i % 3) * 52, -28 + Math.floor(i / 3) * 28 + 2 * Math.sin(t * 7 + i), .9); shape('M-8 -52Q50 -60 62 -20Q74 10 56 50Q20 62 -6 50Q-26 0 -8 -52Z', C.redD, 4.4); for (const [a, b] of [[14, -28], [34, 4], [10, 26]]) shape(E(a, b, 13, 11), C.red, 2.6); });
    loupe(784, 1130, t, K.eclatee, 'ÉCLATÉE', () => { for (const [w, q] of [[136, C.ink], [124, C.red], [94, C.redD]]) line([[-200, 20], [200, 20]], w, q); shape('M-44 -46L-70 -110L-20 -84L0 -150L22 -86L74 -112L46 -44Z', C.redD, 4.4); fillOnly(R(-42, -52, 86, 40), C.redD); for (let i = 0; i < 10; i++) { const u = (t * .9 + i / 10) % 1, a = -Math.PI / 2 + (hash(i * 3) - .5) * 1.7; globule(Math.cos(a) * 170 * u, -30 + Math.sin(a) * 140 * u, .8); } for (let i = 0; i < 6; i++) globule(-180 + ((t * 120 + i * 62) % 370), 22 + 20 * Math.sin(i * 2), .9); }); });
  if (t > K.avc && t < K.mill + .05) surgit(t, K.avc, 540, 296, () => { const u = 1 - ei(seg(t, K.mill - .2, K.mill)); gr(`scale(${f1(u * 100) / 100})`, () => panneau(-250, -70, 500, 150, null, [["L'AVC", 136]], { fond: C.red, libre: true })); });
  if (t > K.mill) { const q = (1 - Math.min(1.03, bounce(t - K.mill))) * 900; gr(`translate(0 ${f1(q)})`, () => panneau(84, 1040, 912, 280, C.red, [['PRÈS DE 2 MILLIONS', 130], ['de cellules nerveuses, chaque minute', 44, 1, 800], ['en moyenne, grosse artère bouchée · étude de 2006', 36, 1, 600]], { libre: true })); }
}
// ---------- 2. trois gestes ----------
function gestes(t) {
  const c = camT(t); objectif(c); out(versEcran(c)); fond(c); const ch = ss(seg(t, K.penche, K.penche + .45));
  const leve = s => { const m = eio(seg(t, K.leve, K.leve + .5)), d = eio(seg(t, K.baisse, K.baisse + .5)); if (s > 0) return m * (1 - d); const f = ei(seg(t, K.tombe, K.tombe + .55)); return m * (1 - f) * (1 - .0 * d); };
  homme(t, { noir: m => m.rang === undefined ? 0 : 1, bouche: -9, chute: ch, bras: leve, mou: t > K.leve + .45, regard: t > K.parle && t < K.seul ? .6 : 0 }); bulle(t, K.parle, K.mele);
  const anneau = (a, x, y, rx, ry) => { if (t < a) return; const p = 1 + .03 * Math.sin(t * 9), k = backE(seg(t, a, a + .25), 1.6) * p; trait(E(x, y, rx * k, ry * k), 46, C.ink); trait(E(x, y, rx * k, ry * k), 30, C.red); };
  anneau(t > K.seul ? K.seul : K.penche + .35, -60, 745, 300, 165); if (t > K.parle + .1 && t < K.seul) out(''); if (t > K.seul) { anneau(K.seul + .22, -1340, 2420, 250, 290); anneau(K.seul + .44, 1100, 90, 580, 400); } else anneau(K.tombe + .5, -1340, 2420, 250, 290); out('</g>'); KS = 1; ZL = 1;
  const P = (a, b, s, n) => { if (t < a || t > b) return; const q = pose(t, a), w = ei(seg(t, b - .18, b)); gr(`translate(0 ${f1(q - 500 * w)})`, () => plaque(84, 232, s, null, { n, size: 88, sh: C.groundD })); };
  P(K.souris, K.leve - .1, 'SOURIEZ', 1); P(K.leve, K.parle - .25, 'LEVEZ LES DEUX BRAS', 2); P(K.parle - .15, K.seul - .12, 'PARLEZ', 3);
  if (t > K.seul) gr(`translate(0 ${f1(pose(t, K.seul))})`, () => panneau(110, 226, 860, 140, C.red, [['UN SEUL SIGNE SUFFIT', 118]])); if (t > K.urg) surgit(t, K.urg, 540, 1290, () => panneau(-300, -75, 600, 150, null, [['URGENCE', 132]], { fond: C.red, libre: true }));
}
// ---------- 3. l'heure ----------
function heure(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.ground); etoiles(20, 1900, C.groundL); const on = t > K.note;
  gr(`translate(540 ${f1(860 + 14 * Math.sin(t * 2))}) rotate(${f1(-4 + Math.sin(t * 1.7))})`, () => { line([[120, 700], [70, 420]], 210); line([[120, 700], [70, 420]], 198, '#95603E'); shape(R(-60, 300, 300, 260, 90), '#95603E', 5); shadow(R(-235, -410, 470, 830, 56), 16, 14, C.groundD); shape(R(-235, -410, 470, 830, 56), NOIR, 6); shape(R(-205, -350, 410, 700, 16), C.cream, 4); fillOnly(E(0, -380, 9), C.groundL);
    shape(E(0, -140, 158), C.wall, 6); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line([[Math.cos(a) * 128, -140 + Math.sin(a) * 128], [Math.cos(a) * 142, -140 + Math.sin(a) * 142]], i % 3 ? 4 : 8); } const H = a => a * Math.PI / 180 - Math.PI / 2, ai = (a, l, w, col) => line([[0, -140], [Math.cos(H(a)) * l, -140 + Math.sin(H(a)) * l]], w, col); ai(293.5, 78, 13); ai(282, 112, 9); ai(Math.floor(t * 2) * 6, 120, 4, C.red); shape(E(0, -140, 10), C.red, 3);
    txt(0, 150, '21 h 47', 118, { w: 900, anchor: 'middle', ls: 2 }); fillOnly(R(-170, 196, 340, 104, 16), on ? C.teal : C.wallS); shape(R(-170, 196, 340, 104, 16), null, 4.4); if (on) coche(0, 248, .42 * backE(seg(t, K.note, K.note + .2), 2)); else { fillOnly(R(-96, 240, 192, 14, 7), C.cream); }
    for (const [y, l] of [[330, 150], [392, 158], [454, 146]]) { const p = y === 330 && t > K.note - .15 && t < K.note + .1 ? 20 : 0; line([[250, y], [250 - l + p, y - 8]], 62); line([[250, y], [250 - l + p, y - 8]], 52, '#95603E'); } });
}
// ---------- 4. le taxi ne s'arrête pas ----------
function taxi(x, y, k, t) {
  gr(`translate(${f1(x)} ${f1(y + 3 * Math.sin(t * 15))}) scale(${k})`, () => { fillOnly('M372 -96L1000 -210V60L372 -60Z', C.sunL, 'opacity=".28"');
    shape('M-392 -40V-130Q-388 -168 -340 -174L-236 -184L-150 -300Q-136 -318 -110 -318H120Q146 -318 160 -300L236 -184L350 -166Q388 -158 390 -116V-40Z', C.sun, 6);
    clip('M-206 -184L-132 -288Q-126 -296 -114 -296H-6V-184ZM14 -296H114Q128 -296 136 -286L204 -184H14Z', () => { fillOnly(R(-240, -310, 500, 140), C.groundD); papa(-118, -122, .46, t, 1, -9); fille(-42, -122, .46, t); gr('translate(92 -122) scale(.46)', () => { personne(0, 0, 0, t, () => {}); visage(t, 0); }); });
    trait('M-206 -184L-132 -288Q-126 -296 -114 -296H-6V-184ZM14 -296H114Q128 -296 136 -286L204 -184H14Z', 6, C.ink); line([[4, -184], [4, -52]], 4); for (const a of [-60, 150]) line([[a - 20, -146], [a + 14, -146]], 8); shape(R(-62, -366, 124, 50, 6), C.cream, 4.4); txt(0, -326, 'TAXI', 42, { w: 900, anchor: 'middle', ls: 2 }); fillOnly(R(-386, -84, 772, 16), C.blushD); shape(E(366, -118, 15, 20), C.cream, 4); shape(R(-394, -136, 20, 34, 4), C.red, 3.4);
    for (const a of [-236, 232]) { shape(E(a, -36, 66), NOIR, 5); shape(E(a, -36, 32), C.wallS, 4); gr(`translate(${a} -36) rotate(${f1((t * 620) % 360)})`, () => { for (let i = 0; i < 5; i++) line([[0, 0], [0, -26]].map(([u, v]) => { const r = i * 1.257; return [u * Math.cos(r) - v * Math.sin(r), u * Math.sin(r) + v * Math.cos(r)]; }), 4); }); } });
}
const INTERDIT = [['BOIRE', () => { shape('M-44 -52H44L32 56Q0 66 -32 56Z', C.cream, 5); fillOnly('M-38 -20H38L31 50Q0 60 -31 50Z', C.eau); shape('M-44 -52H44L32 56Q0 66 -32 56Z', null, 5); }], ['MANGER', () => { shape('M-64 6H64Q56 58 0 60Q-56 58 -64 6Z', C.cream, 5); for (const [a, b] of [[-30, -6], [6, -12], [34, -4], [-10, -34], [20, -36]]) shape(E(a, b, 22, 19), C.blush, 4); shape('M-64 6H64Q56 58 0 60Q-56 58 -64 6Z', C.cream, 5); }], ['REMÈDES', () => { shape('M-52 -26Q-58 -48 -38 -50H-8Q10 -48 6 -26Q20 8 4 44Q-22 58 -50 44Q-66 8 -52 -26Z', C.teal, 5); shape(R(-36, -68, 26, 20, 4), C.blushD, 4); gr('translate(36 26) rotate(-28)', () => { shape(R(-30, -14, 60, 28, 14), C.cream, 4.2); fillOnly('M0 -12H16A12 12 0 0 1 16 12H0Z', C.red); }); }]];
function route(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.ground); etoiles(26, 560); shape(E(900, 520, 54), C.cream, 4); fillOnly(E(922, 508, 46), C.ground); const d = (t - K.route) * 230;
  for (let i = -1; i < 8; i++) { const x = i * 240 - (d % 240), n = i + Math.floor(d / 240), h = 130 + 130 * hash(n * 3.7), y = 1000; shape(R(x, y - h, 208, h + 10, 4), ['#27386F', '#31437D', '#223062'][((n % 3) + 3) % 3], 4.4); for (let a = 0; a < 2; a++) for (let b = 0; b < Math.floor(h / 80); b++) { const on = hash(n * 7 + a * 3 + b) > .55; shape(R(x + 34 + a * 82, y - h + 28 + b * 76, 50, 44, 3), on ? C.sun : NOIR, 3.4); } }
  fillOnly(R(-60, 1000, 1300, 1000), '#4A4E63'); shape(R(-60, 986, 1300, 26, 3), C.wallS, 4.4); for (let i = -1; i < 8; i++) shape(R(i * 220 - ((t * 980) % 220), 1352, 130, 15, 3), C.cream, 0);
  const o = eo(seg(t, K.route - .25, K.route + .7)); taxi(lerp(-600, 500, o) + 14 * Math.sin(t * 1.1), 1300, 1.08, t);
  if (t > K.scan) { const w = ei(seg(t, K.int[0] - .35, K.int[0] - .1)); if (w < 1) gr(`translate(0 ${f1(pose(t, K.scan) - 700 * w)})`, () => { panneau(84, 380, 912, 230, null, [['HÔPITAL AVEC SCANNER', 112], ['le plus proche', 46, 1, 800]], { fond: C.teal }); }); }
  INTERDIT.forEach(([s, f], i) => { const a = K.int[i], q = pose(t, a - .12); if (q === null) return; const x = 210 + i * 330; gr(`translate(${x} ${f1(470 + q)})`, () => { line([[0, -1500], [0, -140]], 5, C.cream, 'stroke-dasharray="11 6"'); shadow(E(0, 0, 138), 10, 9, C.groundD); shape(E(0, 0, 138), C.cream, 5); gr('scale(1.25)', f); const k = seg(t, a + .12, a + .3); trait(E(0, 0, 124), 30, C.ink); trait(E(0, 0, 124), 21, C.red); if (k > 0) { const e = [[-88, -88], [-88 + 176 * k, -88 + 176 * k]]; line(e, 32); line(e, 22, C.red); } const w = tw(s, 62, 900, 'BSD') + 46; shape(R(-w / 2, 158, w, 88, 5), C.cream, 4.4); txt(0, 225, s, 62, { w: 900, anchor: 'middle', ls: 1.2 }); }); });
}
// ---------- 5. quatre personnes, quatre horloges ----------
const A430 = 135, QP = [[286, 914, 0], [794, 914, 1], [286, 1352, 2], [794, 1352, 3]];
function horloges(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.wall); shape(R(-60, 914, 1300, 26, 4), C.blush, 4.6); shape(R(-60, 1352, 1300, 800), C.blush, 4.6);
  QP.forEach(([x, y, i]) => gr(`translate(${x} ${y}) scale(1.06)`, () => { personne(i, 0, 0, t, (cx, cy) => { const fin = i === 1 ? 72 : 560 + i * 130, d = i === 1 ? .8 : 2.2, a = fin * eio(seg(t, K.tourne + i * .06, K.tourne + d)), tard = a > A430, r = 66, pt = b => [cx + Math.sin(b * Math.PI / 180) * r * .86, cy - 8 - Math.cos(b * Math.PI / 180) * r * .86]; cy -= 8; shape(E(cx, cy, r), C.cream, 4.4);
    const S = (b, col) => { const [px, py] = [cx + Math.sin(b * Math.PI / 180) * 57, cy - Math.cos(b * Math.PI / 180) * 57]; fillOnly(b >= 359 ? E(cx, cy, 57) : `M${cx} ${cy}V${cy - 57}A57 57 0 ${b > 180 ? 1 : 0} 1 ${f1(px)} ${f1(py)}Z`, col); }; if (a > 1) S(Math.min(a, 359.9), tard ? C.red : C.teal); const m = A430 * Math.PI / 180; line([[cx, cy], [cx + Math.sin(m) * 57, cy - Math.cos(m) * 57]], 4, C.ink, 'stroke-dasharray="7 6"'); const h = a * Math.PI / 180; line([[cx, cy], [cx + Math.sin(h) * 46, cy - Math.cos(h) * 46]], 8); shape(E(cx, cy, 7), C.cream, 3.4); }); visage(t, i, 0, i !== 1); }));
  panneau(84, 226, 912, 290, C.red, [['3 PATIENTS SUR 4', 126], ['arrivent après plus de 4 h 30', 52, 1, 800], ['Douala · 3 hôpitaux · 126 patients · 2025', 38, 1, 600]], { sh: C.wallS, chaine: C.ink });
}
// ---------- 6. tôt, tard ----------
function deux(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.ground); etoiles(26, 1900, C.groundL);
  [[540, 590, 'ARRIVÉ TÔT', C.teal, 3, K.tot], [540, 1186, 'ARRIVÉ TARD', C.red, 99, K.tard]].forEach(([x, y, s, col, n, a]) => { const q = pose(t, a); if (q === null) return; gr(`translate(0 ${f1(q)})`, () => { gr(`translate(${x} ${y}) scale(.98 .86)`, () => { shadow(COL, 14, 14, C.groundD); quartier(t, { noir: m => m.rang === undefined ? 0 : m.rang < n ? 1 : 0, bouche: n > 9 ? -9 : 1e9 }); }); }); });
  [[178, 'ARRIVÉ TÔT', C.teal, K.tot], [762, 'ARRIVÉ TARD', C.red, K.tard]].forEach(([y, s, col, a]) => { if (t > a) gr(`translate(0 ${f1(pose(t, a))})`, () => legende(84, y + (y < 300 ? 22 : -50), s, col, 62)); });
}
// ---------- 7. c'est passé ? ----------
function passe(t) {
  const c = camP(t); objectif(c); out(versEcran(c)); fond(c); const r = m => K.rallume + .035 * m.rang, ch = 1 - ss(seg(t, K.rallume + .1, K.rallume + .6));
  homme(t, { noir: m => m.rang === undefined ? 0 : t < r(m) ? 1 : t < r(m) + .25 && Math.sin(t * 60 + m[2]) > 0 ? 1 : 0, bouche: t < K.rallume ? -9 : 1e9, chute: ch }); out('</g>'); KS = 1; ZL = 1;
  const q = pose(t, K.passe); if (q !== null && t < K.meme + .05) gr(`translate(0 ${f1(q - 600 * ei(seg(t, K.meme - .15, K.meme + .05)))})`, () => panneau(190, 226, 700, 142, C.sun, [["C'EST PASSÉ ?", 122]])); if (t > K.meme) gr(`translate(0 ${f1(pose(t, K.meme))})`, () => panneau(110, 226, 860, 150, null, [['PARTEZ QUAND MÊME', 124]], { fond: C.red }));
}
// ---------- 8. l'hôpital, la nuit ----------
function hopital(t) {
  const z = 1 + .014 * seg(t, K.hop, 60); out(`<g transform="translate(540 790) scale(${z.toFixed(4)}) translate(-540 -790)">`);
  fillOnly(R(-600, -600, 2300, 3400), C.ground); etoiles(24, 190); shape(R(30, 226, 1020, 1700), C.wallD, 4.5); shape(R(0, 196, 1080, 42, 4), C.blushD, 4); enseigne(84, 268, 'AVC ? PARTEZ TOUT DE SUITE', "Vers l'hôpital le plus proche qui a un scanner.");
  // rappel des trois signes : pas de scanner dessiné ici, on ne promet pas l'équipement de cet hôpital
  shadow(R(84, 772, 912, 312, 6), 10, 8, C.wallS); shape(R(84, 772, 912, 312, 6), C.cream, 4);
  [['BOUCHE', () => { shape(E(0, 0, 92), PEAU, 5); for (const q of [-1, 1]) { shape(E(q * 34, -20, 15, 12), C.cream, 3); shape(E(q * 34, -20, 6.5), C.ink, 0); } trait('M-46 58Q-26 24 4 26T46 2', 10, C.ink); }], ['BRAS', () => { clip(E(0, 0, 92), () => { fillOnly(R(-100, -100, 200, 200), C.ground); for (const [q, P] of [[1, [[34, 30], [66, 2], [70, -56]]], [-1, [[-34, 30], [-60, 52], [-74, 76]]]]) { line(P, 27); line(P, 19, PEAU); } shape('M-40 100V34Q-38 14 0 14Q38 14 40 34V100Z', CHEM, 4); shape(E(0, -16, 25, 29), PEAU, 4); }); shape(E(0, 0, 92), null, 5); }], ['PAROLE', () => { shape(E(0, 0, 92), C.ground, 5); shape('M-62 -46H62V30H-6L-34 58V30H-62Z', C.cream, 4.4); ['?', '#', '!'].forEach((c, i) => gr(`translate(${-36 + i * 36} ${-8 + 5 * Math.sin(t * 5 + i * 2)}) rotate(${[-18, 12, 24][i]})`, () => txt(0, 20, c, 56, { w: 900, anchor: 'middle', fill: i % 2 ? C.red : C.ink }))); }]].forEach(([s, f], i) => surgit(t, K.rap + i * .2, 236 + i * 304, 878, () => { f(); txt(0, 172, s, 66, { w: 900, anchor: 'middle', ls: 1.2 }); }));
  const o = eo(seg(t, K.hop + .1, K.hop + 1.0)); shape(R(-600, 1352, 2300, 700), '#4A4E63', 4.2); shape(R(-600, 1332, 2300, 26, 4), C.blushD, 4); taxi(lerp(-700, 400, o) + 190 * seg(t, K.hop + .9, 60), 1352, .74, t);
  out('</g>');
}
// ---------- raccords et montage ----------
function file(t, a, s1, s2) { const p = u => eio(seg(u, a - .22, a + .22)), v = Math.abs(p(t + 1 / 48) - p(t - 1 / 48)) * 1180; flou(v, 0, () => { const x = p(t) * 1180; if (x < 1100) gr(`translate(${f1(-x)} 0)`, () => clip(R(-60, -10, 1200, 1940), () => s1(t))); if (x > 80) gr(`translate(${f1(1180 - x)} 0)`, () => clip(R(-60, -10, 1200, 1940), () => s2(t))); }); }
function tombe(t, a, s1, s2) { const p = u => eio(seg(u, a - .2, a + .2)), v = Math.abs(p(t + 1 / 48) - p(t - 1 / 48)) * 2000; flou(0, v, () => { const y = p(t) * 1980; if (y < 1930) gr(`translate(0 ${f1(y)})`, () => clip(R(-60, -20, 1200, 1960), () => s1(t))); if (y > 40) gr(`translate(0 ${f1(y - 1980)})`, () => clip(R(-60, -20, 1200, 1960), () => s2(t))); }); }
function regler() {
  const W = TL.words, nu = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe'), mot = (i, r) => { const w = W[i].find(w => r.test(nu(w[0]))); if (!w) throw Error('mot absent ' + i + r); return w[1]; };
  K = { coupe: V('v01') - .22, revient: mot('v01', /revien/) - .1 }; K.bougie = K.coupe + .55; K.recul = FIN('v01') + .05; K.jamais = V('v02') + .28; K.bloc = V('v03') - .75; K.bouchee = mot('v03', /bouch/) - .15; K.eclatee = mot('v03', /eclat/) - .15; K.avc = mot('v03', /avc|^a$|^c$|^c'?est/) - .05;
  K.mill = V('v04') - .1; const m0 = V('v04') + .1, m1 = V('v05') + .3, n = DROITE.length; K.meurt = r => m0 + (m1 - m0) * r / (n - 1);
  K.gestes = FIN('v05') + .75; K.souris = V('v06') - .35; K.penche = mot('v06', /bouche/) - .05; K.leve = V('v07') - .38; K.tombe = mot('v07', /tomb/) - .35; K.parle = V('v08') - .36; K.baisse = K.parle - .3; K.mele = mot('v08', /mel/) - .25; K.seul = V('v09') - .15; K.urg = K.seul + .85;
  K.heureS = V('v10') - .75; K.heure = V('v10') - .6; K.note = mot('v10', /heure/) + .12; K.route = mot('v10', /part/) + .1; K.scan = K.route + .3; K.int = [mot('v11', /boire/), mot('v11', /mang/), mot('v11', /aucun/) - .15].map(x => x - .1);
  K.hor = V('v12') - .45; K.tourne = V('v12') + .2; K.deux = V('v13') - .4; K.tot = V('v13') - .2; K.tard = K.tot + .75; K.passeS = V('v14') - 1.35; K.passe = V('v14') - 1.45; K.rallume = V('v14') + .5; K.meme = mot('v14', /part/) - .25; K.hop = V('v15') - .4; K.rap = V('v15') + .1;
  camV = camera([[0, 0, -140, 1.9], [K.recul, 0, -140, 1.95], [K.recul + .9, 0, -60, .5], [K.bloc - .15, 0, -60, .515], [K.bloc + .25, 60, 40, .98], [V('v05'), 40, 40, 1.02], [K.gestes, 40, 40, 1.05]]);
  camT = camera([[K.gestes, 40, 40, 1.05], [K.gestes + .6, 0, 230, .6], [K.leve - .1, 0, 240, .62], [K.leve + .5, 0, 900, .325], [K.parle - .45, 0, 900, .33], [K.parle + .1, 520, 330, .43], [K.seul - .25, 520, 330, .44], [K.seul + .3, 20, 900, .3], [K.heureS + .3, 20, 900, .304]]);
  camP = camera([[K.passeS - .3, 0, 120, .56], [K.hop + .3, 0, 110, .58]]);
}
function pancarte(t) {                                    // « Notez l'heure » reste accrochée pendant que le décor change derrière elle
  const q = pose(t, K.heure); if (q !== null && t < K.scan + .55) gr(`translate(0 ${f1(q - 500 * ei(seg(t, K.scan + .3, K.scan + .55)))})`, () => panneau(190, 226, 700, 142, C.sun, [["NOTEZ L'HEURE", 124]]));
}
filmer({ dur: 60, scene(t) { film(t); pancarte(t); } });
function film(t) {
  if (!K) regler(); const fil = (cam, f) => { const c = cam(t), a = cam(t - 1 / 48), b = cam(t + 1 / 48); flou(Math.abs(b.x - a.x) * c.z, Math.abs(b.y - a.y) * c.z, () => f(t)); };
  const G = u => fil(camT, gestes), S = [[K.heureS, G, heure, file], [K.route - .1, heure, route, tombe], [K.hor, route, horloges, file], [K.deux, horloges, deux, tombe], [K.passeS, deux, passe, file], [K.hop, passe, hopital, file]];
  if (t < K.gestes) return fil(camV, ville); for (const [a, s1, s2, r] of S) { if (t < a - .22) return s1(t); if (t < a + .22) return r(t, a, s1, s2); } hopital(t);
}
