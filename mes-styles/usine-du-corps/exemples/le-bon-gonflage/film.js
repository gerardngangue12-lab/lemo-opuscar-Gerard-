// LE BON GONFLAGE · 60 s. Ocre = la poussée (la pression), vermillon = le sang puis le danger, turquoise = la bonne zone, le secours.
// Tout ce qui pulse suit un seul cœur : 72 battements par minute, comme la musique. V(id) = début de la réplique, FIN(id) = fin.
const V = i => TL.voice.find(v => v.id === i).t, FIN = i => { const v = TL.voice.find(v => v.id === i); return v.t + v.dur; };
const H = 60 / 72, NOIR = '#2A2D3E', MORT = '#8B93A8'; let K, camA, camB;
const P = t => { const u = ((t / H) % 1 + 1) % 1; return u < .16 ? ss(u / .16) : Math.exp(-(u - .16) * 3.6) * (1 + .22 * Math.exp(-(((u - .42) / .06) ** 2))); };   // onde de pression : montée brève, descente lente
const trait = (d, w, col, x = '') => out(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`);
const gr = (tf, f, x = '') => { out(`<g transform="${tf}" ${x}>`); f(); out('</g>'); };
const clip = (d, f) => { const id = 'cl' + (UID++); out(`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`); f(); out('</g>'); };
const pose = (t, a, d = .16) => { const u = t - a; return u < 0 ? null : u < d ? -700 * (1 - ei(u / d)) : -16 * Math.exp(-(u - d) * 9) * Math.abs(Math.sin((u - d) * 16)); };
// ---------- panneau pendu à deux chaînes ----------
function panneau(x, y, w, h, col, lignes, o = {}) {       // lignes : [texte, corps max, police, graisse]
  if (!o.libre) for (const q of [x + w * .14, x + w * .86]) line([[q, y - 1400], [q, y]], 5, o.chaine || C.cream, 'stroke-dasharray="11 6"');
  shadow(R(x, y, w, h, 7), 11, 9, o.sh || C.groundD); shape(R(x, y, w, h, 7), C.cream, 4.6); if (col) fillOnly(R(x + 16, y + 16, 22, h - 32), col); const dx = col ? 22 : 0; let yy = y;
  const T = lignes.map(([s, m, f, g]) => [s, f ? m : ajuste(s, w - 70 - dx * 2, m, 2), f, g]), S0 = T.reduce((a, l) => a + l[1] * (l[2] ? 1.3 : 1.02), 0); yy += (h - S0) / 2;
  for (const [s, m, f, g] of T) { yy += m * (f ? 1.3 : 1.02); txt(x + w / 2 + dx, yy - m * (f ? .32 : .14), s, m, f ? { fam: FONT.sans, w: g || 700, anchor: 'middle' } : { w: 900, anchor: 'middle', ls: 2 }); }
}
// ---------- objets ----------
function roue(x, y, r, rot, o = {}) {                     // roue de moto : pneu à crampons, jante, rayons
  shape(E(x, y, r), NOIR, 5); const n = 30; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI + rot; gline([[x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9], [x + Math.cos(a + .05) * r * .985, y + Math.sin(a + .05) * r * .985]], r * .05, '#6C708A'); }
  shape(E(x, y, r * .735), o.fond || C.wall, 5); shape(E(x, y, r * .735), null, 5); trait(E(x, y, r * .69), r * .055, MORT); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * Math.PI + rot, b = a + (i % 2 ? .5 : -.5); line([[x + Math.cos(b) * r * .13, y + Math.sin(b) * r * .13], [x + Math.cos(a) * r * .68, y + Math.sin(a) * r * .68]], r > 120 ? 3.4 : 2); }
  shape(E(x, y, r * .15), C.wallS, 3.6);
}
const ANG = v => (-215 + (clamp(v, 2, 20) - 2) / 18 * 250) * Math.PI / 180;
function mano(x, y, r, v, o = {}) {                       // manomètre : zones turquoise, ocre, rouge ; v en cm de mercure
  shadow(E(x, y, r), r * .05, r * .04, o.sh || C.groundD); shape(E(x, y, r), C.cream, r > 200 ? 9 : 5); trait(E(x, y, r * .93), r * .05, C.wallS);
  const arc = (a, b, col) => { const p = q => [x + Math.cos(q) * r * .74, y + Math.sin(q) * r * .74], [A, B] = [ANG(a), ANG(b)], [p0, p1] = [p(A), p(B)]; trait(`M${f1(p0[0])} ${f1(p0[1])}A${f1(r * .74)} ${f1(r * .74)} 0 ${B - A > Math.PI ? 1 : 0} 1 ${f1(p1[0])} ${f1(p1[1])}`, r * .15, col, 'style="stroke-linecap:butt"'); };
  arc(2, 14, C.teal); arc(14, 20, C.red);
  if (o.chiffres) for (let q = 2; q <= 20; q += 1) { const a = ANG(q), g = q % 2 === 0; line([[x + Math.cos(a) * r * (g ? .6 : .64), y + Math.sin(a) * r * (g ? .6 : .64)], [x + Math.cos(a) * r * .68, y + Math.sin(a) * r * .68]], g ? 5 : 3); if (g) txt(x + Math.cos(a) * r * .49, y + Math.sin(a) * r * .49 + r * .045, String(q), r * .125, { w: 900, anchor: 'middle' }); }
  const a = ANG(v); shape(PL([[x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7], [x + Math.cos(a + 1.5) * r * .06, y + Math.sin(a + 1.5) * r * .06], [x - Math.cos(a) * r * .18, y - Math.sin(a) * r * .18], [x + Math.cos(a - 1.5) * r * .06, y + Math.sin(a - 1.5) * r * .06]]) + 'Z', C.ink, 2); shape(E(x, y, r * .09), C.red, r > 200 ? 5 : 3);
}
const fleche = (x, y, a, k, col = C.sun) => gr(`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${f1(k * 100) / 100})`, () => shape('M-52 -17H4V-42L54 0L4 42V17H-52Z', col, 4.6));   // une poussée
function artere(x, y, r, e, t, o = {}) {                  // artère en coupe : r = rayon extérieur, e = épaisseur de paroi
  const p = P(t) * (o.p === undefined ? 1 : o.p), R0 = r * (1 + .035 * p), ri = Math.max(14, R0 - e); shape(E(x, y, R0), C.red, 6); const n = Math.max(1, Math.round((e - r * .1) / (r * .085))); for (let i = 1; i <= n; i++) trait(E(x, y, ri + (R0 - ri) * i / (n + 1)), r * .018, C.redD); if (o.dur) trait(E(x, y, ri + (R0 - ri) * .5), (R0 - ri) * .62, C.redL, `opacity="${f1(o.dur * 55) / 100}" stroke-dasharray="${f1(r * .1)} ${f1(r * .055)}"`);
  shape(E(x, y, ri), C.redD, 5); clip(E(x, y, ri - 2), () => { for (let i = 0; i < (ri > r * .55 ? 9 : 5); i++) { const a = i * 2.4 + t * .5, d = ri * (.16 + .62 * hash(i * 3.3)); globule(x + Math.cos(a) * d, y + Math.sin(a) * d, r / 210 * 1.05); } });
  for (const [i, f] of (o.fend || []).entries()) { if (f <= 0) continue; const a = -2.2 + i * 1.75, L = f, q = j => [x + Math.cos(a + (j % 2 ? .1 : -.06)) * (ri + (R0 + r * .05 - ri) * j / 5 * L), y + Math.sin(a + (j % 2 ? .1 : -.06)) * (ri + (R0 + r * .05 - ri) * j / 5 * L)]; line([0, 1, 2, 3, 4, 5].map(q), 8, C.ink); }
  if (o.pousse) for (let i = 0; i < (o.nf || 6); i++) { const a = i / (o.nf || 6) * 2 * Math.PI + .3, d = ri * (.5 + .3 * p); fleche(x + Math.cos(a) * d, y + Math.sin(a) * d, a * 180 / Math.PI, r / 330 * o.pousse * (.75 + .35 * p)); }
}
function visage(t, i, chute = 0) { const y = -262 + Math.sin(t * 2 + i * 1.7) * 2.2, cl = Math.sin(t * 1.7 + i) > .985; for (const s of [-1, 1]) { shape(E(s * 22, y + (s > 0 ? chute * 5 : 0), 11, cl ? 1.5 : s > 0 ? 9 - chute * 5 : 9), C.cream, 2.4); if (!cl) shape(E(s * 22, y + (s > 0 ? chute * 5 : 0), 4.8), C.ink, 0); } trait(`M-16 ${f1(y + 27)}Q${f1(2 * chute)} ${f1(y + 42 - 12 * chute)} 16 ${f1(y + 27 + chute * 15)}`, 4.4, C.ink); }
function pompeur(x, y, k, t, o = {}) {                    // ouvrier à la pompe à pied : il appuie à chaque battement
  const p = o.arret ? 0 : P(t), h = lerp(70, 34, p); gr(`translate(${x} ${y}) scale(${k})`, () => { shape(R(18, -52, 22, 52, 4), C.sun, 3); line([[29, -52], [29, -h - 26]], 5); line([[15, -h - 26], [43, -h - 26]], 7); shape(R(8, -6, 42, 8, 2), C.ink, 0); }); worker(x, y, { s: k * 1.05, cap: C.teal, lean: 5 + 7 * p, front: [lerp(104, 74, p), lerp(-14, 6, p)], back: [lerp(98, 68, p), lerp(-10, 8, p)] });
}
// ---------- 1. le coin du gonfleur ----------
const RX = [286, 794], RY = 706, RR = 218;
function atelier1(t) {
  const c = camA(t); objectif(c); out(versEcran(c)); fillOnly(R(-3000, -3000, 7000, 7000), C.wall);
  if (c.z < 5) {
    const a = t * .12; for (let i = 0; i < 12; i++) { const b = i * Math.PI / 6 + a; gline([[985 + Math.cos(b) * 58, 160 + Math.sin(b) * 58], [985 + Math.cos(b) * 78, 160 + Math.sin(b) * 78]], 9, C.sun); } shape(E(985, 160, 45), C.sun, 4.4);
    shape(R(-3000, 560, 7000, 560), C.blushL, 4.6); for (let y = 0; y < 9; y++) for (let i = -4; i < 12; i++) out(`<path d="M${i * 150 + (y % 2) * 75} ${606 + y * 58}h92" stroke="${C.blush}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`); shape(R(-3000, 540, 7000, 26, 4), C.blush, 4.4);
    fillOnly(R(-3000, 1120, 7000, 3000), C.blush); line([[-3000, 1120], [4000, 1120]], 4.6); for (let i = 0; i < 30; i++) out(`<path d="M${hash(i) * 1300 - 100} ${1150 + hash(i + 40) * 740}h${20 + hash(i + 9) * 44}" stroke="${C.blushD}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`);
    for (const x of [34, 1010]) shape(R(x, 420, 36, 960), C.blushD, 4.6); shape(R(-10, 404, 1100, 40, 5), C.blushD, 4.6);
    panneau(150, 236, 780, 142, C.sun, [['LE BON GONFLAGE', 128]], { sh: C.wallS, chaine: C.ink });
  }
  const sw = i => 1.6 * Math.sin(t * 1.9 + i * 1.3);
  for (const i of [0, 1]) { if (c.z > 3 && i === 0) continue; gr(`rotate(${f1(sw(i))} ${RX[i]} 440)`, () => { line([[RX[i], 440], [RX[i], RY - RR * .72]], 9); shape(E(RX[i], 452, 15), C.wallS, 4); roue(RX[i], RY, RR, .2 + i * .9, { fond: C.blushL });
    const u = t - K.mes[i]; if (u > 0 && t < K.art + .2) { const q = pose(t, K.mes[i]); const v = i ? 17.6 + .5 * Math.sin(t * 24) : 11.6 + .12 * Math.sin(t * 9); gr(`translate(0 ${f1(q)})`, () => mano(RX[i], RY, 146, lerp(2, v, backE(seg(u, .12, .5), 1.5)), { sh: 'none' })); } }); }
  if (c.z < 3) {
    if (t > K.quest) { const y = lerp(-300, 966, Math.min(1.03, bounce(t - K.quest))); panneau(112, y, 856, 128, C.red, [['LEQUEL EST TROP GONFLÉ ?', 104]], { sh: C.blushD, libre: true }); }
    // compresseur, tuyau, gonfleur
    const vib = 2 * Math.sin(t * 46); gr(`translate(0 ${f1(vib)})`, () => { shape(R(640, 1236, 270, 120, 58), C.red, 5); fillOnly(R(676, 1254, 190, 16, 8), C.redL); shape(R(700, 1172, 120, 72, 8), C.teal, 4.6); for (let j = 0; j < 4; j++) line([[718 + j * 28, 1184], [718 + j * 28, 1232]], 4); }); for (const x of [700, 850]) shape(E(x, 1366, 26), NOIR, 4.4); trait('M640 1300Q520 1400 430 1330T330 1262', 20, C.ink); trait('M640 1300Q520 1400 430 1330T330 1262', 12, NOIR);
    gr('translate(230 1384) scale(.84)', () => { personne(3, 0, 0, t, () => {}); visage(t, 3); });
    shape(R(88, 1316, 300, 34, 4), C.blushL, 4.6); for (const x of [108, 340]) shape(R(x, 1350, 28, 74), C.blushD, 4.4); shape(R(116, 1262, 62, 54, 5), C.sun, 4.2); shape(R(192, 1286, 96, 30, 4), C.wallS, 4); shape(E(330, 1290, 28), NOIR, 4); shape(E(330, 1290, 12), C.blushL, 3.4);
  }
  // l'anneau du pneu devient l'anneau de l'artère
  const u = seg(t, K.art, K.art + .3); if (u > 0) { clip(E(RX[1], RY, Math.max(1, RR * 1.03 * eo(u))), () => artere(RX[1], RY, RR, RR * .26, t)); }
  out('</g>'); KS = 1; ZL = 1; if (c.z > 5) fillOnly(R(-10, -10, 1100, 1940), C.redD, `opacity="${f1(seg(c.z, 5, 8) * 100) / 100}"`);
}
// ---------- 2. du cœur à la tête ----------
const COEUR = 'M-20 -150C60 -210 190 -170 226 -60C262 60 170 230 10 330C-20 346 -44 338 -66 312C-170 190 -236 70 -206 -50C-180 -150 -90 -180 -20 -150Z';
function coeur(x, y, k, t, mort) {
  const p = mort ? 0 : P(t), s = k * (1.03 - .07 * p); gr(`translate(${x} ${y}) scale(${f1(s * 1000) / 1000})`, () => {
    for (const [w, c] of [[92, C.ink], [76, '#7086BE'], [16, C.eau]]) trait('M-130 -110V-322', w, c, 'style="stroke-linecap:butt"');   // veine cave
    shadow(COEUR, 14, 14, C.groundD); shape(COEUR, C.red, 7); clip(COEUR, () => { fillOnly('M-260 -20C-120 40 40 20 60 -200H400V400H-300Z', C.redD, 'opacity=".35"'); }); trait('M-150 -40C-60 -70 40 -20 60 80S40 250 20 290', 10, C.redL); trait('M60 80C110 90 150 60 176 20M52 150C90 170 130 160 156 130', 8, C.redL); trait('M-150 40C-110 60 -80 110 -70 170', 8, C.redL);
    if (p > .12) { for (const [a, b] of [[-190, -160], [-20, 20], [160, 195]]) trait(`M${f1(Math.cos(a * Math.PI / 180) * 290)} ${f1(60 + Math.sin(a * Math.PI / 180) * 330)}A300 340 0 0 1 ${f1(Math.cos(b * Math.PI / 180) * 290)} ${f1(60 + Math.sin(b * Math.PI / 180) * 330)}`, 12 * p, C.sun); } });
}
const TY = -1560, TR = [[570, 640], [570, -300], [440, -520], [440, TY + 40]], TR2 = [[570, -300], [650, -520], [650, TY + 40]];
const LAMPES = []; for (const [y, n, w] of [[-236, 3, 120], [-150, 5, 112], [-60, 5, 118]]) for (let i = 0; i < n; i++) LAMPES.push([(i - (n - 1) / 2) * w, y + 14 * Math.abs(i - (n - 1) / 2)]);
const CERV = 'M-300 -20C-350 -90 -330 -190 -262 -214C-250 -292 -160 -330 -92 -304C-50 -346 50 -346 92 -304C160 -330 250 -292 262 -214C330 -190 350 -90 300 -20C290 34 200 44 140 26C70 52 -70 52 -140 26C-200 44 -290 34 -300 -20Z';
function tete(x, y, k, t, o = {}) {                       // tête de face, front ouvert sur le cerveau et ses lampes ; o.eteint(i, x) → 0..1
  gr(`translate(${x} ${y}) scale(${k})`, () => { const ch = o.chute || 0, S1 = '#8A5436';
    for (const s of [-1, 1]) shape(E(s * 352, 100, 46, 74), S1, 6);
    shape('M0 -388C230 -388 366 -240 356 -20C350 160 300 300 190 392C120 446 60 456 0 456C-60 456 -120 446 -190 392C-300 300 -350 160 -356 -20C-366 -240 -230 -388 0 -388Z', S1, 7);
    shape(CERV, C.blushL, 5.4); trait('M0 -318V34', 6, C.blushD); trait('M-240 -120Q-190 -176 -130 -130M240 -120Q190 -176 130 -130M-190 -10Q-120 -50 -60 -6M190 -10Q120 -50 60 -6', 6, C.blush);
    LAMPES.forEach(([a, b], i) => { const e = o.eteint ? o.eteint(i, a) : 0, l = (1 - e) * (.62 + .38 * P(t - .16 - .02 * i)); if (l > .1) fillOnly(E(a, b, 34 + 16 * l), C.sunL, `opacity="${f1(l * 55) / 100}"`); shape(E(a, b, 25), l > .1 ? C.sun : MORT, 4); fillOnly(E(a - 7, b - 8, 7), l > .1 ? C.cream : '#B9BFCE'); });
    const cl = Math.sin(t * 1.6) > .985; for (const s of [-1, 1]) { const q = 0; shape(E(s * 132, 132 + q * 20, 50, cl ? 4 : 38 - q * 20), C.cream, 5); if (!cl) shape(E(s * 132 + (o.regard || 0) * 14, 134 + q * 22, 20, 20 - q * 6), C.ink, 0); trait(`M${s * 80} ${62 + q * 22}Q${s * 134} ${40 + q * 40} ${s * 190} ${68 + q * 30}`, 11, C.ink); }
    trait('M-6 150Q-34 226 0 232', 7, C.blushK); trait(`M-92 ${308 - ch * 10}Q${-10 + ch * 20} ${f1(372 - 50 * ch)} 92 ${f1(308 + ch * 62)}`, 15, C.ink); if (ch > .5) trait('M150 330Q166 300 152 268', 6, C.blushK);
  });
}
function corps2(t) {
  const c = camB(t); objectif(c); out(versEcran(c)); fillOnly(R(-3000, -4000, 7000, 8000), C.ground); for (let i = 0; i < 70; i++) { const x = -200 + 1500 * hash(i * 2.3), y = -2300 + 4300 * hash(i * 5.9); if (inV(x, y, 40, 40)) out(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${5 + 5 * hash(i)}" fill="${C.groundL}" opacity=".6"/>`); }
  fillOnly(R(330, TY + 200, 420, 480), '#6B3F28'); for (const x of [330, 750]) line([[x, TY + 200], [x, TY + 680]], 6); trait(`M330 ${TY + 680}Q540 ${TY + 740} 750 ${TY + 680}`, 6, C.ink); fillOnly(`M330 ${TY + 678}Q540 ${TY + 738} 750 ${TY + 678}Z`, '#6B3F28');
  const arr = t > K.rien && t < K.relance; if (inV(500, 200, 400, 500)) for (const [w, c] of [[102, C.ink], [90, C.red], [66, C.redD]]) trait('M570 470V440Q570 366 652 366T734 440V560', w, c, w === 66 ? 'opacity=".55"' : ''); tube(TR, 96, 90); tube(TR2, 96, 90);
  for (const [p, L] of [[TR, lens(TR)], [TR2, lens(TR2)]]) for (let i = 0; i < 16; i++) { const q = arr ? K.rien : t > K.relance ? t - (K.relance - K.rien) : t, s = (q * 420 + 30 * P(q) + i * 150) % L[L.length - 1], [x, y] = along(p, L, s); if (inV(x - 40, y - 40, 80, 80)) globule(x + 14 * Math.sin(i * 2.1), y, 1.1); }
  // les poussées : une par battement, elles montent
  if (!arr && t > K.pousse) for (let i = 0; i < 6; i++) { const age = (t % H) + i * H, s = age * 900; if (t - age < K.pousse - .1) continue; const y = 250 - s; if (y < TY + 200) continue; const d = y > -300 ? 570 : 0; if (d) fleche(570, y, -90, 1.15); else { const u = seg(y, -300, -520); fleche(lerp(570, 440, u), y, -90, 1); fleche(lerp(570, 650, u), y, -90, 1); } }
  if (inV(100, 100, 900, 1300)) { coeur(540, 700, 1.02, t, arr);
    shape(R(-60, 1080, 1200, 30, 4), C.blush, 4.6); pompeur(150, 1080, 3.1, t, { arret: arr }); worker(948, 1080, { s: 3.1, flip: true, cap: C.sun, front: [100 + 16 * P(t), 30], back: [-20, -10] });
    if (t > K.cent - .5 && c.y > 0) { const y = 1140 + (1 - Math.min(1.04, bounce(t - K.cent + .5))) * 900; panneau(112, y, 856, 232, C.red, [['100 000 FOIS', 150], ['environ, chaque jour', 46, 1, 700]], { libre: true }); }
    if (t > K.tens) { const k = backE(seg(t, K.tens, K.tens + .22), 2); gr(`translate(280 300) scale(${f1(k * 100) / 100}) translate(-280 -300)`, () => legende(84, 238, 'LA TENSION', C.sun, 72)); } }
  tete(540, TY - 130, 1.0, t, { eteint: (i, a) => arr ? seg(t, K.rien + .03 * i, K.rien + .03 * i + .12) : t >= K.relance ? 1 - seg(t, K.relance + .16 + .025 * i, K.relance + .26 + .025 * i) : 0 });
  if (c.y < TY / 2 + 400 && t < K.gros) plaque(86, TY - 700, 'LE CERVEAU', null, { n: 2, size: 82, sh: C.groundD });
  out('</g>'); KS = 1; ZL = 1; const q = seg(c.z, 5, 8); if (q > 0) fillOnly(R(-10, -10, 1100, 1940), C.redD, `opacity="${f1(q * 100) / 100}"`);
}
// ---------- 3. les deux chiffres ----------
function chiffres(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.ground); for (let i = 0; i < 26; i++) out(`<circle cx="${f1(1100 * hash(i * 2.3))}" cy="${f1(1900 * hash(i * 5.9))}" r="${5 + 5 * hash(i)}" fill="${C.groundL}" opacity=".6"/>`);
  const m = ss(seg(t, K.haut - .1, K.haut + .6)), sy = lerp(12, 15.2, m), di = lerp(8, 9.8, m), v = lerp(di, sy, P(t)); line([[540, -20], [540, 300]], 6, C.cream, 'stroke-dasharray="11 6"'); mano(540, 566, 316, lerp(2, v, eo(seg(t, K.gros - .1, K.gros + .5))), { chiffres: true });
  const bas = t > K.haut + .1; [[84, K.c1, bas ? '14' : '12', 'LE CŒUR POUSSE', 1], [556, K.c2, bas ? '9' : '8', 'IL SE RELÂCHE', 0]].forEach(([x, a, n, s, h]) => { const q = pose(t, a - .15); if (q === null) return; const act = h ? P(t) : 1 - P(t), f = bas ? t - K.haut - .1 : 9, z = 1 + (f < .3 ? .12 * Math.sin(f / .3 * Math.PI) : 0); gr(`translate(${x + 220} ${f1(1000 + q)}) scale(${f1(z * 1000) / 1000}) translate(${-x - 220} -1000)`, () => { shadow(R(x, 906, 440, 212, 7), 11, 9, C.groundD); shape(R(x, 906, 440, 212, 7), bas ? C.red : C.cream, 4.6); if (!bas) fillOnly(R(x + 16, 922, 408, 14, 3), act > .5 ? C.sun : C.wallS); txt(x + 220, 1052, n, 150, { w: 900, anchor: 'middle', fill: bas ? C.cream : C.ink }); txt(x + 220, 1100, s, 44, { w: 800, anchor: 'middle', ls: 1.5, fill: bas ? C.cream : C.ink }); }); });
  // l'artère, dessous : la paroi reçoit chaque poussée
  const b = lerp(9, 26, m) * P(t), y0 = 1176 - b, y1 = 1360 + b; fillOnly(R(-20, y0, 1120, y1 - y0), C.redD); for (let i = 0; i < 16; i++) { const x = ((t * 420 + 40 * P(t) + i * 92) % 1300) - 100; globule(x, 1226 + 84 * hash(i * 7.7), 1.15); } for (const y of [y0 - 18, y1 - 12]) shape(R(-40, y, 1160, 30), C.red, 4.6); { const a = P(t); if (a > .1) for (const x of [150, 410, 670, 930]) { fleche(x, 1226 - 18 * a, -90, (.5 + .45 * a) * (1 + .3 * m)); fleche(x, 1310 + 18 * a, 90, (.5 + .45 * a) * (1 + .3 * m)); } }
  if (t > K.haut + .35) { const k = backE(seg(t, K.haut + .35, K.haut + .6), 1.8); gr(`translate(540 838) scale(${f1(k * 100) / 100}) translate(-540 -838)`, () => { const w = 640; shadow(R(540 - w / 2, 772, w, 112, 6), 9, 8, C.groundD); shape(R(540 - w / 2, 772, w, 112, 6), C.cream, 4.6); txt(540, 824, 'OU PLUS : TROP HAUT', 52, { w: 900, anchor: 'middle', ls: 2 }); txt(540, 866, '140/90, à confirmer un autre jour', 34, { fam: FONT.sans, w: 600, anchor: 'middle' }); }); }
}
// ---------- 4. la voisine ne sent rien ; dans son hublot, l'artère durcit ; puis l'artère se divise en quatre ----------
const QX = [[286, 516, 'CERVEAU'], [794, 516, 'CŒUR'], [286, 1006, 'YEUX'], [794, 1006, 'REINS']];
const REIN = 'M12 -50C-26 -56 -44 -26 -44 2C-44 34 -24 54 8 50C32 46 34 26 20 14C10 6 10 -6 20 -14C34 -26 34 -46 12 -50Z';
const ORG = [() => gr('translate(0 26) scale(.15)', () => { shape(CERV, C.blushL, 26); trait('M0 -318V34', 26, C.blushD); trait('M-240 -120Q-190 -176 -130 -130M240 -120Q190 -176 130 -130M-190 -10Q-120 -50 -60 -6M190 -10Q120 -50 60 -6', 26, C.blushD); }), () => gr('translate(2 -6) scale(.155)', () => { shape(COEUR, C.red, 24); trait('M-150 -40C-60 -70 40 -20 60 80S40 250 20 290', 26, C.redL); }), () => { shape('M-52 0Q0 -48 52 0Q0 48 -52 0Z', C.wall, 4.4); shape(E(0, 0, 21), C.blushD, 3.6); shape(E(0, 0, 9), C.ink, 0); }, () => gr('scale(.86)', () => { shape(REIN, C.redD, 5); trait('M-26 -18Q-32 2 -24 24', 7, C.redL); })];
function silence(t) {
  const z = Math.exp(lerp(0, Math.log(2.45), eio(seg(t, K.plonge, K.plonge + .6)))), fx = 540, fy = 1080; fillOnly(R(-60, -10, 1300, 1940), C.ground);
  const e = lerp(.2, .56, ss(seg(t, K.dur, K.div))), D = eio(seg(t, K.div, K.div + .55));
  if (D < 1) gr(`translate(540 ${f1(lerp(1080, 760, seg(z, 1, 2.45)))}) scale(${f1(z * 1000) / 1000}) translate(${-fx} ${-fy})`, () => { if (D > 0) return;
    shape(R(60, 330, 960, 1100, 8), C.wall, 5); fillOnly(R(64, 1296, 952, 130), C.wallD); line([[60, 1296], [1020, 1296]], 4.6); shape(R(700, 440, 240, 260, 6), C.tealL, 4.6); line([[820, 440], [820, 700]], 4); line([[700, 570], [940, 570]], 4); shape(E(882, 500, 26), C.sun, 3.4);
    gr(`translate(540 1400) rotate(${f1(1.4 * Math.sin(t * 3.77))}) scale(2.5)`, () => { personne(1, 0, 0, t, () => {}); visage(t, 1); }); for (let i = 0; i < 3; i++) { const u = (t * .55 + i / 3) % 1; if (t < K.plonge) gr(`translate(${f1(210 - 60 * u + 20 * Math.sin(u * 9))} ${f1(760 - 220 * u)}) scale(${f1((.6 + u * .5) * 100) / 100})`, () => { shape(E(0, 0, 20, 15), C.ink, 0); line([[18, -4], [18, -74], [46, -60]], 7); }); }
    artere(540, 1080, 196, 196 * e, t, { pousse: 1.15, dur: seg(t, K.dur, K.div) }); });
  if (z < 1.05 && t > K.rienS) { const y = lerp(-300, 236, Math.min(1.05, bounce(t - K.rienS))); panneau(150, y, 780, 150, C.teal, [['AUCUNE DOULEUR', 132]]); }
  if (t >= K.div) { const s0 = 196 * 2.45, r = lerp(s0, 196, D), fin = t > K.tout, sh = fin ? 7 * Math.sin(t * 60) * Math.exp(-(t - K.tout) * 2.5) : 0; QX.forEach(([x, y, n], i) => { const X = lerp(540, x, D) + sh * (i % 2 ? 1 : -1), Y = lerp(760, y, D) + sh * .6, on = t > K.org[i], q = on ? t - K.org[i] : 0; if (D > .9 && on) { const g = 218 + 26 * Math.exp(-q * 7); fillOnly(E(X, Y, g), C.sun, 'opacity=".95"'); } artere(X, Y, r, r * lerp(.56, .62, seg(q, 0, .5)), t, { pousse: 1.05 * (r / 196 > 1.5 ? 1 : 1), nf: 5, dur: 1, fend: [seg(q, .02, .2), seg(q, .1, .35), fin ? seg(t, K.tout, K.tout + .25) : 0] });
      if (D > .9) { const k = backE(seg(t, K.div + .45 + i * .04, K.div + .65 + i * .04), 2); gr(`translate(${f1(X - 150)} ${f1(Y - 142)}) scale(${f1(k * 100) / 100})`, () => { shape(E(0, 0, 68), C.cream, 4.6); ORG[i](); }); }
      if (on) { const k = backE(seg(q, 0, .2), 2), w = tw(n, 70, 900, 'BSD') + 60; gr(`translate(${f1(X)} ${Y + 196}) scale(${f1(k * 100) / 100})`, () => { shadow(R(-w / 2, -48, w, 96, 5), 8, 7, C.groundD); shape(R(-w / 2, -48, w, 96, 5), C.cream, 4.6); txt(0, 25, n, 70, { w: 900, anchor: 'middle', ls: 1.4 }); }); } }); }
}
// ---------- 5. une artère se bouche, ou elle éclate ----------
function rupture(t) {
  const gel = Math.min(t, K.eclat + .12), q = t; fillOnly(R(-60, -10, 1300, 1940), C.ground); for (let i = 0; i < 26; i++) out(`<circle cx="${f1(1100 * hash(i * 2.3))}" cy="${f1(1900 * hash(i * 5.9))}" r="${5 + 5 * hash(i)}" fill="${C.groundL}" opacity=".6"/>`);
  const h = 128; const mur = (d, y, s) => { trait(d, 46, C.ink); trait(d, 36, C.red); };
  // en bas : la rupture, comme un pneu
  const y1 = 1050, xr = 560, g = ei(seg(t, K.eclat - 1.1, K.eclat)), cas = t > K.eclat, u = t - K.eclat, bo = 120 * g * (cas ? Math.max(0, 1 - u * 3) : 1); fillOnly(`M-20 ${y1 - h}H${xr - 220}Q${xr} ${y1 - h - bo * 2.1} ${xr + 220} ${y1 - h}H1100V${y1 + h}H-20Z`, C.redD);
  for (let i = 0; i < 22; i++) { const x = (((cas ? K.eclat + (t - K.eclat) * .12 : t) * 420 + i * 66) % 1300) - 120; globule(x, y1 - 74 + 160 * hash(i * 5.7), 1.25); }
  mur(`M-40 ${y1 + h + 14}H1130`); if (!cas) mur(`M-40 ${y1 - h - 14}H${xr - 220}Q${xr} ${f1(y1 - h - 14 - bo * 2.1)} ${xr + 220} ${y1 - h - 14}H1130`); else { mur(`M-40 ${y1 - h - 14}H${xr - 220}Q${xr - 170} ${y1 - h - 60} ${xr - 150} ${y1 - h - 150}`); mur(`M1130 ${y1 - h - 14}H${xr + 220}Q${xr + 170} ${y1 - h - 60} ${xr + 160} ${y1 - h - 140}`);
    const e = eo(seg(u, 0, .28)); let d = ''; for (let j = 0; j < 26; j++) { const a = Math.PI + j / 25 * Math.PI, rr = (j % 2 ? 150 : 290) * e; d += (j ? 'L' : 'M') + f1(xr + Math.cos(a) * rr * 1.1) + ' ' + f1(y1 - h + 10 + Math.sin(a) * rr); } if (u < .4) shape(d + 'Z', C.sun, 6); for (let j = 0; j < 16; j++) { const a = Math.PI * (1.08 + .84 * hash(j * 3.1)), r = (150 + 280 * hash(j + 5)) * eo(seg(u, 0, .7)) + 10 * u; globule(xr + Math.cos(a) * r, y1 - h + Math.sin(a) * r * .95 + 30 * u, 1.3); } }
  for (const x of [150, 410]) if (!cas) fleche(x, y1 - 20, 0, .8 + .4 * P(t)); if (!cas) fleche(xr, y1 - h - bo * .5, -90, .8 + .5 * P(t) + g * .4);
  // en haut : le bouchon
  const y0 = 560, B = ss(seg(t, K.bouche - .2, K.bouche + .3)), xb = 620, b1 = 14 * P(t); 
  fillOnly(R(-20, y0 - h, xb + 20, 2 * h), C.redD); fillOnly(R(xb, y0 - h, 500, 2 * h), B > .6 ? C.redL : C.redD); for (let i = 0; i < 22; i++) { const lim = xb - 130 - (i % 7) * 62, x0 = -120 + ((K.bouche * 420 + i * 66) % 1300), x = B > .5 ? (x0 < xb ? Math.min(x0 + (t - K.bouche) * 420, lim + 5 * Math.sin(t * 9 + i)) : x0 + (t - K.bouche) * 420) : ((t * 420 + i * 66) % 1300) - 120; if (x < 1180) globule(x, y0 - 82 + 164 * hash(i * 7.7), 1.25); }
  if (B > 0) gr(`translate(${xb} ${y0}) scale(${f1(B * 100) / 100})`, () => { shape('M-104 -122Q-60 -140 0 -128Q70 -142 112 -118Q96 -60 124 0Q98 70 116 120Q50 140 0 126Q-70 140 -112 118Q-86 60 -122 0Q-92 -66 -104 -122Z', C.redD, 6); for (const [a, b, r] of [[-50, -60, 30], [40, -50, 34], [-20, 20, 36], [60, 40, 28], [-60, 74, 26], [16, 84, 24]]) shape(E(a, b, r, r * .8), C.red, 4); });
  for (const s of [-1, 1]) mur(`M-40 ${y0 + s * (h + 14 + b1)}H1130`);
  if (t > K.bouche) plaque(84, 268, 'ELLE SE BOUCHE', null, { size: 76, sh: C.groundD }); if (t > K.eclat - .1) plaque(84, 1236, 'ELLE ÉCLATE', null, { size: 76, sh: C.groundD });
}
function avc(t) {                                         // la même tête, une moitié dans le noir ; le visage tombe de l'autre côté
  fillOnly(R(-60, -10, 1300, 1940), C.ground); for (let i = 0; i < 26; i++) out(`<circle cx="${f1(1100 * hash(i * 2.3))}" cy="${f1(1900 * hash(i * 5.9))}" r="${5 + 5 * hash(i)}" fill="${C.groundL}" opacity=".6"/>`);
  const ch = ss(seg(t, K.avc + .1, K.avc + .7)); shape(R(330, 1100, 420, 1000), '#6B3F28', 6); for (const x of [440, 650]) tube([[x, 2100], [x, 1100]], 96, 10); for (let i = 0; i < 10; i++) { const y = 2000 - ((t * 420 + i * 100) % 900); globule(654, y, 1.1); globule(440, 1300 + i * 74 + 3 * Math.sin(t * 5 + i), 1.1); }
  tete(540, 800, 1.0, t, { chute: ch, eteint: (i, a) => a < -5 ? seg(t, K.noir + .05 * i, K.noir + .05 * i + .12) : 0 });
  if (t > K.avc) { const k = backE(seg(t, K.avc, K.avc + .2), 1.7); gr(`translate(540 296) scale(${f1(k * 100) / 100}) translate(-540 -296)`, () => { const w = 640; shadow(R(220, 226, w, 160, 7), 11, 9, C.groundD); shape(R(220, 226, w, 160, 7), C.red, 5); txt(540, 358, 'AVC : URGENCE', ajuste('AVC : URGENCE', 580, 140, 3), { w: 900, anchor: 'middle', ls: 3, fill: C.cream }); }); }
}
// ---------- 6. trois motos-taxis ----------
function moto(x, y, k, t, i, mal) {
  const v = t * 5.2, bob = 2.2 * Math.sin(t * 13 + i * 2), S1 = ['#7A4A30', '#6B3F28', '#95603E'][i], G = [C.teal, C.sun, C.cream][i]; gr(`translate(${f1(x)} ${f1(y)}) scale(${k})`, () => {
    for (let j = 0; j < 3; j++) { const u = (t * 1.6 + j / 3) % 1; out(`<circle cx="${f1(-190 - 90 * u)}" cy="${f1(-26 - 30 * u)}" r="${f1(8 + 16 * u)}" fill="${C.wallS}" opacity="${f1((1 - u) * 70) / 100}"/>`); }
    roue(-132, -62, 62, v); roue(140, -62, 62, v + .4); gr(`translate(0 ${f1(bob)})`, () => { line([[-132, -62], [-40, -78], [40, -78], [96, -178]], 12); line([[140, -62], [98, -196]], 14); line([[98, -196], [70, -214]], 11); shape('M-60 -110H48L66 -78Q20 -40 -40 -56Z', NOIR, 4.4); shape('M-8 -166Q50 -186 84 -150L70 -118H-6Z', [C.red, C.teal, C.red][i], 4.6); shape('M-150 -154Q-60 -168 -6 -152V-126H-140Z', C.ink, 0); line([[-150, -44], [-40, -50]], 12, MORT); shape(E(112, -160, 20), C.sunL, 4);
      const bras = [[-34, -286], [20, -240], [74, -212]]; line([[-60, -150], [18, -140], [6, -60]], 40); line([[-60, -150], [18, -140], [6, -60]], 32, NOIR); shape(R(-16, -64, 52, 20, 8), C.ink, 0);
      shape('M-100 -146Q-112 -262 -70 -306Q-34 -322 -8 -300Q12 -238 -4 -146Z', G, 4.6);
      shape(R(-52, -334, 36, 36, 8), S1, 3.6); shape(E(-30, -366, 38, 42), S1, 4.2); shape('M-82 -356Q-88 -424 -30 -426Q20 -424 18 -372L-24 -376L-34 -346Q-70 -336 -82 -356Z', C.sun, 4.6); shape(E(0, -360, 7, 7), C.ink, 0); trait('M-4 -338Q6 -332 14 -340', 4, C.ink);
      if (mal) { const p = P(t), r = 40 + 4 * p; shape(E(-54, -226, r), C.redL, 4.6); shape(E(-54, -226, r * .72), C.redD, 3.6); fleche(-54, -226, -90, .5 + .2 * p); } else { shape(E(-54, -226, 34), C.cream, 4); shape(E(-54, -226, 23 + 1.6 * P(t)), C.red, 3.4); }
      line(bras, 33); line(bras, 25, G); shape(E(76, -212, 13), S1, 3.4); }); });
}
function circulation(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.wall); const d = t * 90; for (let i = -1; i < 9; i++) { const x = i * 230 - (d % 230), n = i + Math.floor(d / 230), h = 130 + 150 * hash(n * 3.7), y = 640; shape(R(x, y - h, 200, h + 10, 4), [C.blushL, C.wallS, C.blush][((n % 3) + 3) % 3], 4.4); for (let a = 0; a < 2; a++) for (let b = 0; b < Math.floor(h / 80); b++) shape(R(x + 32 + a * 80, y - h + 28 + b * 76, 50, 44, 3), C.groundL, 3.4); }
  fillOnly(R(-60, 640, 1300, 1400), '#5B5F74'); shape(R(-60, 626, 1300, 28, 3), C.wallD, 4.4); for (const y of [900, 1156]) for (let i = -1; i < 8; i++) shape(R(i * 200 - ((t * 620) % 200), y, 110, 14, 3), C.cream, 0);
  const o = eo(seg(t, K.route - .3, K.route + .9)); [[0, 560, 880, .92], [1, 470, 1132, .98], [2, 640, 1396, 1.04]].forEach(([i, x, y, k], j) => { const X = lerp(-700 - 200 * j, x, o) + 16 * Math.sin(t * .9 + i * 2), mal = i === 1 && t > K.touche; moto(X, y, k, t, i, mal);
    if (mal) { const q = backE(seg(t, K.touche, K.touche + .22), 2); gr(`translate(${f1(X + 280)} ${y - 262}) scale(${f1(q * 100) / 100})`, () => { mano(0, 0, 92, 16.6 + .9 * P(t), { sh: '#454859' }); line([[-92, 12], [-268, 40]], 5, C.ink); });
      if (t > K.sait) { const q2 = backE(seg(t, K.sait, K.sait + .2), 2); gr(`translate(${f1(X - 210)} ${y - 356}) rotate(${f1(6 * Math.sin(t * 5))}) scale(${f1(q2 * 100) / 100})`, () => { shape('M-66 -62H66Q82 -62 82 -46V40Q82 56 66 56H40L58 92L4 56H-66Q-82 56 -82 40V-46Q-82 -62 -66 -62Z', C.cream, 4.6); txt(0, 36, '?', 116, { w: 900, anchor: 'middle', fill: C.red }); }); } } });
  const sa = t > K.sait - .1; panneau(84, 226 , 912, 214, C.red, sa ? [["LA PLUPART L'IGNORAIENT", 126], ['Villes du Cameroun · 15 470 personnes · étude de 2015', 33, 1, 600]] : [['PRESQUE 1 ADULTE SUR 3', 126], ['Villes du Cameroun · 15 470 personnes · étude de 2015', 33, 1, 600]], { sh: C.wallS, chaine: C.ink });
}
// ---------- 7. l'aiguille redescend ----------
function descente(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.ground); for (let i = 0; i < 26; i++) out(`<circle cx="${f1(1100 * hash(i * 2.3))}" cy="${f1(1900 * hash(i * 5.9))}" r="${5 + 5 * hash(i)}" fill="${C.groundL}" opacity=".6"/>`);
  let sy = 16.4; K.g.forEach(a => sy -= 1.35 * backE(seg(t, a + .05, a + .45), 1.4)); line([[540, -20], [540, 300]], 6, C.cream, 'stroke-dasharray="11 6"'); mano(540, 556, 316, lerp(sy - 3.6, sy, P(t)), { chiffres: true }); shape(R(-60, 1246, 1300, 34, 4), C.blush, 4.6);
  const A = (i, x, s, f) => { const q = pose(t, K.g[i] - .12); if (q === null) return; gr(`translate(0 ${f1(q)})`, () => { f(x); const w = tw(s, 62, 900, 'BSD') + 44; shadow(R(x - w / 2, 1304, w, 88, 5), 7, 6, C.groundD); shape(R(x - w / 2, 1304, w, 88, 5), C.cream, 4.2); txt(x, 1371, s, 62, { w: 900, anchor: 'middle', ls: 1.2 }); }); };
  A(0, 214, 'MOINS DE SEL', x => { const u = ss(seg(t, K.g[0] + .15, K.g[0] + .9)), h = lerp(172, 52, u); gr(`translate(${x} 1246)`, () => { const d = 'M-70 0L-54 -190H54L70 0Z'; fillOnly(d, '#8FA3D0'); clip(d, () => fillOnly(R(-80, -h, 160, h + 4), C.cream)); shape(d, null, 5); shape('M-58 -190Q-54 -262 0 -262Q54 -262 58 -190Z', C.teal, 5); for (const a of [-24, 0, 24]) out(`<circle cx="${a}" cy="-226" r="6" fill="${C.ink}"/>`); txt(0, -10, 'SEL', 50, { w: 900, anchor: 'middle' }); if (u > 0 && u < 1) fleche(104, -150 + 60 * u, 90, .8, C.teal); }); });
  A(1, 562, 'MARCHER', x => { const w = 13 * Math.sin(t * 7.5); gr(`translate(${x} 1246)`, () => worker(0, 0, { s: 3.7, coat: C.sun, cap: C.red, walk: w, front: [w * 2.4, 14], back: [-w * 2.4, 10] })); });
  A(2, 866, 'UN SUIVI', x => { gr(`translate(${x} 1246) rotate(-3)`, () => { shape(R(-92, -262, 184, 258, 6), C.teal, 5); shape(R(-72, -238, 144, 212, 4), C.cream, 4); txt(0, -196, 'CARNET', 38, { w: 900, anchor: 'middle' }); const pts = [[-54, -160], [-18, -136], [18, -96], [54, -66]], n = 1 + 3 * seg(t, K.g[2] + .2, K.g[2] + .8), L = lens(pts), pp = [pts[0]]; for (let i = 1; i < 4; i++) if (i <= n - 1 + .001) pp.push(pts[i]); line(pp, 8, C.red); pp.forEach(p => shape(E(p[0], p[1], 9), C.red, 3)); }); gr(`translate(${x + 92} 1222) rotate(-18)`, () => { shape(R(-40, -18, 80, 36, 18), C.cream, 4.2); fillOnly('M0 -16H22A16 16 0 0 1 22 16H0Z', C.red); line([[0, -17], [0, 17]], 3.4); }); });
  if (t > K.ctrl) { const k = backE(seg(t, K.ctrl, K.ctrl + .22), 1.8); gr(`translate(540 846) scale(${f1(k * 100) / 100}) translate(-540 -846)`, () => { const w = 600; shadow(R(240, 786, w, 118, 6), 9, 8, C.groundD); shape(R(240, 786, w, 118, 6), C.teal, 4.6); txt(540, 876, 'ÇA SE CONTRÔLE', ajuste('ÇA SE CONTRÔLE', w - 60, 96, 2), { w: 900, anchor: 'middle', ls: 2, fill: C.cream }); }); }
}
// ---------- 8. l'hôpital : on gonfle, pour mesurer ----------
const PX = [150, 410, 670, 930];
function hopital(t) {
  const z = 1 + .014 * seg(t, K.hop, 60); out(`<g transform="translate(540 790) scale(${z.toFixed(4)}) translate(-540 -790)">`);
  fillOnly(R(-600, -600, 2300, 3400), C.ground); for (let k = 0; k < 24; k++) out(`<circle cx="${(k * 173) % 1300 - 100}" cy="${(k * 97) % 190 + 6}" r="${2 + k % 3}" fill="${C.sunL}" opacity=".7"/>`);
  shape(R(30, 226, 1020, 1700), C.wallD, 4.5); shape(R(0, 196, 1080, 42, 4), C.blushD, 4); enseigne(84, 268, 'FAITES MESURER VOTRE TENSION', 'Même si vous vous sentez bien.');
  shadow(R(84, 772, 912, 236, 6), 10, 8, C.wallS); shape(R(84, 772, 912, 236, 6), C.cream, 4); shape(R(84, 968, 912, 34, 4), C.blush, 4);
  { // le bras, le brassard, la poire, le cadran
    const u = t - K.brass, gonfle = ss(seg(u, 0, 1.3)) * (1 - .9 * ss(seg(u, 1.7, 3.6))), poire = u > 0 && u < 1.35 ? Math.max(0, Math.sin(u * 14)) : 0, e = 12 * gonfle, val = u < 0 ? 2 : u < 1.5 ? lerp(2, 18, ss(u / 1.35)) : lerp(18, 11.8, ss(seg(u, 1.6, 3.2))) + (u > 1.9 ? .5 * P(t) : 0);
    clip(R(86, 774, 908, 196), () => { shape('M60 858Q190 838 330 850Q450 858 560 880L604 886Q640 880 662 896Q650 910 622 908L640 930Q626 944 596 934L548 928Q430 940 330 938Q190 946 60 936Z', '#8A5436', 4.6); shape(R(176, 832 - e, 190, 126 + 2 * e, 16), C.ground, 4.6); shape(R(196, 850 - e, 60, 90 + 2 * e, 6), C.groundL, 3.4); line([[330, 834 - e], [330, 956 + e]], 3.4, C.cream); });
    trait('M366 880Q420 800 500 812T690 846', 15, C.ink); trait('M366 880Q420 800 500 812T690 846', 8, NOIR); mano(776, 872, 88, val, { sh: C.wallS }); trait('M862 890Q890 920 912 902', 12, C.ink); shape(E(934, 888, 32 - 9 * poire, 46 - 3 * poire), NOIR, 4.4);
    if (u > 3.0) { const k = backE(seg(u, 3.0, 3.25), 2.2); shape(E(552, 836, 44 * k), C.cream, 3.6); coche(552, 836, .33 * k); } }
  PX.forEach((x, i) => { gr(`translate(${x} 1376) scale(.9)`, () => { personne(i, 0, 0, t, () => {}); visage(t, i); }); const k = backE(seg(t, K.exam + i * .22, K.exam + .28 + i * .22), 2.2); if (k > 0) { shape(E(x + 74, 1296, 40 * k), C.cream, 3.6); coche(x + 74, 1296, .3 * k); } });
  shape(R(-600, 1366, 2300, 700), C.blush, 4.2); for (let y = 1420; y < 2000; y += 74) for (let x = -560 + (y / 74 % 2 | 0) * 90; x < 1700; x += 180) out(`<path d="M${x} ${y}h150" stroke="${C.blushD}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`); shape(R(-600, 1356, 2300, 26, 4), C.blushD, 4); out('</g>');
}
// ---------- raccords et montage ----------
function file(t, a, s1, s2) { const p = u => eio(seg(u, a - .22, a + .22)), v = Math.abs(p(t + 1 / 48) - p(t - 1 / 48)) * 1180; flou(v, 0, () => { const x = p(t) * 1180; if (x < 1100) gr(`translate(${f1(-x)} 0)`, () => clip(R(-60, -10, 1200, 1940), () => s1(t))); if (x > 80) gr(`translate(${f1(1180 - x)} 0)`, () => clip(R(-60, -10, 1200, 1940), () => s2(t))); }); }
function tombe(t, a, s1, s2) { const p = u => eio(seg(u, a - .2, a + .2)), v = Math.abs(p(t + 1 / 48) - p(t - 1 / 48)) * 2000; flou(0, v, () => { const y = p(t) * 1980; if (y < 1930) gr(`translate(0 ${f1(y)})`, () => clip(R(-60, -20, 1200, 1960), () => s1(t))); if (y > 40) gr(`translate(0 ${f1(y - 1980)})`, () => clip(R(-60, -20, 1200, 1960), () => s2(t))); }); }
function regler() {
  const W = TL.words, nu = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe'), mot = (i, r) => { const w = W[i].find(w => r.test(nu(w[0]))); if (!w) throw Error('mot absent ' + i + r); return w[1]; };
  K = { quest: .25, mes: [mot('v02', /mesur/) - .2, mot('v02', /mesur/) + .22], art: mot('v02', /arter/) + .1 };
  K.sang = Math.max(FIN('v02') + .1, V('v03') - .55); K.cent = mot('v03', /cent|100/); K.pousse = mot('v04', /pousse/) - .1; K.tens = mot('v04', /tension/) - .1; K.monte = FIN('v04') + .05; K.rien = mot('v05', /rien/) - .05; K.relance = FIN('v05') + .05;
  K.gros = V('v06') - .35; K.c1 = mot('v06', /coeur/) - .05; K.c2 = mot('v06', /relach/) - .2; K.haut = mot('v07', /quator|14/) - .1;
  K.rienS = V('v08') + .1; K.vois = V('v08') - .45; K.plonge = mot('v08', /mais/) - .1; K.dur = mot('v08', /arter/); K.div = V('v09') - .5; K.org = [/cerv/, /coeur/, /yeux/, /rein/].map(r => mot('v09', r) - .08); K.tout = mot('v09', /tout/);
  K.rup = V('v10') - .45; K.bouche = mot('v10', /bouch/); K.eclat = mot('v10', /eclat/) + .28; K.noir = V('v11') - .75; K.tete = V('v11') - .95; K.avc = mot('v11', /avc|^a$|cest|c'est/);
  K.route = V('v12') - .35; K.touche = mot('v12', /trois|^3/); K.sait = mot('v13', /plupart/); K.desc = V('v14') - .4; K.g = [mot('v14', /sel/), mot('v14', /marche/), mot('v14', /suivi/)].map(x => x - .1); K.ctrl = mot('v14', /controle/) - .15; K.hop = V('v15') - .4; K.brass = V('v15') + .1; K.exam = mot('v15', /tension/) - .25;
  camA = camera([[0, 540, 790, 1], [K.mes[1] + .55, 540, 790, 1.03], [K.art + .05, RX[1], RY + 20, 1.9], [K.art + .55, RX[1], RY + 6, 2.35], [K.sang, RX[1], RY, 10]]);
  camB = camera([[K.sang, 540, 700, 9], [K.sang + .5, 540, 790, 1.02], [K.monte, 540, 790, 1.06], [V('v05') + .35, 540, TY - 40, 1], [K.gros, 540, TY - 46, 1.02]]);
}
filmer({ dur: 60, scene(t) {
  if (!K) regler(); const fil = (cam, f) => { const c = cam(t), a = cam(t - 1 / 48), b = cam(t + 1 / 48); flou(Math.abs(b.x - a.x) * c.z, Math.abs(b.y - a.y) * c.z, () => f(t)); };
  const B = u => fil(camB, corps2), S = [[K.gros, B, chiffres, tombe], [K.vois, chiffres, silence, file], [K.rup, silence, rupture, file], [K.tete, rupture, avc, tombe], [K.route, avc, circulation, file], [K.desc, circulation, descente, tombe], [K.hop, descente, hopital, file]];
  if (t < K.sang) return fil(camA, atelier1); for (const [a, s1, s2, r] of S) { if (t < a - .22) return s1(t); if (t < a + .22) return r(t, a, s1, s2); } hopital(t);
} });
