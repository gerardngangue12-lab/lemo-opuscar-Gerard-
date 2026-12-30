// L'ATELIER DE L'ŒIL · 60 s. Ocre = lumière et signaux, bleu pâle = eau, vermillon = danger, turquoise = secours.
// Tout se cale sur la voix : V(id) = début de la réplique, M(id, n) = début du mot n.
const V = i => TL.voice.find(v => v.id === i).t, FIN = i => { const v = TL.voice.find(v => v.id === i); return v.t + v.dur; }, M = (i, n) => TL.words[i][n][1];
const XS = -2700, QS = 1.5;                              // la rue, dans le monde
let K, cam; const MORT = '#8B93A8';
const etiq = (z, x, y, s, o) => { if (z > .6) plaque(x, y, s, null, o); };
const pose = (t, a) => a === undefined || t > a;
// ---------- la rue : dessinée une fois, vue à l'envers, à l'endroit, puis sans ses bords ----------
function moto(x, y, k, t) {
  out(`<g transform="translate(${f1(x)} ${f1(y + 3 * Math.sin(t * 30))}) scale(${k})">`);
  for (const a of [-112, 112]) { shape(E(a, 0, 64), C.ink, 0); shape(E(a, 0, 42), C.wallS, 3); for (let i = 0; i < 3; i++) { const g = -t * 14 + i * Math.PI / 3; line([[a - 40 * Math.cos(g), -40 * Math.sin(g)], [a + 40 * Math.cos(g), 40 * Math.sin(g)]], 3); } }
  line([[112, 0], [40, -84], [-60, -84]], 13); line([[-112, 0], [-78, -128], [-52, -168]], 13);
  shape('M-92 -112Q-40 -156 20 -122L130 -128Q142 -104 110 -96L30 -62H-46Z', C.red, 4.4); shape(E(-104, -118, 18), C.sunL, 3.4);
  shape('M8 -120Q-6 -240 40 -262Q88 -262 92 -126Z', C.teal, 4.4); line([[52, -120], [-14, -92], [2, -26]], 24); line([[52, -120], [-14, -92], [2, -26]], 15, C.groundL);
  line([[38, -226], [-18, -178], [-56, -172]], 24); line([[38, -226], [-18, -178], [-56, -172]], 15, C.teal); shape(E(-56, -172, 11), C.skin, 3);
  shape(E(34, -300, 40, 44), C.skin, 4); shape('M-14 -300Q-14 -362 36 -362Q88 -362 84 -284Q50 -292 40 -316Z', C.sun, 4.4); out('</g>');
}
const palme = (a, L, dy) => { const c = Math.cos(a), s = Math.sin(a), X = c * L, Y = s * L + dy; shape(`M0 0Q${f1(X * .5 - s * 40)} ${f1(Y * .4 - 96)} ${f1(X)} ${f1(Y)}Q${f1(X * .5)} ${f1(Y * .4 - 28)} 0 0Z`, C.tealD, 4); };
function rue(t, o = {}) {
  fillOnly(R(-1500, -2600, 3000, 2900), C.wall); fillOnly(R(-1500, 290, 3000, 2600), C.blushL); fillOnly(R(-1500, 560, 3000, 250), C.wallS); line([[-1500, 290], [1500, 290]], 4); line([[-1500, 560], [1500, 560]], 4); line([[-1500, 810], [1500, 810]], 4);
  for (let i = -8; i < 9; i++) fillOnly(R(i * 170, 676, 90, 14, 3), C.cream);
  const ec = o.eclat || 0; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * .15, r = 128, q = r + 34 + 60 * ec; gline([[-300 + Math.cos(a) * r, -520 + Math.sin(a) * r], [-300 + Math.cos(a) * q, -520 + Math.sin(a) * q]], 14, C.sun); } shape(E(-300, -520, 100 + 16 * ec), C.sun, 5);
  // la maison
  shape(R(-560, -40, 300, 332), C.blush, 5); shape(R(-500, 90, 96, 202), C.redD, 4.4); shape(R(-370, 70, 78, 84), C.eau, 4.4); shape('M-604 -30L-540 -152H-280L-224 -30Z', C.wallS, 5); for (let i = 0; i < 6; i++) line([[-520 + i * 44, -148], [-570 + i * 62, -34]], 3);
  // le palmier
  shape('M412 292Q440 60 398 -170L430 -172Q486 60 470 292Z', C.blushD, 4.4); out(`<g transform="translate(414 -176) rotate(${f1(2 * Math.sin(t * 1.4))})">`); for (const [a, L, d] of [[2.7, 230, 90], [.42, 230, 90], [3.5, 220, 60], [-.36, 220, 60], [-1.15, 170, 20], [-2.0, 170, 20]]) palme(a, L, d); out('</g>');
  // la vendeuse
  out('<g transform="translate(0 420) scale(1.72)">'); personne(1, 0, 0, t, () => {}); const w = Math.sin(t * 5.5) * 13; visage(0, -268 + Math.sin(t * 2 + 1.7) * 2.2, 0);
  out(`<g transform="translate(128 -96) rotate(${f1(w)})">`); line([[0, 0], [34, -74], [20, -140]], 41); line([[0, 0], [34, -74], [20, -140]], 34, C.sun); shape(E(20, -160, 22), '#8A5436', 3.2); out('</g></g>');
  shape(R(-270, 330, 540, 200, 6), C.teal, 5); for (let i = 0; i < 5; i++) fillOnly(R(-246 + i * 108, 366, 46, 160), C.tealL); shape(R(-300, 312, 600, 42, 6), C.blushD, 5);
  for (let i = 0; i < 6; i++) shape(E(-226 + i * 58, 292, 29, 26), C.red, 4); for (let i = 0; i < 5; i++) shape(E(-197 + i * 58, 250, 29, 26), C.red, 4); for (let i = 0; i < 3; i++) shape(E(150 + i * 46, 282, 22, 34), C.tealD, 4);
  for (const m of o.motos || []) { const u = t - m[0]; if (u > 0) moto(lerp(1000, -1000, u / m[1]), m[2] || 742, m[3] || 1, t); }
}
function visage(cx, cy, cache) {                         // deux yeux et un sourire ; cache = 1 : œil gauche couvert par la palette du test
  for (const s of [-1, 1]) { shape(E(cx + s * 22, cy + 2, 11, 9), C.cream, 2.2); shape(E(cx + s * 22, cy + 2, 4.6), C.ink, 0); }
  out(`<path d="M${cx - 15} ${f1(cy + 30)}Q${cx} ${f1(cy + 42)} ${cx + 15} ${f1(cy + 30)}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`);
  if (cache > 0) { const y = cy + 2 + 150 * (1 - cache); line([[cx - 22, y], [cx - 66, y + 104]], 13); line([[cx - 22, y], [cx - 66, y + 104]], 8, C.wallS); shape(E(cx - 22, y, 25), C.cream, 3.2); shape(E(cx - 68, y + 106, 13), C.skin, 3); }
}
function ecran(x, y, w, h, envers, t, net = 1, o = {}) {  // écran de cinéma : la même rue, à l'envers ou à l'endroit
  if (!inV(x, y, w, h)) return; const id = 'ec' + (UID++), s = w / 940, k = KS;
  shape(R(x - 20, y - 20, w + 40, h + 40, 6), C.blushD, 4); out(`<clipPath id="${id}"><path d="${R(x, y, w, h)}"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x + w / 2} ${y + h / 2}) rotate(${envers ? 180 : 0}) scale(${s.toFixed(4)}) translate(0 -20)">`);
  if (net < .98) { KS = 0; out('<g opacity=".5" transform="translate(34 26)">'); rue(t, o); out('</g><g opacity=".6">'); rue(t, o); out('</g>'); KS = k; if (net > .3) { out(`<g opacity="${f1(net * 100) / 100}">`); KS = k * 1.3; rue(t, o); out('</g>'); } } else { KS = k * 1.5; rue(t, o); }
  KS = k; out('</g></g>'); shape(R(x, y, w, h), null, 4);
}
// ---------- la tête de profil ----------
function tete() {
  const d = 'M-960 1000C-1010 1090 -1120 1330 -1560 1700C-1680 1800 -1560 1950 -1230 1950C-1200 2030 -1230 2080 -1330 2150C-1370 2210 -1310 2260 -1240 2280C-1320 2320 -1340 2390 -1270 2450C-1190 2520 -1240 2600 -1290 2760C-1330 3000 -1080 3170 -700 3130C-300 3080 100 2960 420 2900L560 9200H3700L3560 2600C4300 1900 4700 700 4560 -700C4380 -2300 3000 -3300 1300 -3250C-100 -3200 -900 -2500 -1050 -1450C-1080 -1250 -1040 -1100 -1000 -1000';
  out(`<path d="${d}Z" fill="${C.shade}" transform="translate(70 60)"/>`); fillOnly(d + 'Z', C.groundD); gline2(d, 150 + 10 * KS, C.ink); gline2(d, 150, C.skin);
}
const gline2 = (d, w, col) => out(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round"/>`);
function paupieresMonde() {
  for (const s of [-1, 1]) { out(`<g transform="scale(1 ${s})">`); for (let i = 0; i < 5; i++) out(`<path d="M${-1150 + i * 16} ${-560 - i * 26}Q${-1260 + i * 14} ${-590 - i * 30} ${-1320 + i * 22} ${-690 - i * 30}" fill="none" stroke="${C.ink}" stroke-width="${f1(15)}" stroke-linecap="round"/>`);
    shape('M-1078 -1040C-1200 -900 -1245 -720 -1186 -566C-1150 -512 -1060 -500 -985 -520Q-900 -520 -818 -548A985 985 0 0 1 -560 -810Q-780 -880 -924 -1030Z', C.skin, 5); fillOnly(R(-1070, -1100, 142, 90), C.skin); out('</g>'); }
}
// ---------- la lumière ----------
const COR = 'M-772 -518A560 560 0 0 0 -772 518', PE = 420;
const pupille = t => steps([[K.iris + .9, 285], [K.iris + 1.7, 112], [K.iris + 2.7, 112], [K.iris + 3.4, 190]], t, ss);
const net = t => ss(seg(t, K.cris + .55, K.cris + 1.75));
const front = t => lerp(-2560, 460, ss(seg(t, K.part, K.cor + 1.3)));
function lumiere(t) {
  const xf = front(t); if (t < K.part) return; const p = pupille(t), a = p * .82, c = p * 1.42, foc = lerp(330, 0, net(t)), id = 'lu' + (UID++);
  out(`<clipPath id="${id}"><rect x="-3400" y="-1500" width="${f1(3400 + xf)}" height="3000"/></clipPath><g clip-path="url(#${id})">`);
  const xc = -560 - Math.sqrt(560 * 560 - c * c), F = [[-2560, -540, 1], [-2560, 470, -1]].map(([x, y, s]) => [[x, y], [-1105, 0], [-470, 0], [PE + foc, s * 262 * (890 + foc) / 890]]);
  for (const [P, , , I] of F) { fillOnly(PL([P, [xc, -c], [-470, -a], I, [-470, a], [xc, c]]) + 'Z', C.sunL, 'opacity=".62"'); }
  for (const [P, , , I] of F) for (const s of [-1, 1]) gline([P, [xc, s * c], [-470, s * a], I], 8, C.sun);
  for (const [j, pts] of F.entries()) { const L = lens(pts), tot = L[3]; for (let k = 0; k < 24; k++) { const s = (t * 820 + k * 168 + j * 84) % 4040; if (s > tot - 20) continue; const [x, y] = along(pts, L, s), larg = x < -1105 ? c * (x + 2560) / 1455 : x < -470 ? lerp(c, a, (x + 1105) / 635) : a * (1 - (x + 470) / 890), d = ((k * 7) % 3 - 1) * larg * .55; if (x > PE - 20 || !inV(x - 40, y - 400, 80, 800)) continue; shape(E(x, y + d, 17), C.sun, 3); fillOnly(E(x - 5, y + d - 5, 5), C.sunL); } }
  out('</g>');
}
// ---------- l'œil ----------
const mort = (i, t) => { const a = K.fil[i]; return a !== null && t > a; };
const FILS = []; for (let i = 0; i < 9; i++) FILS.push([[812, -304 + i * 76], [846, -304 + i * 76], [930, 40 + (i - 4) * 23], [2080, 40 + (i - 4) * 23], [2360, -150 + (i - 4) * 44], [2690, -200 + (i - 4) * 62]]);
const FL = FILS.map(lens);
function fils(t) {                                       // neuf fils figurent un million
  shape(R(872, -112, 1230, 304), C.blushK, 5); const live = t > K.ret + 1.2;
  FILS.forEach((p, i) => { const d = PL(p), m = mort(i, t), v = m && t < K.fil[i] + .3 && Math.floor(t * 24) % 4 < 2; gline2(d, 16 + 6 * KS, C.ink); gline2(d, 16, m && !v ? MORT : live ? C.sun : C.wallS);
    if (live && !m) for (let k = 0; k < 14; k++) { const s = (t * 900 + k * 180 + i * 67) % 2520; if (s > (t - K.ret - 1.2) * 1500 || s > FL[i][5]) continue; const [x, y] = along(p, FL[i], s); if (inV(x - 30, y - 30, 60, 60)) shape(E(x, y, 13, 9), C.cream, 2.6); }
    if (m) { const u = t - K.fil[i]; if (u < .28) for (let q = 0; q < 5; q++) { const g = q * 1.26 + i; line([[950 + Math.cos(g) * 14, p[2][1] + Math.sin(g) * 14], [950 + Math.cos(g) * (30 + 90 * u), p[2][1] + Math.sin(g) * (30 + 90 * u)]], 4, C.red); } } });
  for (const y of [-134, 170]) { shape(R(858, y, 1250, 44, 5), C.blush, 4); for (let x = 910; x < 2090; x += 90) out(`<circle cx="${x}" cy="${y + 22}" r="6" fill="${C.ink}"/>`); }
}
function oeil(t, z) {
  fillOnly(E(0, 0, 930), C.ground); fillOnly(COR + 'L-500 700L-500 -700Z', C.eau); lumiere(t);
  // cristallin et ses câbles
  const n = net(t), rx = lerp(84, 124, n), hy = lerp(330, 296, n);
  for (const s of [-1, 1]) { for (const d of [-26, 0, 26]) line([[-470 + d * .6, s * hy * .93], [-560 + d, s * 640]], 5); shape(`M-660 ${s * 640}Q-600 ${s * 520} -500 ${s * 610}Q-450 ${s * 700} -540 ${s * 720}Z`, C.blushD, 4.4); }
  shape(E(-470, 0, rx, hy), '#E4ECFA', 6, ); out(`<path d="M${f1(-470 - rx * .5)} ${-hy * .55}Q${f1(-470 - rx * .78)} 0 ${f1(-470 - rx * .5)} ${hy * .4}" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>`);
  // l'iris : deux pans de rideau brun
  const p = pupille(t); for (const s of [-1, 1]) { const y0 = s * 604, y1 = s * p, d = `M-692 ${y0}H-612L-604 ${f1(y1 + s * 26)}Q-624 ${f1(y1 - s * 8)} -650 ${f1(y1)}Q-680 ${f1(y1 - s * 8)} -698 ${f1(y1 + s * 26)}Z`; shape(d, C.blush, 5); for (const x of [-672, -650, -628]) line([[x, y0 - s * 14], [x, y1 + s * 40]], 3.4, C.blushD); }
  const anneau = 'M-772 -518A930 930 0 1 1 -772 518', a2 = 'M-560 -650A858 858 0 1 1 -560 650', a3 = 'M-250 -795A833 833 0 1 1 -250 795';
  gline2(anneau, 92 + 7 * KS, C.ink); gline2(anneau, 92, C.cream); gline2(a2, 30 + 5 * KS, C.ink); gline2(a2, 30, C.redD); gline2(a3, 26, C.blushL);
  // la cornée : une vitre bombée
  gline2(COR, 66 + 7 * KS, C.ink); gline2(COR, 66, '#E4ECFA'); out(`<path d="M-1104 -190A560 560 0 0 0 -1100 130" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/>`);
  for (const s of [-1, 1]) shape(E(-775, s * 520, 46), C.blushD, 4);
  fils(t);
  ecran(PE, -355, 372, 710, true, t, n, { motos: [[K.ret + .4, 2.6]] });
  // photorécepteurs : une touche par fil
  for (let i = 0; i < 9; i++) { const on = t > K.ret + 1.1 && !mort(i, t), k = on ? pulse((t * 2.2 + i * .37) % 1, 0, .5) : 0; shape(R(806, -326 + i * 76, 42, 44, 8), on ? C.sun : C.wallS, 4); if (k > 0) fillOnly(R(812, -320 + i * 76, 30, 32, 5), C.sunL, `opacity="${f1(k * 10) / 10}"`); }
  // --- ouvriers
  if (z > .3) {
    const L = K.cor, sy = 110 + 60 * Math.sin((t - L) * 2.1); line([[-1395, -2200], [-1395, sy + 10]], 4.4); line([[-1195, -2200], [-1195, sy + 10]], 4.4); shape(R(-1420, sy, 250, 26, 4), C.blush, 4.4); worker(-1300, sy, { s: 2.5, cap: C.teal, front: [112 + 34 * Math.sin(t * 7), 4], back: [-30, -20], prop: h => { if (h) { line([[h[0] - 4, h[1]], [h[0] + 13, h[1] - 3]], 3); shape(R(h[0] + 12, h[1] - 14, 5, 23, 1), C.ink, 0); } } });
    shape(R(-845, 402, 146, 22, 4), C.blushD, 4); const tir = 26 * Math.sin(t * 6) * (t < K.iris + 3.6 && t > K.iris ? 1 : .15); line([[-735, 270 + tir], [-735, -470], [-690, -540]], 4); worker(-772, 402, { s: 2.2, cap: C.red, front: [158, tir * .4], back: [150, -tir * .4] });
    shape(R(-392, 470, 330, 26, 4), C.blush, 4.4); const g = n * 420; gear(-318, 398, 66, 10, g, C.blush); line([[-370, 372], [-456, 290]], 5); worker(-196, 470, { s: 2.4, cap: C.sun, front: [70, 10], back: [-88 + 24 * Math.sin(g * .05), 6] });
    shape(R(300, 520, 340, 26, 4), C.blush, 4.4); shape(R(520, 470, 90, 50, 5), C.wallD, 4); const f = Math.max(0, Math.sin(t * 13)); line([[530, 462 + 7 * f], [600, 452 + 14 * f]], 7); worker(440, 520, { s: 2.3, cap: C.teal, front: [66 + 12 * f, 14], back: [-20, 0] });
  }
  chambre(t, z); paupieresMonde();
}
// ---------- l'eau de l'œil et la grille ----------
const GR = [-768, -478], debit = t => 1 - .84 * ss(seg(t, K.sale, K.sale + 2.0));
function chambre(t, z) {
  const p = pupille(t), pts = [[-552, -548], [-552, -p + 26], [-650, -p + 66], [-738, -p - 10], [-742, -300], [-762, -452]], L = lens(pts), q = debit(t), w = 40 * (.35 + .65 * q);
  if (t > K.eau - 1) { const d = rpoly(pts, 60), u = seg(t, K.eau - .4, K.eau + .6), tot = L[5]; out(`<g opacity="${f1(u * 100) / 100}">`); gline2(d, w + 7, C.ink); gline2(d, w, C.groundL); out('</g>');
    let av = K.eau; const s0 = t < K.sale ? (t - K.eau) * 300 : (K.sale - K.eau) * 300 + (t - K.sale) * 60; for (let k = 0; k < 12; k++) { const s = ((s0 + k * 82) % 984 + 984) % 984; if (s > tot || u < .5) continue; const [x, y] = along(pts, L, s), [x2, y2] = along(pts, L, s + 12); chev(x, y, Math.atan2(y2 - y, x2 - x) * 180 / Math.PI - 90, C.cream, .8 + .5 * q, 1); } }
  // le robinet
  shape(R(-586, -628, 70, 46, 6), C.wallS, 4.4); shape(R(-574, -586, 46, 42, 4), C.wallS, 4.4); line([[-551, -628], [-551, -656]], 8); shape(R(-588, -672, 74, 18, 8), C.teal, 4);
  // la conduite d'évacuation et sa grille
  pipe([[-782, -500], [-880, -600], [-880, -770]], 58, C.wallS, C.cream); out(`<g transform="translate(${GR[0]} ${GR[1]}) rotate(-28)">`); shape(R(-58, -44, 116, 62, 6), C.blushK, 4.4); for (let i = 0; i < 6; i++) line([[-44 + i * 18, -38], [-44 + i * 18, 12]], 5, C.wallS);
  const sal = clamp((t - K.sale + .5) / 2.2); for (let i = 0; i < 17 * sal; i++) shape(E(-50 + hash(i) * 100, 8 + hash(i + 9) * 26 - 30 * hash(i + 4), 12 + 9 * hash(i + 2)), i % 3 ? C.bread : C.breadD, 3); out('</g>');
  // le manomètre
  if (z > .6 || t > K.eau - 1) { const v = .22 + .72 * ss(seg(t, K.sale + .3, K.sale + 2.4)) + (t > K.sale + 2 ? .02 * Math.sin(t * 40) : 0); line([[-330, -512], [-330, -640]], 9); gauge(-330, -430, 92, v); if (t > K.eau) etiq(z, -440, -312, 'PRESSION', { size: 46 }); }
}
function poussee(t) {                                    // la pression appuie sur la tête du nerf
  const u = seg(t, K.nerf - .5, K.nerf); if (u <= 0) return; const k = 10 * Math.sin(t * 16);
  for (let i = 0; i < 3; i++) { const y = -8 + (i - 1) * 118 + 40; out(`<g transform="translate(${f1(lerp(640, 838, eo(u)) + k)} ${y})" opacity="${f1(u * 10) / 10}">`); shape('M-92 -24H-26V-50L30 0L-26 50V24H-92Z', C.eau, 5); out('</g>'); }
}
// ---------- le cerveau : la salle de projection ----------
function cerveau(t, z) {
  if (!inV(2150, -700, 1650, 1100)) return; const pli = d => gline2(d, 13, C.blushD);
  shape('M3130 180C3170 420 3230 600 3330 860H3560C3480 620 3440 420 3440 200Z', C.blush, 5); shape('M3190 300C3170 160 3560 120 3700 230C3790 330 3640 470 3450 460C3290 450 3200 400 3190 300Z', C.blush, 5); for (const y of [250, 305, 360, 410]) pli(`M3250 ${y}Q3460 ${y + 34} 3690 ${y - 12}`);
  shape('M2240 60C2140 -130 2200 -400 2400 -500C2500 -690 2800 -770 3000 -710C3260 -770 3560 -620 3650 -440C3800 -300 3820 -40 3700 110C3640 240 3480 290 3360 250C3200 330 3040 290 2940 330C2780 410 2540 390 2470 260C2340 260 2260 180 2240 60Z', C.blushL, 6);
  for (const d of ['M2330 -20C2300 -180 2380 -300 2500 -330', 'M2440 -470C2540 -440 2600 -520 2580 -600', 'M2760 -690C2740 -600 2840 -570 2900 -620', 'M3060 -690C3040 -590 3160 -560 3230 -630', 'M3330 -640C3290 -520 3420 -480 3500 -540', 'M3240 -420C3330 -470 3440 -400 3400 -300C3370 -210 3250 -230 3230 -150', 'M3560 -430C3490 -320 3620 -270 3700 -310', 'M3480 -120C3560 -200 3680 -140 3700 -50', 'M3240 60C3340 -20 3480 20 3500 130', 'M2380 130C2480 60 2570 120 2590 220', 'M3620 50C3560 90 3580 170 3640 180']) pli(d);
  FILS.forEach((p, i) => { const d = PL(p.slice(3)); gline2(d, 16 + 6 * KS, C.ink); gline2(d, 16, t > K.cerv - .7 ? C.sun : C.wallS); }); if (t > K.cerv - .7) FILS.forEach((p, i) => { for (let q = 0; q < 4; q++) { const [x, y] = along(p, FL[i], FL[i][3] + (t * 700 + q * 180 + i * 67) % 720); shape(E(x, y, 12, 9), C.cream, 2.6); } });
  const on = seg(t, K.cerv - .1, K.cerv + .3); ecran(2700, -520, 420, 660, false, t, 1, { motos: [[K.cerv + .9, 2.4]] }); if (on < 1) { fillOnly(R(2700, -520, 420, 660 * (1 - ss(on))), C.blushK); }
  shape(R(2560, 196, 860, 28, 4), C.blush, 4.4); const b = Math.abs(Math.sin(t * 9)) * 30; for (const [x, c] of [[3210, C.red], [3340, C.sun]]) worker(x, 196, { s: 2.7, cap: c, front: [120 - b, 40], back: [-120 + b, -40] });
}
function titre(t) {
  const a = K.titre; if (t < a || t > K.cor + .4) return; const y = lerp(-2700, -1560, Math.min(1.05, bounce(t - a))), x = -2470, w = 1960, h = 560;
  for (const q of [x + 200, x + w - 200]) line([[q, -3400], [q, y]], 6, C.ink, 'stroke-dasharray="11 6"'); shadow(R(x, y, w, h, 14), 26, 22); shape(R(x, y, w, h, 14), C.cream, 6); fillOnly(R(x + 34, y + 34, w - 68, 34), C.sun);
  txt(x + w / 2, y + 288, 'L\'ATELIER', 236, { w: 900, anchor: 'middle', ls: 6 }); txt(x + w / 2, y + 508, 'DE L\'ŒIL', 236, { w: 900, anchor: 'middle', ls: 6 });
}
// ---------- le monde ----------
function monde(t, c, ang) {
  if (ang) out(`<g transform="rotate(${f1(ang)} ${CX} ${CY})">`); objectif(c); if (ang) VB = [-9000, -9000, 9000, 9000]; out(versEcran(c));
  fillOnly(R(-9000, -9000, 18000, 18000), C.wall); fillOnly(R(-9000, 290 * QS, 18000, 9000), C.blushL);
  if (inV(XS - 2250, -4000, 4500, 8000)) { const k = KS; out(`<g transform="translate(${XS} 0) scale(${QS})">`); KS = k * .8; rue(t, { motos: [[.6, 2.7], [K.cor - 2.6, 2.4]], eclat: pulse(t, K.iris + .5, 1.6) }); KS = k; out('</g>'); }
  if (!ang || t > K.pivot + .5) { tete(); cerveau(t, c.z); oeil(t, c.z); if (t > K.nerf - .6) poussee(t); titre(t);
    if (t < K.iris + .1) etiq(c.z, -1010, -330, 'CORNÉE', { n: 1, size: 58 }); if (t > K.iris - .1 && t < K.cris + .1) etiq(c.z, -588, -250, 'IRIS', { n: 2, size: 58 }); if (t > K.cris - .1 && t < K.eau - 1) etiq(c.z, -330, 190, 'CRISTALLIN', { n: 3, size: 54 }); if (t > K.ret - .5 && t < K.optq - .2) etiq(c.z, 440, -470, 'RÉTINE', { n: 4, size: 58 });
    if (t > K.optq - .8) { if (t < K.eau) etiq(c.z, 1080, -290, 'NERF OPTIQUE', { n: 5, size: 62 }); else etiq(c.z, 936, -290, 'NERF', { size: 62 }); if (t < K.eau) etiq(c.z, 1290, 250, '1 MILLION DE FILS', { size: 52 }); } if (t > K.optq) etiq(c.z, 2640, -900, 'CERVEAU', { n: 6, size: 66 }); }
  out('</g>'); if (ang) out('</g>'); KS = 1; ZL = 1;
}
// ---------- le clignement ----------
function paupieres(u) {
  if (u <= 0) return; const a = lerp(-260, 980, u), b = lerp(2200, 960, u), col = C.skin;
  for (const [y, s, y0] of [[a, 1, -400], [b, -1, 2300]]) { const m = y + s * 150 * (1 - u * .8); for (let i = 0; i < 13; i++) { const x = 40 + i * 84, v = (x - 540) / 540, ye = y + (m - y) * (1 - v * v) ; line([[x, ye], [x + v * 44, ye + s * (64 - 18 * v * v)]], 11); }
    shape(`M-40 ${y0}H1120V${f1(y)}Q540 ${f1(2 * m - y)} -40 ${f1(y)}Z`, col, 7); }
}
const cligne = (t, a) => t < a ? eio(seg(t, a - .26, a)) : 1 - eio(seg(t, a, a + .34));
// ---------- la rue vue par le malade : les bords perdent leur trait, puis leur couleur ----------
function tache(r, g, t) { let d = ''; for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, k = 1 + .07 * Math.sin(a * 3 + g) + .045 * Math.sin(a * 5 + g * 2.1) + .025 * Math.sin(a * 9 - g); d += (i ? 'L' : 'M') + f1(Math.cos(a) * r * k * .92) + ' ' + f1(-70 + Math.sin(a) * r * k * 1.1); } return d + 'Z'; }
function vue(t) {
  const u = seg(t, K.vue + .75, K.glau - .1), r1 = lerp(1250, 455, eo(u * .85) / eo(.85)), r2 = lerp(1080, 345, eo(u * .85) / eo(.85)), o = { motos: [[K.vue + .15, 1.9, 560], [K.glau - .55, 1.5, 560, 1.35]] }, a = 'ta' + (UID++), b = 'ta' + (UID++);
  out(`<g transform="translate(540 790) scale(1.04)">`); if (u <= 0) { rue(t, o); out('</g>'); return; }
  fillOnly(R(-1500, -1500, 3000, 3600), MORT); out(`<clipPath id="${a}"><path d="${tache(r1, 1.3)}"/></clipPath><clipPath id="${b}"><path d="${tache(r2, 2.6)}"/></clipPath>`);
  KS = 0; out(`<g clip-path="url(#${a})" opacity=".5">`); rue(t, o); out('</g>'); KS = 1; out(`<g clip-path="url(#${b})">`); rue(t, o); out('</g></g>');
  if (t > K.glau) { const y = lerp(-420, 262, Math.min(1.05, bounce(t - K.glau))); for (const x of [300, 780]) line([[x, -20], [x, y]], 5, C.ink, 'stroke-dasharray="11 6"'); shadow(R(150, y, 780, 196, 6), 10, 9, C.wallS); shape(R(150, y, 780, 196, 6), C.cream, 4.6); fillOnly(R(166, y + 16, 26, 164), C.red); txt(560, y + 150, 'GLAUCOME', 158, { w: 900, anchor: 'middle', ls: 3 }); }
}
// ---------- cent yeux ----------
const SAIT = [27, 54, 81];
function cent(t) {
  fillOnly(R(0, 0, 1080, 1920), C.ground); const y0 = 236; out(`<g transform="rotate(${(.55 * Math.sin((t - K.etu) * 2.1)).toFixed(3)} 540 -60)">`); for (const x of [200, 880]) line([[x, -20], [x, y0]], 5, C.ink, 'stroke-dasharray="11 6"'); shadow(R(66, y0, 912, 1150, 8), 13, 11, C.groundD); shape(R(66, y0, 912, 1150, 8), C.cream, 4.6);
  fillOnly(R(92, y0 + 28, 26, 236), C.red); if (t > K.cent) txt(144, y0 + 156, '97 SUR 100', ajuste('97 SUR 100', 800, 176, 2), { w: 900, ls: 2 }); if (t > K.cent + .3) txt(144, y0 + 250, 'NE LE SAVAIENT PAS', ajuste('NE LE SAVAIENT PAS', 800, 96, 1), { w: 900, ls: 1 });
  for (let i = 0; i < 100; i++) { const c = i % 10, l = Math.floor(i / 10), x = 142 + c * 84.4, y = y0 + 330 + l * 74, f = SAIT.includes(i) ? 0 : ss(seg(t, K.cent + (c + l) * .055, K.cent + .22 + (c + l) * .055)), sait = SAIT.includes(i) && t > K.nsav;
    const h = 25 * (1 - f); if (f > .85) { out(`<path d="M${f1(x - 31)} ${y}Q${f1(x)} ${y + 24} ${f1(x + 31)} ${y}M${f1(x - 18)} ${y + 13}l-6 11M${f1(x)} ${y + 15}v13M${f1(x + 18)} ${y + 13}l6 11" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`); continue; }
    if (sait) shape(R(x - 40, y - 34, 80, 68, 10), C.tealL, 3.4); const id = 'oe' + (UID++), d = `M${f1(x - 32)} ${y}Q${f1(x)} ${f1(y - h * 1.7)} ${f1(x + 32)} ${y}Q${f1(x)} ${f1(y + h * 1.7)} ${f1(x - 32)} ${y}Z`; shape(d, '#fff', 0); out(`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`); const rg = Math.round(9 * Math.sin(Math.floor((t + l * .03 + c * .02) / .55) * 2.4 + (sait ? i : 0))); shape(E(x + rg, y, 15), sait ? C.teal : C.blushD, 3); shape(E(x + rg, y, 6), C.ink, 0); out('</g>'); shape(d, null, 4); }
  txt(522, y0 + 1106, 'Tema, Ghana : 362 malades, étude 2006-2008', 38, { fam: FONT.sans, w: 600, anchor: 'middle' }); out('</g>');
}
// ---------- l'hôpital ----------
const PX = [150, 410, 670, 930];
function lettreE(x, y, s, r) { out(`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s / 5})">`); fillOnly('M-2.5 -2.5H2.5V-1.5H-1.5V-.5H2.5V.5H-1.5V1.5H2.5V2.5H-2.5Z', C.ink); out('</g>'); }
function hopital(t) {
  const z = 1 + .012 * seg(t, K.hop, 60); out(`<g transform="translate(540 790) scale(${z.toFixed(4)}) translate(-540 -790)">`);
  fillOnly(R(-600, -600, 2300, 3400), C.ground); for (let k = 0; k < 24; k++) out(`<circle cx="${(k * 173) % 1300 - 100}" cy="${(k * 97) % 190 + 6}" r="${2 + k % 3}" fill="${C.sunL}" opacity=".7"/>`);
  shape(R(30, 226, 1020, 1700), C.wallD, 4.5); shape(R(0, 196, 1080, 42, 4), C.blushD, 4); enseigne(84, 268, 'FAITES EXAMINER VOS YEUX', 'Dès 40 ans, plus tôt si un parent a un glaucome.');
  shadow(R(70, 780, 940, 176, 6), 10, 8, C.wallS); shape(R(70, 780, 940, 176, 6), C.blushD, 4); shape(R(84, 794, 912, 148), C.cream, 3); [[116, 0], [96, 90], [78, 180], [64, 270], [52, 0], [42, 90], [34, 180]].forEach(([s, r], i) => lettreE([170, 316, 446, 562, 664, 754, 832][i], 868, s, r)); const cur = 170 + 662 * ss(seg(t, K.hop + .8, K.hop + 4)); shape(`M${f1(cur)} 940l-20 30h40Z`, C.red, 3.4);
  PX.forEach((x, i) => { out(`<g transform="translate(${x} 1370) scale(.9)">`); personne(i, 0, 0, t, () => {}); visage(0, -262 + Math.sin(t * 2 + i * 1.7) * 2.2, ss(seg(t, K.hop + .5 + i * .16, K.hop + .85 + i * .16))); out('</g>'); const k = backE(seg(t, K.exam + i * .22, K.exam + .28 + i * .22), 2.2); if (k > 0) { shape(E(x + 74, 1290, 40 * k), C.cream, 3.6); coche(x + 74, 1290, .3 * k); } });
  shape(R(-600, 1366, 2300, 700), C.blush, 4.2); for (let y = 1420; y < 2000; y += 74) for (let x = -560 + (y / 74 % 2 | 0) * 90; x < 1700; x += 180) out(`<path d="M${x} ${y}h150" stroke="${C.blushD}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`); shape(R(-600, 1356, 2300, 26, 4), C.blushD, 4); out('</g>');
}
// ---------- l'ouvrier de l'ouverture ----------
function perplexe(t) {
  const y = 1330 + 900 * ei(seg(t, K.pivot - .25, K.pivot + .3)), l = steps([[.5, 0], [1.1, -24], [1.9, -24], [2.4, 22], [3.1, 22], [3.5, 0]], t, ss);
  out(`<g transform="translate(300 ${f1(y)})">`); shape(R(-190, 0, 380, 32, 5), C.blush, 5); for (const x of [-150, 150]) line([[x, 32], [x, 900]], 12); worker(0, 0, { s: 5.2, cap: C.teal, lean: l * .45, front: [lerp(20, 168, seg(t, .5, .9)), -26 + 6 * Math.sin(t * 11)], back: [-36, 60] }); out('</g>');
  if (t > .15 && t < K.pivot - .1) plaque(530, 1062, 'AU FOND DE L\'ŒIL', null, { size: 62 });
}
// ---------- montage ----------
function regler() {
  K = { pivot: FIN('v01') + .2, part: V('v02') - .1, titre: V('v02') + .1, cor: V('v03'), iris: V('v04'), cris: V('v05'), ret: V('v06'), optq: V('v07'), cerv: M('v07', 6), eau: V('v08'), sale: V('v09') + .2, nerf: M('v09', TL.words.v09.length - 3), vue: V('v10') - .45, glau: V('v11') + .1, etu: V('v12') - .35, cent: M('v12', 5), nsav: 0, hop: V('v13') - .3, exam: 0 };
  K.nsav = M('v12', TL.words.v12.length - 5); K.exam = M('v13', TL.words.v13.length - 3); const f = K.nerf + .1; K.fil = [f, f + .42, f + .84, null, null, null, f + 1.05, f + .63, f + .21];
  const v = K; cam = camera([[0, XS, 0, .7], [v.pivot, XS, 0, .665], [v.pivot + .75, XS, 0, .6], [v.titre + .9, -1560, -330, .40], [v.cor - .75, -1530, -320, .41], [v.cor + .35, -1090, 10, 1.0], [v.iris - .35, -1060, 0, 1.06], [v.iris + .5, -760, 20, 1.14], [v.cris - .3, -740, 30, 1.18], [v.cris + .5, -330, 60, 1.14], [v.ret - .4, -300, 60, 1.16], [v.ret + .5, 560, 40, 1.12], [v.optq - .8, 590, 40, 1.18], [v.optq - .05, 1500, 20, .96], [v.cerv + .05, 1600, 10, .97], [v.cerv + .75, 2860, -190, .9], [FIN('v07') + .25, 2880, -190, .95], [FIN('v07') + 1.05, 1360, -100, .183], [v.eau + .1, 1300, -100, .187], [v.eau + 1.05, -590, -330, 1.34], [v.nerf - .75, -590, -330, 1.42], [v.nerf - .05, 960, 10, 1.3], [60, 970, 20, 1.42]]);
}
filmer({ dur: 60, scene(t) {
  if (!K) regler();
  if (t < K.vue) { const c = cam(t), a = cam(t - 1 / 48), b = cam(t + 1 / 48), ang = 180 * (1 - eio(seg(t, K.pivot, K.pivot + .75))); flou(Math.abs(b.x - a.x) * c.z, Math.abs(b.y - a.y) * c.z, () => monde(t, c, ang)); if (t < K.pivot + .3) perplexe(t); }
  else if (t < K.etu) vue(t); else if (t < K.hop) cent(t); else hopital(t);
  for (const a of [K.vue, K.etu, K.hop]) if (t > a - .3 && t < a + .36) paupieres(cligne(t, a));
} });
