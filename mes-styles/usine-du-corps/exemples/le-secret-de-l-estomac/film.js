// LE SECRET DE L'ESTOMAC · 60 s. Ocre = la nourriture, jaune pâle = l'acide, turquoise = le mucus qui protège, vermillon = le sang et le danger, bleu pâle = l'eau.
// V(id) = début de la réplique, FIN(id) = fin.
const V = i => TL.voice.find(v => v.id === i).t, FIN = i => { const v = TL.voice.find(v => v.id === i); return v.t + v.dur; };
const NOIR = '#2A2D3E', MORT = '#8B93A8', CHAIR = '#D98F72', CHAIRD = '#B9694F', ACIDE = C.sunL; let K, camA, camB;
const trait = (d, w, col, x = '') => out(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`);
const gr = (tf, f, x = '') => { out(`<g transform="${tf}" ${x}>`); f(); out('</g>'); };
const clip = (d, f) => { const id = 'cl' + (UID++); out(`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`); f(); out('</g>'); };
const pose = (t, a, d = .16) => { const u = t - a; return u < 0 ? null : u < d ? -700 * (1 - ei(u / d)) : -16 * Math.exp(-(u - d) * 9) * Math.abs(Math.sin((u - d) * 16)); };
const saute = (t, a, x, y, f, d = .22) => { const k = backE(seg(t, a, a + d), 1.9); if (k > 0) gr(`translate(${f1(x)} ${f1(y)}) scale(${f1(k * 100) / 100})`, f); };
const semis = (x0 = 0) => { for (let i = 0; i < 26; i++) out(`<circle cx="${f1(x0 + 1100 * hash(i * 2.3))}" cy="${f1(1900 * hash(i * 5.9))}" r="${5 + 5 * hash(i)}" fill="${C.groundL}" opacity=".6"/>`); };
function panneau(x, y, w, h, col, lignes, o = {}) {
  if (!o.libre) for (const q of [x + w * .14, x + w * .86]) line([[q, y - 1400], [q, y]], 5, o.chaine || C.cream, 'stroke-dasharray="11 6"');
  shadow(R(x, y, w, h, 7), 11, 9, o.sh || C.groundD); shape(R(x, y, w, h, 7), o.fond || C.cream, 4.6); if (col) fillOnly(R(x + 16, y + 16, 22, h - 32), col); const dx = col ? 22 : 0; let yy = y;
  const T = lignes.map(([s, m, f, g]) => [s, f ? m : ajuste(s, w - 70 - dx * 2, m, 2), f, g]), S0 = T.reduce((a, l) => a + l[1] * (l[2] ? 1.3 : 1.02), 0); yy += (h - S0) / 2;
  for (const [s, m, f, g] of T) { yy += m * (f ? 1.3 : 1.02); txt(x + w / 2 + dx, yy - m * (f ? .32 : .14), s, m, f ? { fam: FONT.sans, w: g || 700, anchor: 'middle' } : { w: 900, anchor: 'middle', ls: 2, fill: o.encre || C.ink }); }
}
const fleche = (x, y, a, k, col = C.sun) => gr(`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${f1(k * 100) / 100})`, () => shape('M-52 -17H4V-42L54 0L4 42V17H-52Z', col, 4.6));
// ---------- objets ----------
function morceau(x, y, r, a = 0, i = 0) {                 // un morceau de viande grillée : l'ocre du repas, deux marques de grill
  gr(`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`, () => { const q = r * (1 + .1 * hash(i)); shape(`M${f1(-q)} ${f1(-q * .5)}Q${f1(-q * .8)} ${f1(-q)} ${f1(-q * .1)} ${f1(-q * .9)}Q${f1(q * .9)} ${f1(-q * .95)} ${f1(q)} ${f1(-q * .2)}Q${f1(q * 1.02)} ${f1(q * .8)} ${f1(q * .3)} ${f1(q * .92)}Q${f1(-q * .7)} ${f1(q * 1.02)} ${f1(-q)} ${f1(q * .4)}Z`, C.sun, Math.max(2.4, Math.min(5, r * .1))); if (r > 13) { trait(`M${f1(-q * .5)} ${f1(-q * .5)}L${f1(q * .2)} ${f1(q * .55)}M${f1(-q * .02)} ${f1(-q * .6)}L${f1(q * .6)} ${f1(q * .3)}`, r * .13, C.blushD); } });
}
function brochette(x, y, a, k, n = 4) { gr(`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${k})`, () => { line([[-190, 0], [190, 0]], 9); line([[-190, 0], [190, 0]], 4, C.wallS); for (let i = 0; i < n; i++) morceau(-96 + i * 64, 0, 33, i * 90 + 8 * hash(i), i); }); }
const EST = 'M486 -60V120C486 230 470 330 360 400C300 436 230 448 150 462Q96 500 150 540C330 580 470 700 640 690C860 676 960 480 940 250C930 110 850 20 740 20C670 20 620 50 594 90V-60Z';
function estomac(t, o = {}) {                             // l'estomac ouvert, dans son repère : 120..940 sur -60..690 ; la paroi ondule
  const e = 'M486 -60V120C486 230 470 330 360 400C300 436 230 448 150 462Q96 500 150 540C330 580 470 700 640 690C860 676 960 480 940 250C930 110 850 20 740 20C670 20 620 50 594 90V-60', b = o.brasse || 0, niv = o.niv === undefined ? 300 : o.niv;
  trait(e, 86, C.ink); trait(e, 74, CHAIR); fillOnly(EST, C.blushL); if (o.mucus) trait(e, 74, CHAIR);
  clip(EST, () => { const w = i => 14 * Math.sin(t * 5 + i * 1.3) * (1 + b); let d = `M60 ${f1(niv + w(0))}`; for (let i = 1; i <= 8; i++) d += `Q${60 + i * 112 - 56} ${f1(niv + w(i) - 20)} ${60 + i * 112} ${f1(niv + w(i + .5))}`; fillOnly(d + 'V760H60Z', ACIDE); trait(d, 7, C.sun);
    for (let i = 0; i < 12; i++) { const u = (t * .5 + hash(i * 3.3)) % 1; out(`<circle cx="${f1(330 + 560 * hash(i * 1.7))}" cy="${f1(680 - (680 - niv - 20) * u)}" r="${f1(6 + 9 * hash(i))}" fill="none" stroke="${C.sun}" stroke-width="4"/>`); }
    if (o.dedans) o.dedans(); });
  trait(e, 12, CHAIRD, 'opacity=".55"'); if (o.mucus) trait(e, 26, C.teal, `opacity="${f1(o.mucus * 100) / 100}"`);
}
function visage(t, i, o = {}) {                           // o.b = bouche ouverte 0..1, o.mal = grimace 0..1
  const y = -262 + Math.sin(t * 2 + i * 1.7) * 2.2 * (o.fixe ? 0 : 1), cl = Math.sin(t * 1.7 + i) > .985, m = o.mal || 0; for (const s of [-1, 1]) { if (m > .5) { trait(`M${s * 22 - 10} ${f1(y - 4 * s * s)}L${s * 22 + 10} ${f1(y + 2)}`, 5, C.ink); trait(`M${s * 34} ${f1(y - 20)}L${s * 12} ${f1(y - 13)}`, 5, C.ink); } else { shape(E(s * 22, y, 11, cl ? 1.5 : 9), C.cream, 2.4); if (!cl) shape(E(s * 22, y, 4.8), C.ink, 0); } }
  if (o.b > .05) { shape(E(0, y + 38, 13 + 12 * o.b, 3 + 22 * o.b), '#5A1712', 3); fillOnly(E(0, y + 38 + 12 * o.b, 9 + 8 * o.b, 8 * o.b), CHAIR); } else trait(m > .5 ? `M-16 ${f1(y + 40)}Q0 ${f1(y + 26)} 16 ${f1(y + 40)}` : `M-16 ${f1(y + 27)}Q0 ${f1(y + 42)} 16 ${f1(y + 27)}`, 4.4, C.ink);
}
function bacterie(x, y, k, t, a = 0) {                    // Helicobacter pylori : une spirale et ses flagelles
  gr(`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${f1(k * 100) / 100})`, () => { for (let j = 0; j < 4; j++) { let d = 'M62 0'; for (let i = 1; i <= 6; i++) d += `L${62 + i * 13} ${f1((j - 1.5) * i * 4.4 + 7 * Math.sin(i * 1.5 - t * 22 + j))}`; trait(d, 5, C.ink); } let d = ''; for (let i = 0; i <= 22; i++) d += (i ? 'L' : 'M') + f1(-66 + i * 6) + ' ' + f1(15 * Math.sin(i * .62 - t * 9)); trait(d, 42, C.ink); trait(d, 32, C.red); trait(d, 7, C.redL, 'transform="translate(0 -7)"'); });
}
const macon = (x, y, s, t, i, o = {}) => { const w = o.arret ? 0 : Math.sin(t * 7 + i * 2); worker(x, y, { s, cap: C.sun, flip: o.flip, lean: 3 * w, front: [128 + 26 * w, -34 - 20 * w], back: [30, 8] }); };
// ---------- 1. le grill, le soir, et l'énigme ----------
function etoffe(x, y, w, h) { shadow(R(x, y, w, h, 7), 10, 8, C.groundD); shape(R(x, y, w, h, 7), C.cream, 4.6); }
function atelier1(t) {
  const c = camA(t); objectif(c); out(versEcran(c)); fillOnly(R(-3000, -3000, 7000, 7000), C.ground);
  if (c.z < 5) {
    for (let k = 0; k < 40; k++) out(`<circle cx="${(k * 173) % 1300 - 100}" cy="${(k * 97) % 900 - 60}" r="${2 + k % 3}" fill="${C.sunL}" opacity="${f1((.45 + .35 * Math.sin(t * 2 + k)) * 100) / 100}"/>`);
    let d = 'M-80 60'; for (let i = 0; i < 6; i++) d += `Q${i * 230 + 35} 200 ${i * 230 + 150} 90`; trait(d, 5, C.ink); for (let i = 0; i < 6; i++) { const x = i * 230 + 36, y = 142; fillOnly(E(x, y + 20, 34), C.sunL, 'opacity=".25"'); shape(E(x, y + 18, 15), C.sun, 3.4); }
    fillOnly(R(-3000, 1236, 7000, 3000), C.blush); line([[-3000, 1236], [4000, 1236]], 4.6); for (let i = 0; i < 30; i++) out(`<path d="M${hash(i) * 1300 - 100} ${1262 + hash(i + 40) * 640}h${20 + hash(i + 9) * 44}" stroke="${C.blushD}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`);
    panneau(118, 232, 844, 140, C.sun, [["LE SECRET DE L'ESTOMAC", 128]]);
    // deux cartes : l'estomac, la viande ; la flèche, puis la flèche qui revient sur lui-même
    const sw = i => 1.2 * Math.sin(t * 1.7 + i * 1.4); [[104, 'ESTOMAC'], [616, 'VIANDE']].forEach(([x, s], i) => gr(`rotate(${f1(sw(i))} ${x + 180} 372)`, () => { for (const q of [x + 50, x + 310]) line([[q, 372], [q, 432]], 5, C.cream, 'stroke-dasharray="11 6"'); etoffe(x, 432, 360, 350); txt(x + 180, 762, s, 76, { w: 900, anchor: 'middle', ls: 2 }); if (!i) gr(`translate(${x + 22} 472) scale(.3)`, () => estomac(t)); else { for (const [a, b, r, q] of [[118, 540, 54, 8], [232, 560, 60, 70], [172, 632, 50, 130]]) morceau(x + a, b + 6, r, q, a); } }));
    if (t < K.lui) saute(t, K.dig, 540, 590, () => fleche(0, 0, 0, 1.25 + .08 * Math.sin(t * 9), C.sun)); else { const u = eo(seg(t, K.lui, K.lui + .3)); const a = 2 * Math.PI * .8 * u; let q = ''; for (let i = 0; i <= 24; i++) { const b = -.5 + a * i / 24; q += (i ? 'L' : 'M') + f1(540 - 34 + Math.cos(b) * 62) + ' ' + f1(592 + Math.sin(b) * 74); } trait(q, 34, C.ink); trait(q, 24, C.red); const b = -.5 + a; if (u > .5) gr(`translate(${f1(506 + Math.cos(b) * 62)} ${f1(592 + Math.sin(b) * 74)}) rotate(${f1(b * 180 / Math.PI + 96)})`, () => shape('M-12 -34L46 0L-12 34Z', C.red, 4.6)); }
    if (t > K.quest) { const y = lerp(-300, 826, Math.min(1.03, bounce(t - K.quest))); panneau(104, y, 872, 128, C.red, [['POURQUOI PAS LUI-MÊME ?', 104]], { libre: true }); }
    // le grill
    for (const x of [130, 540]) line([[x, 1180], [x + (x < 300 ? -30 : 30), 1376]], 15); shape('M78 1120H592Q586 1246 470 1246H200Q84 1246 78 1120Z', NOIR, 5); for (let i = 0; i < 12; i++) { const q = .5 + .5 * Math.sin(t * 5 + i * 2.1); shape(E(114 + i * 40, 1116, 22, 15), q > .5 ? C.red : C.sun, 3); } shape(R(60, 1092, 550, 16, 5), MORT, 4);
    for (let i = 0; i < 3; i++) { const j = i === 2 && t > K.prend; if (!j) brochette(190 + i * 146, 1068, -62, .62, 3); }
    for (let i = 0; i < 7; i++) { const u = (t * .32 + i / 7) % 1, x = 150 + i * 62 + 26 * Math.sin(u * 7 + i); out(`<circle cx="${f1(x)}" cy="${f1(1050 - 190 * u)}" r="${f1(9 + 26 * u)}" fill="${C.wallS}" opacity="${f1((1 - u) * 42) / 100}"/>`); }
    for (let i = 0; i < 10; i++) { const u = (t * .9 + hash(i * 3)) % 1; fillOnly(E(120 + 440 * hash(i) + 14 * Math.sin(u * 9), 1100 - 200 * u, 4), C.sun, `opacity="${f1((1 - u) * 100) / 100}"`); }
  }
  const b = seg(t, K.croque - .35, K.croque + .1); gr('translate(800 1400) scale(1.22)', () => { personne(0, 0, 0, t, () => {}); visage(t, 0, { b, fixe: b > 0 }); });
  if (c.z < 6) { const u = eio(seg(t, K.prend, K.croque)), x = lerp(690, 776, u), y = lerp(1270, 1136, u); if (t > K.prend) brochette(x - 40 * (1 - u), y, lerp(-70, -9, u), .62, 3); else brochette(660, 1262, -70, .62, 3); }
  if (t < K.prend) { shape(E(672, 1330, 22), '#7A4A30', 4.4); } else { const u = eio(seg(t, K.prend, K.croque)); shape(E(lerp(660, 656, u), lerp(1330, 1156, u), 22), '#7A4A30', 4.4); }
  out('</g>'); KS = 1; ZL = 1; if (c.z > 5) fillOnly(R(-10, -10, 1100, 1940), '#5A1712', `opacity="${f1(seg(c.z, 7, 12) * 100) / 100}"`);
}
// ---------- 2. la bouche ----------
function bouche(t) {
  fillOnly(R(-60, -10, 1300, 1940), '#5A1712'); const T = t - K.bouche, H = .52, ph = ((t - K.broie) / H) % 1, m = t < K.broie ? .9 : t > K.oeso - .1 ? .9 : .5 + .5 * Math.cos(2 * Math.PI * ph), dy = 190 * m, n = Math.max(0, Math.floor((t - K.broie) / H + .5)), k = Math.min(1 + n * 2, 9);
  shape('M-80 -40H1160V420Q540 250 -80 420Z', C.redL, 6); for (let i = 0; i < 5; i++) trait(`M${120 + i * 40} ${150 + i * 34}Q540 ${70 + i * 34} ${960 - i * 40} ${150 + i * 34}`, 7, C.red, 'opacity=".45"');
  shape(`M-80 2000H1160V1080Q880 ${f1(930 + dy * .5)} 540 ${f1(940 + dy * .5)}Q200 ${f1(930 + dy * .5)} -80 1080Z`, CHAIR, 6); trait(`M540 ${f1(990 + dy * .5)}V1700`, 9, CHAIRD);
  // la bouchée, puis ses morceaux
  for (let i = 0; i < k; i++) { const a = i * 2.4, r = k === 1 ? 0 : 60 + 26 * Math.sqrt(i) * 1.8, s = [0, 150, 0, 84, 0, 66, 0, 54, 0, 46][k] || 46; morceau(540 + Math.cos(a) * r * 1.8, 715 + dy * .32 + Math.sin(a) * r * .5, s, i * 47 + n * 24, i); }
  const dent = (x, y, w, h, bas) => { shape(bas ? `M${x} ${y + h}V${y + 26}Q${x} ${y} ${x + w * .25} ${y}Q${x + w * .5} ${y + 20} ${x + w * .75} ${y}Q${x + w} ${y} ${x + w} ${y + 26}V${y + h}Z` : `M${x} ${y - h}V${y - 26}Q${x} ${y} ${x + w * .25} ${y}Q${x + w * .5} ${y - 20} ${x + w * .75} ${y}Q${x + w} ${y} ${x + w} ${y - 26}V${y - h}Z`, C.cream, 5); };
  for (let i = -1; i < 8; i++) { const x = i * 152 + 10, c = Math.abs(i - 3) * 16; dent(x, 640 - c - dy * .35, 146, 300, false); dent(x, 780 + c * .7 + dy, 146, 300, true); }
  shape(`M-80 ${f1(330 - dy * .35)}Q540 ${f1(440 - dy * .35)} 1160 ${f1(330 - dy * .35)}V-40H-80Z`, C.red, 6); shape(`M-80 ${f1(1130 + dy)}Q540 ${f1(990 + dy)} 1160 ${f1(1130 + dy)}V2000H-80Z`, C.red, 6);
  if (t > K.sal - .1) for (let i = 0; i < 16; i++) { const u = ((t - K.sal) * 1.5 + hash(i * 3.1)) % 1; if (t - K.sal < hash(i) * .3) continue; const x = i % 2 ? 60 + 330 * hash(i) : 700 + 330 * hash(i), y = 360 + 460 * u; shape(`M${f1(x)} ${f1(y - 34)}Q${f1(x + 24)} ${f1(y)} ${f1(x)} ${f1(y + 16)}Q${f1(x - 24)} ${f1(y)} ${f1(x)} ${f1(y - 34)}Z`, C.eau, 3.6); }
  if (T > .3) plaque(84, 268, 'LA BOUCHE', null, { n: 1, size: 82, sh: '#3B0E0A' }); if (t > K.sal) saute(t, K.sal, 790, 1270, () => legende(-170, -34, 'LA SALIVE', C.eau, 62));
}
// ---------- 3. de l'oesophage à l'estomac ----------
const OY = -2300;
function corps3(t) {
  const c = camB(t); objectif(c); out(versEcran(c)); fillOnly(R(-3000, -5000, 7000, 9000), C.ground); for (let i = 0; i < 80; i++) { const x = -200 + 1500 * hash(i * 2.3), y = -3300 + 4900 * hash(i * 5.9); if (inV(x, y, 40, 40)) out(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${5 + 5 * hash(i)}" fill="${C.groundL}" opacity=".6"/>`); }
  const yb = steps([[K.oeso - .3, OY - 200], [K.vague, OY + 500], [K.chute, -80]], t, ss), dans = t > K.chute;
  // le tube : la paroi se serre juste au-dessus de la bouchée
  let tubeO = null, repas = null; if (c.y < 700) { const N = 90, ser = y => { const u = (y - (yb - 190)) / 90, v = (y - yb) / 130; return 54 - 44 * Math.exp(-u * u) + (dans ? 0 : 26 * Math.exp(-v * v)); }; const g = [], d = []; for (let i = 0; i <= N; i++) { const y = OY - 900 + (2300 + 900 - 40) * i / N; g.push([540 - ser(y), y]); d.push([540 + ser(y), y]); }
    const G = PL(g), D = PL(d.slice().reverse()), but = 'style="stroke-linecap:butt"'; tubeO = () => { for (const [w, col] of [[86, C.ink], [74, CHAIR]]) for (const q of [G, PL(d)]) trait(q, w, col, but); fillOnly(G + 'L' + D.slice(1) + 'Z', C.blushL); for (const q of [G, PL(d)]) trait(q, 12, CHAIRD, but.replace('butt"', 'butt" opacity=".55"')); };
    repas = () => { if (dans) return; for (let i = 0; i < 6; i++) { const a = i * 1.05; morceau(540 + Math.cos(a) * 26, yb + Math.sin(a) * 44, 30, i * 50 + t * 60, i); } for (const s of [-1, 1]) { fleche(540 + s * 176, yb - 190, s > 0 ? 180 : 0, 1.05, C.cream); } }; }
  if (inV(100, -60, 900, 760)) { const br = seg(t, K.bain - .2, K.bain + .3), z = 1 + .012 * Math.sin(t * 4); gr(`translate(540 340) scale(${f1(z * 1000) / 1000} ${f1((2 - z) * 1000) / 1000}) translate(-540 -340)`, () => estomac(t, { niv: lerp(400, 250, br), brasse: br, mucus: t > K.push ? seg(t, K.push, K.push + .3) : 0, dedans: () => { const fond = seg(t, K.bain, K.push); for (let i = 0; i < 16; i++) { const a = i * 2.4 + t * 2.2 * (i % 2 ? 1 : .7), r = 60 + 52 * Math.sqrt(i), q = seg(t, K.chute + i * .02, K.chute + .5 + i * .02), x = 660 + Math.cos(a) * r * 1.0, y = 440 + Math.sin(a) * r * .62; if (q > 0) morceau(lerp(540, x, eo(q)), lerp(-40, y, eo(q)), lerp(36, 15, fond), a * 60, i); } } }));
    if (tubeO) { tubeO(); repas(); tubeO = null; }
    if (t > K.bain) for (const [x, y, a] of [[1010, 330, 100], [420, 760, 200], [250, 330, -40]]) { const q = .5 + .5 * Math.sin(t * 4 + x); fleche(x + 10 * q, y, a, .9 + .2 * q, C.cream); }
    if (t > K.bain && t < K.push) saute(t, K.bain, 640, 850, () => legende(-150, -40, "L'ACIDE", ACIDE, 72)); }
  if (tubeO) { tubeO(); repas(); }
  if (c.y < -600) plaque(84, c.y - 790 + 268, "L'ŒSOPHAGE", null, { n: 2, size: 82, sh: C.groundD });
  out('</g>'); KS = 1; ZL = 1; if (t > V('v05') - .1 && c.z < 1.6) plaque(84, 268 - 0, "L'ESTOMAC", null, { n: 3, size: 82, sh: C.groundD });
  const q = seg(c.z, 4.5, 8); if (q > 0) fillOnly(R(-10, -10, 1100, 1940), ACIDE, `opacity="${f1(q * 100) / 100}"`);
}
// ---------- 4. la paroi : l'acide, le mucus, la chair, les maçons ----------
const YM = 700, HM = 118, XT = 560;
function paroi(t, o = {}) {                               // o.trou = largeur du trou 0..1, o.creux = profondeur de l'ulcère 0..1
  const tr_ = o.trou || 0, cr = o.creux || 0, w = 175 * tr_, arr = o.arret; fillOnly(R(-60, -10, 1300, 1940), ACIDE);
  for (let i = 0; i < 18; i++) { const u = (t * .35 + hash(i * 3.3)) % 1; out(`<circle cx="${f1(1080 * hash(i * 1.7))}" cy="${f1(YM - 30 - 640 * u)}" r="${f1(8 + 16 * hash(i))}" fill="none" stroke="${C.sun}" stroke-width="5" opacity="${f1((1 - u) * 90) / 100}"/>`); }
  for (let i = 0; i < 7; i++) morceau(100 + i * 150 + 40 * Math.sin(t * .8 + i), 480 + 70 * Math.sin(t * 1.1 + i * 2), 24 + 8 * hash(i), t * 40 + i * 50, i);
  // la galerie des maçons, sous les cellules
  fillOnly(R(-60, 1010, 1300, 1000), C.ground); shape(R(-60, 1010, 1300, 252), C.wall, 4.6); shape(R(-60, 1246, 1300, 30, 3), C.blush, 4.6); tube([[-60, 1330], [1160, 1330]], 72, 10); for (let i = 0; i < 14; i++) globule(((t * 190 + i * 94) % 1300) - 110, 1330 + 10 * Math.sin(i * 2), .9);
  // la chair : des cellules en colonnes
  const cw = 108; for (let i = -1; i < 11; i++) { const x = i * cw - 20, dx = Math.abs(x + cw / 2 - XT), en = 0, y = YM + HM - 8 + 230 * en; if (y > 1000) continue; shape(R(x, y, cw - 4, 1010 - y, 14), en > .05 ? C.red : CHAIR, 4.6); if (y < 900) shape(E(x + cw / 2 - 2, Math.max(y + 60, 930), 20, 24), en > .05 ? C.redD : CHAIRD, 3.4);
    if (!arr && !(tr_ && dx < 260)) { for (let j = 0; j < 2; j++) { const u = (t * .9 + j / 2 + hash(i + 3)) % 1; fillOnly(E(x + cw / 2 - 2, lerp(1000, YM + HM - 10, u), 13, 15), C.teal); } } }
  // le mucus
  const top = x => YM + 9 * Math.sin(x / 90 + t * 2.2); const bande = (a, b, rg, rd) => { if (b - a < 10) return; let d = `M${f1(a)} ${YM + HM}`; d += rg ? `Q${f1(a - 34)} ${YM + HM * .5} ${f1(a + 16)} ${f1(top(a))}` : `L${f1(a)} ${f1(top(a))}`; for (let x = a + 40; x < b - 20; x += 40) d += `L${f1(x)} ${f1(top(x))}`; d += rd ? `L${f1(b - 16)} ${f1(top(b))}Q${f1(b + 34)} ${YM + HM * .5} ${f1(b)} ${YM + HM}` : `L${f1(b)} ${f1(top(b))}L${f1(b)} ${YM + HM}`; shape(d + 'Z', C.teal, 5); for (let x = Math.ceil(a / 120) * 120 + 30; x < b - 90; x += 120) trait(`M${x} ${f1(top(x) + 34)}q24 -14 54 0`, 8, C.tealL); };
  if (w > 4) { bande(-60, XT - w, false, true); bande(XT + w, 1160, true, false); } else bande(-60, 1160);
  // l'acide tombe : il rebondit, ou il entre
  for (let i = 0; i < 9; i++) { const P0 = 1.05, u = ((t + i * .37) % P0) / P0, n = Math.floor((t + i * .37) / P0), x0 = (90 + i * 118 + 60 * hash(n * 3 + i)) % 1060, x = o.vise && i % 2 === 0 ? lerp(x0, XT + (hash(n + i) - .5) * w, ss(u * 1.8)) : x0, entre = w > 60 && Math.abs(x - XT) < w * .85, yl = entre ? YM + HM + 200 * cr : YM - 16, q = u / .62; if (q < 1) { const y = lerp(400, yl, q * q); shape(`M${f1(x)} ${f1(y - 40)}Q${f1(x + 28)} ${f1(y)} ${f1(x)} ${f1(y + 18)}Q${f1(x - 28)} ${f1(y)} ${f1(x)} ${f1(y - 40)}Z`, C.sun, 4); } else { const v = (u - .62) / .38; for (const s of [-1, 0, 1]) fillOnly(E(x + s * 46 * v, yl - (entre ? 26 : 74) * Math.sin(Math.PI * v), 8 * (1 - v) + 3), entre ? C.red : C.sun); } }
  if (o.gens) o.gens();
}
function secret(t) {
  paroi(t, { gens: () => { [[190, 0], [540, 1], [890, 0]].forEach(([x, f], i) => { macon(x, 1246, 2.35, t, i, { flip: f }); shape(`M${x + (f ? 70 : -104)} 1246v-46h40v46Z`, C.teal, 4); }); } }); if (t > K.muc - .1) { const y = lerp(-300, 236, Math.min(1.04, bounce(t - K.muc + .1))); panneau(112, y, 856, 186, C.teal, [['LE MUCUS', 134], ["il protège l'estomac de son propre acide", 36, 1, 600]], { sh: C.sun, chaine: C.ink }); }
}
function panne(t) {
  const tr_ = .42 * ss(seg(t, K.troue, K.troue + .5)) + .28 * ss(seg(t, K.bact + .1, K.bact + .9)) + .3 * ss(seg(t, K.anti + .3, K.anti + 1.1)), cr = .28 * ss(seg(t, K.creux, K.creux + 1)) + .72 * ss(seg(t, K.att, K.ulc)), stop = t > K.anti + .2;
  const s = t > K.att ? 5 * Math.sin(t * 62) * Math.exp(-(t - K.att) * 3) : 0; gr(`translate(${f1(s)} ${f1(s * .5)})`, () => paroi(t, { trou: tr_, creux: cr, arret: stop, vise: t > K.anti + .8, gens: () => { [[170, 0], [910, 1]].forEach(([x, f], i) => macon(x, 1246, 2.35, t, i, { flip: f, arret: stop }));
    if (cr > .02) { const yh = YM + HM - 6, lw = 60 + 128 * cr, pr = 176 * cr, d = `M${f1(XT - lw)} ${yh}Q${f1(XT - lw * .86)} ${f1(yh + pr)} ${XT} ${f1(yh + pr)}Q${f1(XT + lw * .86)} ${f1(yh + pr)} ${f1(XT + lw)} ${yh}`; trait(d, 48, C.ink); trait(d, 38, C.red); trait(d, 12, C.redD); fillOnly(d + 'Z', ACIDE); fillOnly(R(XT - lw + 5, yh - 16, 2 * lw - 10, 18), ACIDE); for (let i = 0; i < 9; i++) { const u = (t * .9 + i / 9) % 1, x = XT + (hash(i * 3) - .5) * lw * 1.5; shape(E(x, yh + pr * .8 - (pr + 60) * u, 12 * (1 - u) + 4), C.red, 2.6); } for (let i = 0; i < 4; i++) { const u = (t * 1.4 + i / 4) % 1; shape(E(XT + (i - 1.5) * lw * .45, yh + pr * .75 * u, 9, 13), C.sun, 3); } }
    if (t > K.bact - .1) { const u = eo(seg(t, K.bact - .1, K.bact + .4)); for (let i = 0; i < 3; i++) bacterie(lerp(-160, XT - 175 * tr_ - 46 - i * 104, u) + 7 * Math.sin(t * 9 + i), YM + 34 + i * 18 - (i === 1 ? 74 : 0), 1.02, t + i * .4, 180 + (i - 1) * 16); }
    if (t > K.anti) { const u = seg(t, K.anti, K.anti + .32), y = lerp(-100, YM + 8, ei(u)), f = 1 - .82 * seg(t, K.anti + .35, K.att); gr(`translate(${XT + 175 * tr_ + 62} ${f1(y)}) rotate(${f1(-20 + 30 * u)}) scale(${f1(f * 100) / 100})`, () => { shape(E(0, 0, 74, 50), C.cream, 5); trait('M-58 0H58', 7, C.wallS); }); for (let i = 0; i < 8; i++) { const v = (t * 1.2 + i / 8) % 1; if (u >= 1 && f > .2) fillOnly(E(XT + 175 * tr_ + 62 + (i - 4) * 22, YM + 60 * v, 8 * (1 - v) + 2), C.cream); } } } }));
  if (t > K.bact && t < K.att - .3) saute(t, K.bact, 250, 312, () => { legende(-166, -40, 'UNE BACTÉRIE', C.red, 62); }); if (t > K.anti && t < K.att - .3) saute(t, K.anti, 480, 432, () => { legende(-396, -40, 'ANTI-INFLAMMATOIRES SANS AVIS', C.cream, 62); });
  if (t > K.ulc) saute(t, K.ulc, 540, 330, () => { shadow(R(-330, -92, 660, 184, 7), 11, 9, C.sun); shape(R(-330, -92, 660, 184, 7), C.red, 5); txt(0, 62, "L'ULCÈRE", ajuste("L'ULCÈRE", 570, 146, 3), { w: 900, anchor: 'middle', ls: 3, fill: C.cream }); });
}
// ---------- 5. l'intestin : tout est découpé ----------
function intestin(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.ground); semis(); const T = [[-80, 660], [860, 660], [940, 740], [940, 960], [860, 1040], [-120, 1040]], pts = []; for (let i = 0; i < 5; i++) { const [a, b] = [T[i], T[i + 1]]; for (let j = 0; j < 10; j++) pts.push([lerp(a[0], b[0], j / 10), lerp(a[1], b[1], j / 10)]); } pts.push(T[5]); const L = lens(pts), D = 'M-80 660H820Q940 660 940 780V920Q940 1040 820 1040H-120';
  for (const [w, c] of [[238, C.ink], [226, CHAIR], [176, CHAIRD], [168, C.blushL]]) trait(D, w, c); trait(D, 196, CHAIRD, 'stroke-dasharray="6 26" opacity=".35" style="stroke-linecap:butt"'); trait(D, 160, C.blushL);
  // les tuyères de la bile et du pancréas
  [[330, 'BILE', C.teal, K.bile], [700, 'PANCRÉAS', C.cream, K.panc]].forEach(([x, s, col, a], i) => { const q = pose(t, a - .15); if (q === null) return; gr(`translate(0 ${f1(q)})`, () => { shape(R(x - 26, 440, 52, 106), MORT, 4.6); shape(R(x - 42, 526, 84, 34, 5), NOIR, 4.4); const w = tw(s, 72, 900, 'BSD') + 64; shadow(R(x - w / 2, 408, w, 100, 6), 8, 7, C.groundD); shape(R(x - w / 2, 408, w, 100, 6), C.cream, 4.6); fillOnly(R(x - w / 2 + 12, 420, w - 24, 12, 3), col === C.cream ? C.sun : col); txt(x, 491, s, 70, { w: 900, anchor: 'middle', ls: 1.5 }); }); if (t > a + .05) for (let j = 0; j < 6; j++) { const u = (t * 2.2 + j / 6) % 1; shape(E(x + (hash(j) - .5) * 40, 572 + 150 * u, 11, 15), col, 3); } });
  const pas = 150, v = t * 250; for (let i = 0; i < 20; i++) { const s = (v + i * pas) % (20 * pas) - 100; if (s < 0 || s > L[L.length - 1]) continue; const [x, y] = along(pts, L, s), n = (t > K.bile && s > 410 ? 1 : 0) + (t > K.panc && s > 780 ? 1 : 0); if (n === 0) morceau(x, y, 46, i * 40, i); else if (n === 1) for (let j = 0; j < 4; j++) morceau(x + (j % 2 ? 27 : -27), y + (j < 2 ? -25 : 25), 21, j * 80, j); else for (let j = 0; j < 12; j++) { const a = j * 2.4, r = 14 * Math.sqrt(j + .4); fillOnly(E(x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r, 8), C.sun); } }
  plaque(84, 256, "L'INTESTIN", null, { n: 4, size: 78, sh: C.groundD }); if (t > K.fin) saute(t, K.fin, 540, 1244, () => { panneau(-300, -62, 600, 124, C.sun, [['TRÈS, TRÈS FIN', 104]], { libre: true }); });
}
// ---------- 6. plan signature : la paroi dépliée comme un pagne ----------
function pagne(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.wall); fillOnly(R(-60, 1230, 1300, 800), C.blush); line([[-60, 1230], [1240, 1230]], 4.6); for (let i = 0; i < 24; i++) out(`<path d="M${hash(i) * 1300 - 100} ${1256 + hash(i + 40) * 640}h${20 + hash(i + 9) * 44}" stroke="${C.blushD}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`);
  const u = eio(seg(t, K.depl, K.depl + 1.25)), N = 16, W = lerp(236, 912, u), x0 = 540 - W / 2, bw = W / N, h = 760, y0 = 400, pl = (1 - u) * 30, dy = i => (i % 2 ? pl : 0) + 5 * Math.sin(t * 2.4 + i * .7) * (1 - .4 * u); line([[x0 - 26, y0 - 6], [x0 + W + 26, y0 - 6]], 20); line([[x0 - 26, y0 - 6], [x0 + W + 26, y0 - 6]], 11, C.blushD);
  for (let i = 0; i < N; i++) { const a = x0 + i * bw, b = a + bw, d = `M${f1(a)} ${y0}L${f1(b)} ${y0}L${f1(b)} ${f1(y0 + h + dy(i + 1))}L${f1(a)} ${f1(y0 + h + dy(i))}Z`; fillOnly(d, CHAIR); clip(d, () => { const k = bw / 57; for (let r = 0; r < 7; r++) { const cy = y0 + 62 + r * 112, q = (i + r * 2) % 4; gr(`translate(${f1(a)} ${cy}) scale(${f1(k * 100) / 100} 1)`, () => { const c = q * 57; for (const [e, f, col] of [[50, 46, C.red], [36, 33, C.sun], [20, 18, C.cream], [8, 8, C.ground]]) fillOnly(E(114 - c, 0, e, f), col); fillOnly(R(-4, 52, 66, 8), C.redD); for (let j = 0; j < 2; j++) fillOnly(E(14 + j * 29, 56, 5), C.sunL); }); } }); if (i % 2) fillOnly(d, C.redD, `opacity="${f1((1 - u) * 42 + 5) / 100}"`); }
  trait(`M${f1(x0)} ${y0}V${f1(y0 + h + dy(0))}` + Array.from({ length: N }, (_, i) => `L${f1(x0 + (i + 1) * bw)} ${f1(y0 + h + dy(i + 1))}`).join('') + `V${y0}`, 5, C.ink);
  // à l'échelle : 152 px pour un mètre, des adultes de 1,70 m
  const s = 3.36; for (const f of [0, 1]) { const x = f ? x0 + W + lerp(60, -36, u) : x0 - lerp(60, -36, u), w = u > 0 && u < 1 ? 12 * Math.sin(t * 13) : 0; worker(x, 1262, { s, cap: f ? C.teal : C.sun, flip: !!f, walk: w, front: [140, -30], back: [128, -52] }); }
  if (t > K.m2) saute(t, K.m2, 540, 780, () => { shadow(R(-330, -150, 660, 300, 8), 12, 10, C.redD); shape(R(-330, -150, 660, 300, 8), C.cream, 5); txt(0, 58, '30 m²', 236, { w: 900, anchor: 'middle', ls: 2 }); txt(0, 118, 'environ, chez un adulte · étude de 2014', 32, { fam: FONT.sans, w: 600, anchor: 'middle' }); }); else if (t > K.pag) saute(t, K.pag, 540, 294, () => panneau(-380, -62, 760, 124, C.sun, [['PLISSÉE COMME UN PAGNE', 100]], { libre: true, sh: C.wallS }));
}
// ---------- 7. le sang prend l'énergie, le côlon reprend l'eau ----------
function recolte(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.ground); semis();
  fillOnly(R(-60, 250, 1300, 250), C.blushL); let d = 'M-80 620V480'; for (let i = 0; i < 9; i++) { const x = -80 + i * 140; d += `Q${x + 6} ${330 + 8 * Math.sin(t * 2 + i)} ${x + 50} ${330 + 8 * Math.sin(t * 2 + i)}Q${x + 96} ${330 + 8 * Math.sin(t * 2 + i)} ${x + 100} 480Q${x + 120} 516 ${x + 140} 480`; } shape(d + 'V620Z', CHAIR, 5); line([[-60, 250], [1240, 250]], 5); tube([[-80, 690], [1160, 690]], 110, 10);
  for (let i = 0; i < 9; i++) globule(((t * 300 + i * 144) % 1300) - 110, 706 + 12 * Math.sin(i * 2.3), 1.1);
  for (let i = 0; i < 26; i++) { const T0 = 1.3, u = ((t + i * .31) % T0) / T0, x = (60 + i * 97) % 1040, q = seg(u, .1, .62), y = lerp(290, 680, ss(q)), xx = x + (u > .62 ? (u - .62) * T0 * 300 : 0); shape(E(xx, y + 9 * Math.sin(i), 13), C.sun, 3); }
  saute(t, V('v09') - .1, 300, 836, () => legende(-216, -44, "LE SANG PREND L'ÉNERGIE", C.sun, 62));
  const q = pose(t, K.col - .2); if (q === null) return; gr(`translate(0 ${f1(-q)})`, () => { let e = 'M-80 1020'; const n = 7, w = 180; for (let i = 0; i < n; i++) e += `Q${-80 + i * w + 90} ${f1(930 + 8 * Math.sin(t * 3 + i))} ${-80 + (i + 1) * w} 1020`; e += 'V1200'; for (let i = n - 1; i >= 0; i--) e += `Q${-80 + i * w + 90} ${f1(1290 + 8 * Math.sin(t * 3 + i + 1))} ${-80 + i * w} 1200`; shape(e + 'Z', CHAIR, 6); gr('translate(0 1110) scale(1 .74) translate(0 -1110)', () => fillOnly(e + 'Z', C.blushL)); const s = 'M-80 1110H1160'; trait(s, 84, C.blushD); trait(s, 60, C.blushK, 'stroke-dasharray="70 40"'); for (let i = 0; i < 14; i++) { const u = (t * .9 + hash(i * 3.7)) % 1, x = 40 + i * 76, y = lerp(1090, 918, u); shape(`M${x} ${f1(y - 26)}Q${x + 19} ${f1(y)} ${x} ${f1(y + 12)}Q${x - 19} ${f1(y)} ${x} ${f1(y - 26)}Z`, C.eau, 3.2, `opacity="${u > .85 ? f1((1 - u) / .15 * 100) / 100 : 1}"`); } legende(84, 1300, "LE CÔLON REPREND L'EAU", C.eau, 62); });
}
// ---------- 8. un car de sept voyageurs ----------
function car(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.wall); const d = t * 120; for (let i = -1; i < 9; i++) { const x = i * 230 - (d % 230), n = i + Math.floor(d / 230), h = 120 + 170 * hash(n * 3.7); if (((n % 3) + 3) % 3 === 0) { shape(R(x + 86, 800 - h * .7, 22, h * .7 + 10), C.blushD, 4.4); for (let a = 0; a < 5; a++) shape(E(x + 97 + 56 * Math.cos(a * 1.25), 800 - h * .75 + 40 * Math.sin(a * 1.25) - 10, 52, 34), C.teal, 4); } else { shape(R(x, 800 - h, 200, h + 10, 4), hash(n) > .5 ? C.blushL : C.wallS, 4.4); shape(R(x + 30, 830 - h, 54, 48, 3), C.groundL, 3.4); shape(R(x + 112, 830 - h, 54, 48, 3), C.groundL, 3.4); } }
  fillOnly(R(-60, 800, 1300, 1300), '#5B5F74'); shape(R(-60, 786, 1300, 28, 3), C.wallD, 4.4); for (let i = -1; i < 8; i++) shape(R(i * 200 - ((t * 620) % 200), 1330, 110, 14, 3), C.cream, 0);
  const o = eo(seg(t, K.car - .2, K.car + .9)), X = lerp(-1200, 0, o), b = 3 * Math.sin(t * 12); gr(`translate(${f1(X)} ${f1(b)})`, () => { shape('M44 1210V700Q44 650 94 650H930Q990 650 1006 720L1036 960V1210Z', C.sun, 6); fillOnly(R(48, 1040, 986, 44), C.red); line([[48, 1040], [1032, 1040]], 4); line([[48, 1084], [1034, 1084]], 4); shape(R(84, 612, 780, 40, 8), C.blushD, 4.6); for (const [x, w, c] of [[120, 130, C.teal], [270, 170, C.cream], [470, 110, C.red], [610, 190, C.blushL]]) shape(R(x, 560, w, 54, 8), c, 4.4);
    for (let i = 0; i < 7; i++) { const x = 78 + i * 129; shape(R(x, 712, 116, 190, 8), C.groundL, 4.6); clip(R(x + 3, 715, 110, 184, 6), () => gr(`translate(${x + 58} ${930}) scale(.62)`, () => { personne([0, 1, 2, 3, 1, 0, 3][i], 0, 0, t + i, () => {}); visage(t + i * .7, i); })); shape(R(x, 712, 116, 190, 8), null, 4.6); }
    [0, 2, 3, 5].forEach((i, j) => { const a = K.pers + j * .17; saute(t, a, 136 + i * 129, 978, () => { shape(E(0, 0, 58), C.cream, 4.6); bacterie(-10, 0, .56, t + j, 0); }); });
    shape(E(1012, 1140, 22), C.sunL, 4.4); shape(R(400, 1108, 260, 74, 5), C.cream, 4.4); txt(530, 1164, 'BON VOYAGE', 50, { w: 900, anchor: 'middle', ls: 1 }); }); for (const x of [230, 830]) { shape(E(X + x, 1214, 86), NOIR, 5); shape(E(X + x, 1214, 44), C.wallS, 4.4); for (let i = 0; i < 5; i++) { const a = t * 8 + i * 1.257; fillOnly(E(X + x + Math.cos(a) * 26, 1214 + Math.sin(a) * 26, 6), C.ink); } }
  const y = lerp(-300, 236, Math.min(1.04, bounce(t - K.car - .1))); if (t > K.nuance) panneau(84, y, 912, 214, C.teal, [["LA PLUPART N'AURONT PAS D'ULCÈRE", 126], ['La bactérie seule ne suffit pas.', 38, 1, 600]], { sh: C.wallS, chaine: C.ink }); else panneau(84, y, 912, 214, C.red, [["PLUS D'1 PERSONNE TESTÉE SUR 2", 126], ['Cameroun · environ 17 000 personnes · synthèse de 2026', 33, 1, 600]], { sh: C.wallS, chaine: C.ink });
}
// ---------- 9. les signes ----------
function signes(t) {
  fillOnly(R(-60, -10, 1300, 1940), C.ground); shape(R(-60, 250, 1300, 1010), C.wall, 5); fillOnly(R(-60, 1130, 1300, 128), C.wallD); line([[-60, 1130], [1240, 1130]], 4.6); shape(R(-60, 1250, 1300, 30, 3), C.blush, 4.6);
  const P = Math.abs(Math.sin(t * 5.2)); gr('translate(300 1252) scale(1.75)', () => { personne(3, 0, 0, t, () => {}); visage(t, 3, { mal: 1 }); }); for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; trait(E(300, 1140, 30 + 90 * u, 24 + 70 * u), 9 * (1 - u) + 2, C.red, `opacity="${f1((1 - u) * 100) / 100}"`); } shape(E(300, 1140, 30 + 8 * P, 24 + 7 * P), C.red, 4.6);
  if (t > K.selles - .3) { const u = eo(seg(t, K.selles - .3, K.selles)); gr(`translate(${f1((1 - u) * 600)} 0)`, () => { shape(R(620, 660, 350, 592, 4), C.blushD, 5); shape(R(646, 686, 298, 566, 3), C.tealL, 4.6); shape(R(722, 736, 146, 92, 5), C.cream, 4.4); txt(795, 810, 'WC', 76, { w: 900, anchor: 'middle', ls: 2 }); shape(E(910, 980, 13), C.sun, 4); saute(t, K.selles + .05, 795, 1010, () => { const q = 1 + .05 * Math.sin(t * 10); gr(`scale(${f1(q * 100) / 100})`, () => { shape('M0 -96L104 84H-104Z', C.red, 6); fillOnly(R(-11, -36, 22, 66, 8), C.cream); fillOnly(E(0, 56, 12), C.cream); }); }); }); }
  if (t > K.nat) saute(t, K.nat, 540, 330, () => { shadow(R(-440, -90, 880, 180, 7), 11, 9, C.groundD); shape(R(-440, -90, 880, 180, 7), C.red, 5); txt(0, 54, "N'ATTENDEZ PAS", ajuste("N'ATTENDEZ PAS", 790, 156, 3), { w: 900, anchor: 'middle', ls: 3, fill: C.cream }); });
  else { panneau(60, 256, 500, 152, C.sun, [['DOULEUR', 72], ['QUI REVIENT ?', 72]], { libre: true, sh: C.wallS }); if (t > K.selles) saute(t, K.selles, 795, 332, () => panneau(-175, -76, 350, 152, C.red, [['SELLES', 72], ['NOIRES ?', 72]], { libre: true, sh: C.wallS })); }
}
// ---------- 10. l'hôpital ----------
const PX = [150, 410, 670, 930];
function hopital(t) {
  const z = 1 + .014 * seg(t, K.hop, 60); out(`<g transform="translate(540 790) scale(${z.toFixed(4)}) translate(-540 -790)">`);
  fillOnly(R(-600, -600, 2300, 3400), C.ground); for (let k = 0; k < 24; k++) out(`<circle cx="${(k * 173) % 1300 - 100}" cy="${(k * 97) % 190 + 6}" r="${2 + k % 3}" fill="${C.sunL}" opacity=".7"/>`);
  shape(R(30, 226, 1020, 1700), C.wallD, 4.5); shape(R(0, 196, 1080, 42, 4), C.blushD, 4); enseigne(84, 268, 'DOULEUR QUI REVIENT ? CONSULTEZ', 'Selles noires ou sang vomi : venez tout de suite.');
  shadow(R(84, 772, 912, 236, 6), 10, 8, C.wallS); shape(R(84, 772, 912, 236, 6), C.cream, 4);
  { // la couche se referme : les maçons reviennent
    const u = ss(seg(t, K.soin, K.soin + 1.7)), w = 130 * (1 - u); clip(R(87, 775, 906, 230, 4), () => { fillOnly(R(80, 770, 920, 100), ACIDE); for (let i = 0; i < 17; i++) { const x = 70 + i * 58, en = Math.max(0, 1 - ((x + 28 - 540) / 120) ** 2) * (1 - u); shape(R(x, 912 + 70 * en, 54, 130, 9), en > .06 ? C.red : CHAIR, 4); } for (const [a, b] of [[60, 540 - w], [540 + w, 1020]]) shape(R(a, 866, b - a, 52, 20), C.teal, 4.4); if (u > .98) shape(R(60, 866, 960, 52, 20), C.teal, 4.4); for (let i = 0; i < 7; i++) trait(`M${120 + i * 132} 886q20 -10 44 0`, 6, C.tealL); const a = 1 - seg(t, K.soin + 1.8, K.soin + 2.2); [[540 - w - 78, 0], [540 + w + 78, 1]].forEach(([x, f], i) => macon(x - (1 - a) * (f ? -120 : 120), 868, 1.12, t, i, { flip: f, arret: a < 1 })); });
    shape(R(84, 772, 912, 236, 6), null, 4); if (t > K.soin + 1.9) saute(t, K.soin + 1.9, 540, 846, () => { shape(E(0, 0, 50), C.cream, 3.8); coche(0, 0, .37); }); }
  PX.forEach((x, i) => { gr(`translate(${x} 1376) scale(.9)`, () => { personne(i, 0, 0, t, () => {}); visage(t, i); }); const k = backE(seg(t, K.exam + i * .2, K.exam + .28 + i * .2), 2.2); if (k > 0) { shape(E(x + 74, 1296, 40 * k), C.cream, 3.6); coche(x + 74, 1296, .3 * k); } });
  shape(R(-600, 1366, 2300, 700), C.blush, 4.2); for (let y = 1420; y < 2000; y += 74) for (let x = -560 + (y / 74 % 2 | 0) * 90; x < 1700; x += 180) out(`<path d="M${x} ${y}h150" stroke="${C.blushD}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`); shape(R(-600, 1356, 2300, 26, 4), C.blushD, 4); out('</g>');
}
// ---------- raccords et montage ----------
function file(t, a, s1, s2) { const p = u => eio(seg(u, a - .22, a + .22)), v = Math.abs(p(t + 1 / 48) - p(t - 1 / 48)) * 1180; flou(v, 0, () => { const x = p(t) * 1180; if (x < 1100) gr(`translate(${f1(-x)} 0)`, () => clip(R(-60, -10, 1200, 1940), () => s1(t))); if (x > 80) gr(`translate(${f1(1180 - x)} 0)`, () => clip(R(-60, -10, 1200, 1940), () => s2(t))); }); }
function pile(t, a, S, sens, d = .22) {                   // les plans sont empilés : on descend (1) ou on remonte (-1)
  const n = S.length - 1, p = u => n * eio(seg(u, a - d, a + d)), v = Math.abs(p(t + 1 / 48) - p(t - 1 / 48)) * 1940; flou(0, Math.min(v, 420), () => { S.forEach((f, i) => { const y = (i - p(t)) * 1940 * sens; if (Math.abs(y) < 1930) gr(`translate(0 ${f1(y)})`, () => clip(R(-60, -14, 1200, 1954), () => f(t))); }); });
}
const tombe = (t, a, s1, s2) => pile(t, a, [s1, s2], 1);
function regler() {
  const W = TL.words, nu = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe'), mot = (i, r) => { const w = W[i].find(w => r.test(nu(w[0]))); if (!w) throw Error('mot absent ' + i + r); return w[1]; };
  K = { dig: mot('v01', /dig/) - .1, quest: V('v02') - .15, lui: mot('v02', /meme/) - .25 }; K.prend = V('v02') + .5; K.croque = FIN('v02') + .1; K.bouche = Math.min(K.croque + .45, V('v03') - .15); K.broie = mot('v03', /dent/) - .1; K.sal = mot('v03', /saliv/) - .05;
  K.oeso = V('v04') - .35; K.vague = mot('v04', /muscl/); K.chute = FIN('v04') + .15; K.bain = mot('v05', /bain/) - .1; K.push = V('v06') + .1; K.muc = mot('v06', /mucus/) - .1; K.paroi = mot('v06', /secret/) + .2;
  K.intest = V('v07') - .4; K.bile = mot('v07', /bile/); K.panc = mot('v07', /pancr/); K.fin = mot('v07', /fin/) - .1; K.pagne = V('v08') - .38; K.pag = mot('v08', /plis/); K.depl = mot('v08', /depl/) - .15; K.m2 = mot('v08', /trente|30/) - .05;
  K.rec = V('v09') - .4; K.col = V('v09') + .95; K.retour = V('v10') - .5; K.troue = mot('v10', /trou/) - .1; K.bact = mot('v11', /bact/) - .15; K.anti = mot('v11', /anti/) - .1; K.creux = FIN('v11') + .35; K.att = mot('v12', /attaq/) - .1; K.ulc = mot('v12', /ulc/) - .15;
  K.car = V('v13') - .4; K.pers = mot('v13', /plus/); K.nuance = FIN('v13') + .1; K.signes = V('v14') - .4; K.selles = mot('v14', /selle/) - .1; K.nat = mot('v14', /attend/) - .3; K.hop = V('v15') - .4; K.soin = V('v15') + .1; K.exam = mot('v15', /consult/) - .1;
  const bx = 800, by = 1400 - 1.22 * 222; camA = camera([[0, 540, 790, 1], [K.croque - .4, 540, 790, 1.03], [K.croque + .02, bx, by + 30, 2.6], [K.bouche, bx, by, 13]]);
  camB = camera([[K.oeso - .3, 540, OY + 200, 1], [K.vague, 540, OY + 640, 1], [K.chute, 540, -120, 1], [V('v05') + .25, 540, 380, .98], [K.push, 540, 390, 1.02], [K.paroi, 640, 690, 9]]);
}
filmer({ dur: 60, scene(t) {
  if (!K) regler(); const fil = (cam, f) => { const c = cam(t), a = cam(t - 1 / 48), b = cam(t + 1 / 48); flou(Math.abs(b.x - a.x) * c.z, Math.min(300, Math.abs(b.y - a.y) * c.z), () => f(t)); };
  const B = () => fil(camB, corps3); if (t < K.bouche) return fil(camA, atelier1); if (t >= K.oeso + .22 && t < K.paroi) return B();
  const S = [[K.oeso, bouche, B, tombe], [K.intest, secret, intestin, tombe], [K.pagne, intestin, pagne, file], [K.rec, pagne, recolte, file], [K.retour, recolte, panne, (t, a) => pile(t, a, [recolte, intestin, panne], -1, .36), .36], [K.car, panne, car, file], [K.signes, car, signes, file], [K.hop, signes, hopital, file]];
  for (const [a, s1, s2, r, d = .22] of S) { if (t < a - d) return s1(t); if (t < a + d) return r(t, a, s1, s2); } hopital(t);
} });
