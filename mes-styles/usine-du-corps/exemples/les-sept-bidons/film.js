// LES SEPT BIDONS · 60 s. Ocre = déchets, bleu pâle = eau, crème = protéines, vermillon = sang et danger, turquoise = secours.
// Tout se cale sur la voix : V(id) = début de la réplique, FIN(id) = fin, M(id, n) = début du mot n.
const V = i => TL.voice.find(v => v.id === i).t, FIN = i => { const v = TL.voice.find(v => v.id === i); return v.t + v.dur; }, M = (i, n) => TL.words[i][n][1];
let K, camA, camB; const MORT = '#8B93A8', EAU2 = '#9FB6E0';
const trait = (d, w, col, x = '') => out(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`);
const gr = (tf, f, x = '') => { out(`<g transform="${tf}" ${x}>`); f(); out('</g>'); };
const clip = (d, f) => { const id = 'cl' + (UID++); out(`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`); f(); out('</g>'); };
// ---------- objets ----------
function bidon(x, y, k, niv, o = {}) {                    // bidon de 20 litres ; (x, y) = milieu du fond
  gr(`translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${k})`, () => {
    const d = 'M-62 0Q-70 0 -70 -10V-138Q-70 -152 -58 -160L-34 -178Q-28 -182 -18 -182H56Q70 -182 70 -168V-10Q70 0 62 0Z', trou = 'M-14 -164H44Q50 -164 50 -158V-150Q50 -144 44 -144H-26Q-32 -144 -28 -150Z';
    if (o.fantome) { trait(d, 4, C.blushD, 'stroke-dasharray="14 11" opacity=".75"'); return; }
    fillOnly(d, C.cream); if (niv > 0) clip(d, () => { const h = -138 * niv, w = o.t || 0; fillOnly(`M-80 10V${f1(h)}Q-40 ${f1(h - 7 * Math.sin(w * 5))} 0 ${f1(h)}T80 ${f1(h)}V10Z`, EAU2); fillOnly(R(-60, h + 12, 13, Math.max(0, -h - 30), 6), '#fff', 'opacity=".55"'); });
    shape(d, null, 4.6); shape(trou, o.fond || C.wall, 3.6); shape(R(-62, -194, 32, 22, 5), C.red, 3.8); out(`<path d="M-40 -112L44 -32M44 -112L-40 -32" stroke="${C.ink}" stroke-width="3" opacity=".28" stroke-linecap="round"/>`);
  });
}
function bouteille(x, y, k, niv, t = 0, ouverte) {
  gr(`translate(${f1(x)} ${f1(y)}) scale(${k})`, () => { const d = 'M-42 0Q-50 0 -50 -10V-118Q-50 -150 -18 -172V-206H18V-172Q50 -150 50 -118V-10Q50 0 42 0Z'; fillOnly(d, C.cream); if (niv > 0) clip(d, () => { const h = -140 * niv; fillOnly(`M-60 10V${f1(h)}Q-25 ${f1(h - 6 * Math.sin(t * 6))} 0 ${f1(h)}T60 ${f1(h)}V10Z`, C.sun); fillOnly(R(-40, h + 10, 11, Math.max(0, -h - 26), 5), C.sunL); }); shape(d, null, 4.4); if (!ouverte) shape(R(-22, -226, 44, 24, 4), C.red, 3.8); });
}
const REIN = 'M12 -50C-26 -56 -44 -26 -44 2C-44 34 -24 54 8 50C32 46 34 26 20 14C10 6 10 -6 20 -14C34 -26 34 -46 12 -50Z';
function rein(x, y, k, s, col, o = {}) { gr(`translate(${f1(x)} ${f1(y)}) scale(${(k * s).toFixed(4)} ${k})`, () => { shape(REIN, col, 5); if (!o.nu) { out(`<path d="M-26 -18Q-32 2 -24 24" stroke="${o.clair || C.redL}" stroke-width="6" fill="none" stroke-linecap="round"/>`); } }); }
function deuxReins(cx, cy, k, cg, cd, t = 0) {            // fenêtre dans le dos : colonne, gros vaisseau, deux reins
  const w = 156 * k, h = 128 * k; fillOnly(R(cx - w / 2, cy - h / 2, w, h, 16 * k), C.ground);
  clip(R(cx - w / 2, cy - h / 2, w, h, 16 * k), () => { for (let i = -1; i < 5; i++) shape(R(cx - 10 * k, cy - h / 2 + (i * 28 + 4) * k, 20 * k, 20 * k, 5 * k), C.wallS, 2.6); for (const s of [-1, 1]) trait(`M${cx + s * 15 * k} ${cy - h}V${cy + 2 * k}Q${cx + s * 20 * k} ${cy + 4 * k} ${cx + s * 32 * k} ${cy + 1 * k}`, 9 * k, C.red); });
  const b = 1 + .02 * Math.sin(t * 7); rein(cx - 44 * k, cy + 2 * k, .74 * k * b, 1, cg, { clair: cg === MORT ? '#B9BFCE' : C.redL }); rein(cx + 44 * k, cy + 2 * k, .74 * k * b, -1, cd, { clair: cd === MORT ? '#B9BFCE' : C.redL }); shape(R(cx - w / 2, cy - h / 2, w, h, 16 * k), null, 4);
}
// ---------- la voisine, en pied : elle danse, se retourne, s'assoit ----------
function voisine(x, y, k, t, o = {}) {
  const a = o.assise || 0, e = (o.elan === undefined ? 1 : o.elan) * (1 - a), w = t * 6.2, sw = 17 * Math.sin(w) * e, bo = 9 * Math.abs(Math.sin(w)) * e, tour = o.tour === undefined ? 1 : o.tour, dos = o.dos, P = '#8A5436';
  const bras = (pts, w1) => { line(pts, w1 + 8); line(pts, w1, C.sun); const h = pts[2]; shape(E(h[0], h[1], 17), P, 3.6); };
  gr(`translate(${x} ${y}) scale(${(k * tour).toFixed(4)} ${k})`, () => {
    const Y = a * 118, hx = sw, hy = -330 + bo + Y, sx = -sw * .45 + a * 16, sy = -515 + bo * .6 + Y + a * 14;
    const pied = s => a > .5 ? [[hx + s * 40, hy + 26], [s * 62 + 44, -128], [s * 62 + 44, -8]] : [[hx + s * 40, hy], [s * 46 + hx * .5, -165 + bo], [s * 48, -8 - (s * Math.sin(w) > .55 ? 16 * e : 0)]];
    for (const s of [-1, 1]) { const p = pied(s); line(p, 40); line(p, 31, P); shape(R(p[2][0] - 24, p[2][1] - 6, 58, 20, 9), C.ink, 0); }
    if (a > .5) shape(`M${f1(hx - 94)} ${f1(hy - 40)}Q${f1(hx)} ${f1(hy - 66)} ${f1(hx + 88)} ${f1(hy - 40)}L156 -156Q160 -108 140 -96H-72Q-104 -120 ${f1(hx - 94)} ${f1(hy - 40)}Z`, C.teal, 4.6);
    else shape(`M${f1(hx - 82)} ${f1(hy - 40)}Q${f1(hx)} ${f1(hy - 62)} ${f1(hx + 82)} ${f1(hy - 40)}L${f1(hx * .2 + 112)} -128Q0 ${-106} ${f1(hx * .2 - 112)} -128Z`, C.teal, 4.6);
    for (const [u, v] of [[-.5, .25], [.1, .3], [.6, .2], [-.2, .62], [.42, .68], [-.66, .72]]) { const q = a > .5 ? [u * 80 + 12, lerp(hy - 30, -112, v)] : [hx * (1 - v) + u * lerp(80, 104, v), lerp(hy - 40, -132, v)]; fillOnly(E(q[0], q[1], 12), C.tealL); fillOnly(E(q[0], q[1], 5), C.tealD); }
    const bb = (s, dev) => { const A = [sx + s * 78, sy + 14]; if (a > .5) return bras([A, [sx + s * 98 + 10, sy + 116], [s * 60 + 52, -172]], 34); const h = Math.sin(w + (s > 0 ? 0 : Math.PI)) * e; bras([A, [sx + s * (122 - 8 * h), sy + 66 - 46 * h], [sx + s * (104 + 22 * h), sy - 6 - 84 * h * e + 96 * (1 - e)]], 34); };
    if (dos) { bb(-1); bb(1); }
    shape(`M${f1(hx - 80)} ${f1(hy - 26)}L${f1(sx - 96)} ${f1(sy + 26)}Q${f1(sx - 94)} ${f1(sy - 14)} ${f1(sx - 46)} ${f1(sy - 18)}H${f1(sx + 46)}Q${f1(sx + 94)} ${f1(sy - 14)} ${f1(sx + 96)} ${f1(sy + 26)}L${f1(hx + 80)} ${f1(hy - 26)}Q${f1(hx)} ${f1(hy - 6)} ${f1(hx - 80)} ${f1(hy - 26)}Z`, C.sun, 4.6);
    if (dos) deuxReins((sx + hx) / 2, sy + 88, .94, C.redD, C.redD, t);
    const tx = sx * .9 + a * 12, ty = sy - 84 + a * 18; shape(R(tx - 25, ty + 40, 50, 44, 8), P, 4);
    gr(`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(-sw * .35 + a * 13)})`, () => { shape(E(0, 0, 56, 64), P, 4.4);
      if (dos) { shape('M-66 6Q-78 -92 0 -94Q78 -92 66 6Q40 40 0 42Q-40 40 -66 6Z', C.red, 4.4); shape('M-6 24L-24 82L-2 74L4 28ZM6 24L26 76L6 80L-2 28Z', C.redD, 4); shape(E(0, 22, 15, 12), C.red, 4); trait('M-50 -34Q0 -66 50 -34', 8, C.sunL); }
      else { shape('M-66 -4Q-76 -88 0 -92Q76 -88 66 -4Q0 -50 -66 -4Z', C.red, 4.4); shape(E(58, -68, 23, 18), C.red, 4); trait('M-46 -52Q0 -76 46 -50', 8, C.sunL);
        for (const s of [-1, 1]) { if (a > .5) trait(`M${s * 22 - 11} 4Q${s * 22} 12 ${s * 22 + 11} 4`, 4.6, C.ink); else { shape(E(s * 22, 4, 11, Math.sin(t * 1.9) > .985 ? 1.5 : 9.5), C.cream, 2.6); shape(E(s * 22, 4, 4.8), C.ink, 0); } } trait(a > .5 ? 'M-14 36Q0 28 14 36' : 'M-18 28Q0 46 18 28', 4.8, C.ink); if (a > .5) { shape('M70 -26Q80 -8 70 -2Q60 -8 70 -26Z', C.eau, 3); } } });
    if (!dos) { bb(-1); bb(1); }
  });
}
function poule(x, y, k, t, vive) { const p = vive ? Math.max(0, Math.sin(t * 7)) * 26 : 0; gr(`translate(${f1(x)} ${f1(y)}) scale(${k})`, () => { line([[-6, -22], [-10, 0]], 4, C.sunD); line([[10, -22], [8, 0]], 4, C.sunD); shape('M-48 -72Q-40 -18 4 -18Q46 -20 42 -62Q20 -46 -8 -56Q-30 -64 -48 -72Z', C.cream, 3.8); gr(`rotate(${p} 34 -50)`, () => { shape('M20 -50Q26 -96 46 -96Q64 -92 58 -72L50 -44Z', C.cream, 3.8); shape('M38 -94Q36 -110 46 -104Q52 -114 58 -98Z', C.red, 3); shape('M61 -86L78 -78L60 -74Z', C.sun, 3); out(`<circle cx="50" cy="-84" r="3.4" fill="${C.ink}"/>`); }); }); }
// ---------- la cour ----------
const palme = (a, L, dy) => { const c = Math.cos(a), s = Math.sin(a), X = c * L, Y = s * L + dy; shape(`M0 0Q${f1(X * .5 - s * 40)} ${f1(Y * .4 - 96)} ${f1(X)} ${f1(Y)}Q${f1(X * .5)} ${f1(Y * .4 - 28)} 0 0Z`, C.tealD, 4); };
const PLACE = []; for (let i = 0; i < 4; i++) PLACE.push([462 + i * 148, 1130]); for (let i = 0; i < 3; i++) PLACE.push([536 + i * 148, 938]);
function decor(t, h) {                                    // h = heure : le soleil traverse le ciel, les jours défilent
  fillOnly(R(-3000, -3000, 7000, 7000), C.wall); const a = Math.PI * (h % 1), sx = 540 - 620 * Math.cos(a), sy = 900 - 320 * Math.sin(a); for (let i = 0; i < 12; i++) { const b = i * Math.PI / 6 + t * .15; gline([[sx + Math.cos(b) * 92, sy + Math.sin(b) * 92], [sx + Math.cos(b) * 120, sy + Math.sin(b) * 120]], 11, C.sun); } shape(E(sx, sy, 74), C.sun, 4.6);
  shape(R(-3000, 860, 7000, 260), C.blushL, 4.6); for (let y = 0; y < 4; y++) for (let i = -8; i < 16; i++) out(`<path d="M${i * 130 + (y % 2) * 65} ${900 + y * 56}h78" stroke="${C.blush}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`);
  shape(R(-3000, 838, 7000, 30, 4), C.blush, 4.4);
  shape('M986 1090Q1010 780 962 596L994 592Q1060 800 1046 1090Z', C.blushD, 4.4); gr(`translate(978 590) rotate(${f1(2 * Math.sin(t * 1.4))})`, () => { for (const [q, L, d] of [[2.7, 230, 90], [.42, 230, 90], [3.5, 220, 60], [-.36, 220, 60], [-1.15, 170, 20], [-2, 170, 20]]) palme(q, L, d); });
  fillOnly(R(-3000, 1090, 7000, 4000), C.blush); line([[-3000, 1090], [4000, 1090]], 4.6); for (let i = 0; i < 26; i++) out(`<path d="M${hash(i) * 1300 - 100} ${1110 + hash(i + 40) * 760}h${20 + hash(i + 9) * 44}" stroke="${C.blushD}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`);
}
function pancarte(y, gros, petit, bat = 0) {              // pancarte pendue à deux chaînes
  const w = 800, x = 118, h = 262; for (const q of [x + 90, x + w - 90]) line([[q, -900], [q, y]], 5, C.ink, 'stroke-dasharray="11 6"'); gr(`translate(0 ${f1(bat)})`, () => { shadow(R(x, y, w, h, 7), 11, 10, C.wallS); shape(R(x, y, w, h, 7), C.cream, 4.8); fillOnly(R(x + 20, y + 20, 26, h - 40), petit ? C.sun : C.red); txt(x + w / 2 + 14, y + (petit ? 168 : 194), gros, petit ? 176 : 182, { w: 900, anchor: 'middle', ls: 4 }); if (petit) txt(x + w / 2 + 14, y + 230, petit, 46, { fam: FONT.sans, w: 800, anchor: 'middle' }); });
}
function cour1(t) {
  const c = camA(t); objectif(c); out(versEcran(c)); decor(t, .56 + t * .006);
  if (c.z < 3) { for (let i = 0; i < 7; i++) { const a = K.b0 + i * K.bp, u = t - a; if (u < 0) continue; const [x, y] = PLACE[i], d = u < .16 ? -620 * (1 - ei(u / .16)) : -22 * Math.exp(-(u - .16) * 9) * Math.abs(Math.sin((u - .16) * 16)); bidon(x, y + d, 1, ss(seg(u, .12, .62)), { t: t + i, fond: i < 4 ? C.blushL : C.blushL }); }
    pancarte(lerp(-420, 246, Math.min(1.05, bounce(t - K.pan))), '7 BIDONS', 'DE 20 LITRES, CHAQUE JOUR');
    const u = t - K.bout; if (u > 0) { bouteille(590, 1352 + (u < .16 ? -900 * (1 - ei(u / .16)) : -16 * Math.exp(-(u - .16) * 9) * Math.abs(Math.sin((u - .16) * 16))), 1.02, .9 * ss(seg(u, .1, .5)), t); if (u > .1) plaque(676, 1216, '1 BOUTEILLE', null, { size: 56 }); } poule(410 + 26 * Math.sin(t * .7), 1330, 1, t, true); }
  const q = seg(t, K.tour, K.tour + .42), dos = q > .5; voisine(222, 1306, 1.06, t, { tour: Math.max(.06, Math.abs(Math.cos(q * Math.PI))), dos, elan: 1 - ss(seg(t, K.tour - .2, K.tour + .2)) });
  if (t > K.tour + .45 && c.z < 6) { plaque(222 - 118, 700, 'LES REINS', null, { n: 1, size: 21 }); }
  out('</g>'); KS = 1; ZL = 1;
}
const restent = t => { let n = 7; for (const a of K.perd) if (t > a) n--; return n; };
function cour2(t) {                                       // plan signature : même cour, plan fixe, les jours filent
  const a = ss(seg(t, K.assis, K.assis + .5)), vit = t < K.assis ? 1 : 0, h = .22 + (Math.min(t, K.assis) - K.cour) * .62 + (t > K.assis ? .02 * (t - K.assis) : 0); decor(t, h);
  const jour = Math.sin(Math.PI * (h % 1)); if (jour < .45) fillOnly(R(-10, -10, 1100, 1940), C.groundD, `opacity="${f1((.45 - jour) * 110) / 100}"`);
  for (let i = 6; i >= 0; i--) { const p = K.perd[6 - i], u = p === undefined ? -1 : t - p, [x, y] = PLACE[i]; if (u > .34) bidon(x, y, 1, 0, { fantome: true }); else bidon(x, y, 1, 1 - ei(seg(u, -.55, .1)), { t: t + i, fond: C.blushL, rot: u > 0 ? 6 * Math.sin(u * 40) : 0 }); if (u > .07 && u < .5) for (let j = 0; j < 7; j++) { const g = j * .9 + i; shape(E(x + Math.cos(g) * 160 * u, y - 80 + Math.sin(g) * 90 * u + 420 * u * u, 9 * (1 - u)), C.eau, 3); } }
  const n = restent(t), der = Math.max(K.cour, ...K.perd.filter(p => p < t)); pancarte(246, n > 1 ? n + ' BIDONS' : '1 BIDON', null, -26 * Math.exp(-(t - der) * 7) * Math.abs(Math.sin((t - der) * 18)));
  if (a > .3) bidon(196, 1306, 1.12, 0, { rot: 0, fond: C.blush }); voisine(222, 1306, 1.06, t, { assise: a > .5 ? 1 : 0, elan: vit * (1 - .35 * seg(t, K.perd[3], K.assis)) }); poule(880 + 40 * Math.sin(Math.min(t, K.assis) * 1.3), 1392, 1, t, vit);
  if (t > K.cour + .3 && t < K.assis) plaque(470, 1190, 'AU FIL DES ANNÉES', null, { size: 64, sh: C.blushD });
  if (t > K.panne) { const s = 'INSUFFISANCE RÉNALE', k = backE(seg(t, K.panne, K.panne + .2), 1.6); gr(`translate(700 1212) scale(${f1(k * 100) / 100}) translate(-700 -1212)`, () => { const w = 640, x = 372; shadow(R(x, 1156, w, 108, 5), 8, 7, C.blushD); shape(R(x, 1156, w, 108, 5), C.cream, 4.2); fillOnly(R(x + 12, 1168, 20, 84), C.red); txt(x + w / 2 + 16, 1236, s, ajuste(s, w - 80, 80, 1), { w: 900, anchor: 'middle', ls: 1 }); }); }
}
// ---------- l'intérieur du rein : un million de tamis ----------
const mini = (x, y, t, i) => { trait(`M${x - 34} ${y - 26}H${x + 34}`, 13, C.red); shape(`M${x - 27} ${y - 14}H${x + 27}L${x + 7} ${y + 17}H${x - 7}Z`, C.wall, 3); trait(`M${x - 20} ${y - 6}H${x + 20}M${x - 13} ${y - 14}V${y + 4}M${x} ${y - 14}V${y + 10}M${x + 13} ${y - 14}V${y + 4}`, 2.4, C.ink); const u = (t * 1.3 + hash(i)) % 1; fillOnly(E(x, y + 20 + u * 16, 5 * (1 - u * .5)), i % 4 ? C.eau : C.sun); };
function million(t) {
  const u = seg(t, K.mil, K.mil + .45), z = Math.exp(lerp(0, Math.log(9.5), ei(seg(t, K.pousse, K.atel)))), k = 11; KS = Math.pow(z, -.6);
  fillOnly(R(-10, -10, 1100, 1940), C.ground); gr(`translate(540 790) scale(${z.toFixed(4)})`, () => { gr(`scale(${k})`, () => { trait(REIN, 9, C.ink); trait(REIN, 7.4, C.blush); fillOnly(REIN, C.groundD); });
    out(`<clipPath id="re"><path d="${REIN}" transform="scale(${k * .97})"/></clipPath><g clip-path="url(#re)">`); let i = 0; for (let y = -7; y < 8; y++) for (let x = -6; x < 6; x++, i++) { const X = x * 88 + (y & 1) * 44 , Y = y * 88, d = Math.hypot(X, Y) / 700; if (z > 3 && Math.hypot(X, Y) > 1000 / z) continue; if (t > K.mil + d * .55) mini(X, Y, t, i); } out('</g>');
    if (u < 1) { out(`<path d="${REIN}" transform="scale(${k * (1 - ei(u)) + .001})" fill="${C.redD}"/>`); } });
  KS = 1; if (t > K.sig && z < 3) { const y = lerp(-300, 262, Math.min(1.05, bounce(t - K.sig))); for (const q of [250, 830]) line([[q, -20], [q, y]], 5, C.cream, 'stroke-dasharray="11 6"'); shadow(R(120, y, 840, 196, 6), 11, 9, C.groundD); shape(R(120, y, 840, 196, 6), C.cream, 4.8); txt(540, y + 146, '1 MILLION DE TAMIS', ajuste('1 MILLION DE TAMIS', 780, 150, 2), { w: 900, anchor: 'middle', ls: 2 }); }
}
// ---------- l'atelier du tamis ----------
const TROUS = [-190, 10, 200], filet = x => -66 + 84 * (1 - (x / 312) ** 2), HV = [-340, -64];
const ouvert = (i, t) => 50 * ss(seg(t, K.trou[i], K.trou[i] + .7)) * (1 + .03 * Math.sin(t * 9 + i));
const CONDUITES = [830, 1010, 1190];
function chemin(i) {                                     // eau et déchets : du sang au tamis, du tamis au tuyau, puis retour au sang ou bouteille
  const dech = i % 5 === 0, xi = -262 + 524 * hash(i * 3.1), y = -300 + 150 * hash(i + 7), p = [[-1000, y], [xi - 90, y], [xi, filet(xi)], [xi * .55, 150], [xi * .13, 320], [xi * .13, 700]];
  if (dech || i % 17 === 1) p.push([xi * .1, 1640], [0, 1700], [0, 2050]); else { const c = CONDUITES[i % 3]; const vx = 412 + 116 * hash(i * 1.7); p.push([10, c], [384, c], [vx, c - 60], [vx, -170], [vx + 90, -200], [1100, -200]); } return { p, L: lens(p), dech };
}
const CH = []; for (let i = 0; i < 340; i++) CH.push(chemin(i));
const goutteE = (x, y, r) => { shape(E(x, y, r), C.eau, 2.8); fillOnly(E(x - r * .3, y - r * .3, r * .3), '#fff'); }, dechet = (x, y, r) => { shape(PL([0, 1, 2, 3, 4, 5].map(j => [x + Math.cos(j * 1.05) * r, y + Math.sin(j * 1.05) * r])) + 'Z', C.sun, 2.8); fillOnly(E(x - r * .25, y - r * .25, r * .25), C.sunL); };
const prot = (x, y, rot, k = 1) => gr(`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${k})`, () => { shape('M-34 -22Q-34 -36 -18 -34Q0 -46 16 -34Q36 -34 34 -12Q46 6 30 20Q22 38 0 30Q-22 40 -30 20Q-46 4 -34 -22Z', C.cream, 3.8); trait('M-16 -10Q-4 -22 6 -8T20 6M-18 12Q-6 4 4 16', 3.4, C.breadD); });
function particules(t) {
  const v = 330, pas = .105, n0 = Math.floor(t / pas) + 200; for (let j = 0; j < 118; j++) { const n = n0 - j, i = ((n % 340) + 340) % 340, c = CH[i], s = (t - (n - 200) * pas) * v; if (s > c.L[c.L.length - 1]) continue; const [x, y] = along(c.p, c.L, s); if (!inV(x - 20, y - 20, 40, 40)) continue; c.dech ? dechet(x, y, 17) : goutteE(x, y, 13); }
}
function sang(t) {
  const x0 = VB[0], x1 = VB[2], b = K.tens && t > K.tens ? 13 * Math.max(0, Math.sin((t - K.tens) * 10)) * seg(t, K.tens, K.tens + .4) : 0;
  if (inV(-2000, HV[0] - 60, 4000, 420)) { const a = HV[0] - b, d = HV[1]; fillOnly(R(x0, a, x1 - x0, d - a), C.redD); for (const y of [a - 18, d + 2]) { if (y > a) { for (const [q, w] of [[x0, -330 - x0], [330, x1 - 330]]) if (w > 0) shape(R(q, y, w, 32), C.red, 4.4); } else shape(R(x0, y - 14, x1 - x0, 32), C.red, 4.4); }
    for (let i = 0; i < 26; i++) { const x = ((t * 330 + i * 92 + 40 * hash(i)) % 2400) - 1200, y = -306 + 190 * hash(i * 7.7) + 8 * Math.sin(t * 3 + i); if (inV(x - 40, y - 40, 80, 80)) globule(x, y, 1.25); } }
}
function proteines(t) {
  for (let i = 0; i < 12; i++) { const P = 2700, s = t * 330 + i * 225, tour = Math.floor(s / P), x = (s % P) - 1200, h = (i + tour) % 3, tr = TROUS[h], tpass = t - (x - tr) / 330, fuit = x > tr && tpass > K.fuite - 1.1 && ouvert(h, tpass) > 34, yy = -118 - 26 * Math.abs(Math.sin(x * .017 + i));
    if (!fuit) { if (inV(x - 60, yy - 60, 120, 120)) prot(x, yy, x * .25 + i * 40); continue; }
    const p = [[tr, -118], [tr, filet(tr) + 20], [tr * .5, 170], [tr * .1, 330], [tr * .1, 1640], [0, 1700], [0, 2050]], L = lens(p), q = (t - tpass) * 330; if (q > L[6]) continue; const [a, b] = along(p, L, q); if (inV(a - 60, b - 60, 120, 120)) prot(a, b, q * .3, b > 250 ? .86 : 1); }
}
function mailles(t) {                                     // le tamis de cuisine, vu de côté : cercle de bois, toile métallique
  const T = TROUS.map((x, i) => [x, ouvert(i, t)]), libre = x => T.every(([q, w]) => w < 4 || Math.abs(x - q) > w), Y = x => filet(x) + (t > K.tens ? 7 * Math.max(0, Math.sin((t - K.tens) * 10)) : 0);
  { let d = `M-316 -68`; for (let x = -312; x <= 312; x += 24) d += `L${x} ${f1(Y(x))}`; fillOnly(d + 'L316 -68Z', C.redD); }
  for (const e of [0, 17, 34]) { let run = []; for (let x = -312; x <= 312; x += 6) { if (libre(x)) run.push([x, Y(x) + e]); else { if (run.length > 1) line(run, 5.4, C.ink); run = []; } } if (run.length > 1) line(run, 5.4, C.ink); }
  for (let x = -306; x <= 306; x += 18) if (libre(x)) line([[x, Y(x) - 2], [x, Y(x) + 36]], 4.2, C.ink);
  for (const [q, w] of T) if (w > 4) for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const x = q + s * w; line([[x, Y(x) + j * 17], [x - s * (12 + 5 * j), Y(x) + j * 17 + 14 + 7 * (j % 2)]], 5.4, C.red); }
  for (const s of [-1, 1]) shape(R(s > 0 ? 306 : -346, -118, 40, 112, 6), C.blush, 4.6);
}
function agresseurs(t) {
  if (t > K.tens - .4 && t < K.cour) { const y = lerp(-1000, -458, Math.min(1.05, bounce(t - K.tens + .3))), v = .2 + .72 * ss(seg(t, K.tens, K.tens + .7)) + (t > K.tens + .7 ? .03 * Math.sin(t * 30) : 0); line([[TROUS[0] - 190, -1200], [TROUS[0] - 190, y]], 5); gauge(TROUS[0] - 190, y, 78, v); if (t > K.tens) plaque(-478, -634, 'TENSION', null, { size: 50 });
    const f = 60 * Math.max(0, Math.sin((t - K.tens) * 10)); if (t > K.tens) for (const q of [-240, -140]) gr(`translate(${q} ${f1(-250 + f)})`, () => shape('M-20 -84H20V-14H46L0 44L-46 -14H-20Z', C.red, 4.6)); }
  if (t > K.sucre && t < K.cour) { plaque(-72, -634, 'SUCRE', null, { size: 50 }); for (let i = 0; i < 6; i++) { const u = ((t - K.sucre) * 1.5 + i / 6) % 1, n = Math.floor((t - K.sucre) * 1.5 + i / 6); if (n < 1 && u < i / 6) continue; const x = TROUS[1] + (hash(i * 3 + n) - .5) * 96, y = u < .7 ? lerp(-530, filet(x) - 26, ei(u / .7)) : filet(x) - 26 - 130 * Math.sin((u - .7) / .3 * Math.PI) ; gr(`translate(${f1(x + (u > .7 ? (u - .7) * 200 * (i % 2 ? 1 : -1) : 0))} ${f1(y)}) rotate(${f1(u * 220 + i * 40)})`, () => { shape(R(-23, -23, 46, 46, 5), C.redL, 4); fillOnly(R(-14, -14, 13, 13, 3), C.cream); }); } }
  if (t > K.cachet && t < K.cour) { plaque(118, -634, 'ANTIDOULEURS', null, { size: 48 }); for (let i = 0; i < 4; i++) { const u = ((t - K.cachet) * 1.25 + i / 4) % 1, n = Math.floor((t - K.cachet) * 1.25 + i / 4); if (n < 1 && u < i / 4) continue; const x = TROUS[2] + (hash(i * 5 + n + 3) - .5) * 80, y = u < .75 ? lerp(-530, filet(x) - 26, ei(u / .75)) : filet(x) - 26 - 90 * Math.sin((u - .75) / .25 * Math.PI); gr(`translate(${f1(x)} ${f1(y)}) rotate(${f1(-40 + u * 160 + i * 60)})`, () => { shape(R(-42, -19, 84, 38, 19), C.cream, 4); fillOnly('M0 -17H23A17 17 0 0 1 23 17H0Z', C.red); line([[0, -17], [0, 17]], 3.4); }); } }
}
function atelier(t) {
  const c = camB(t); objectif(c); out(versEcran(c)); fillOnly(R(-3000, -3000, 6000, 8000), C.ground); for (let i = 0; i < 60; i++) { const x = -900 + 1800 * hash(i * 2.3), y = -1100 + 3500 * hash(i * 5.9); if (inV(x, y, 40, 40)) out(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${5 + 5 * hash(i)}" fill="${C.groundL}" opacity=".6"/>`); }
  // vaisseau du retour, tuyau, entonnoir
  tube([[1300, 1500], [470, 1500], [470, -150]], 170, 80); for (let i = 0; i < 16; i++) { const p = [[1300, 1500], [470, 1500], [470, -190]], L = lens(p), [x, y] = along(p, L, (t * 330 + i * 160) % L[2]); if (inV(x - 40, y - 40, 80, 80)) globule(x + 34 * Math.sin(i * 2.1), y, 1.1); }
  const pw = y => lerp(64, 12, ss(seg(y, CONDUITES[0] - 40, CONDUITES[2] + 60))); shape('M-92 250V1650H92V250Z', C.wall, 5); let d = 'M-64 240'; for (let y = 240; y <= 1650; y += 47) d += `L${f1(-pw(y))} ${y}`; for (let y = 1650; y >= 240; y -= 47) d += `L${f1(pw(y))} ${y}`; fillOnly(d + 'Z', '#DDE6F5');
  shape('M-346 -30L-92 268V300H92V268L346 -30Z', C.wall, 5); fillOnly('M-268 60L-62 262V300H62V262L268 60Q0 170 -268 60Z', '#DDE6F5'); for (const y of [340, 640, 1400]) shape(R(-108, y, 216, 34, 5), C.blush, 4.4);
  for (const y of CONDUITES) { shape(R(78, y - 34, 320, 68), C.wall, 4.6); fillOnly(R(74, y - 20, 330, 40), '#DDE6F5'); for (let j = 0; j < 3; j++) chev(130 + ((t * 160 + j * 100) % 260), y, -90, C.ink, 1.4, .5); shape(R(148, y - 44, 26, 88, 4), C.blush, 4); shape(R(306, y - 44, 26, 88, 4), C.blush, 4); }
  sang(t); mailles(t); particules(t); proteines(t); agresseurs(t);
  // ouvriers : la pompe du retour, le peseur, le guetteur
  shape(R(-430, 1130, 330, 28, 4), C.blush, 4.6); const g = t * 130; gear(-176, 1046, 74, 10, g, C.blushL); line([[-102, 1046], [-88, 1046]], 14); const m = Math.sin(t * 5); worker(-318, 1130, { s: 2.8, cap: C.teal, front: [92 + 24 * m, -8], back: [70 + 24 * m, -4] });
  shape(R(-520, 300, 250, 28, 4), C.blush, 4.6); const pn = t > K.fuite; worker(-400, 300, { s: 2.6, cap: C.teal, lean: pn ? 4 * Math.sin(t * 14) : 0, front: pn ? [150 + 20 * Math.sin(t * 16), 20] : [104, 10], back: pn ? [-150 - 20 * Math.sin(t * 16), -20] : [-20, -10] });
  // le robinet et la bouteille
  shape('M-92 1640H92V1690L34 1716V1752H-34V1716L-92 1690Z', C.blush, 4.8); shape(R(-300, 2100, 600, 34, 5), C.blush, 4.6); bouteille(0, 2100, 1.3, .16 + .74 * ss(seg(t, K.uri - .2, K.uri + 1.6)), t, true); worker(214, 2100, { s: 2.8, flip: true, cap: C.red, front: [120 + 14 * Math.sin(t * 5), 20], back: [-24, 10] });
  if (t < K.r8 && c.y < 400) plaque(-478, -560, 'LE TAMIS', null, { n: 2, size: 72 });
  if (t > K.deb && t < K.eau + .45) { if (t > K.leg[0]) legende(-478, 470, 'EAU', C.eau, 48); if (t > K.leg[1]) legende(-278, 470, 'DÉCHETS', C.sun, 48); if (t > K.leg[2]) legende(-478, -452, 'PROTÉINES', C.cream, 48); }
  if (t > K.eau - .3 && t < K.uri) plaque(-478, 700, "L'EAU REVIENT", null, { n: 3, size: 50 }); if (t > K.uri - .35 && t < K.r8 + .3) plaque(-440, 1900, 'URINE', null, { n: 4, size: 78 });
  if (t > K.fuite + .1) legende(-478, 372, 'PROTÉINES', C.red, 54);
  out('</g>'); KS = 1; ZL = 1;
}
// ---------- dix adultes ----------
function nuque(i, t) { const y = -268 + Math.sin(t * 2 + i * 1.7) * 2.2, c = [C.ink, C.red, C.wallS, C.ink][i]; shape(`M-60 ${y - 4}Q-66 ${y - 82} 0 ${y - 84}Q66 ${y - 82} 60 ${y - 4}Q52 ${y + 44} 0 ${y + 46}Q-52 ${y + 44} -60 ${y - 4}Z`, c, 3.6); if (i === 1) { shape(`M-6 ${y + 26}L-24 ${y + 80}L-2 ${y + 72}L4 ${y + 30}ZM6 ${y + 26}L26 ${y + 74}L6 ${y + 78}L-2 ${y + 30}Z`, C.redD, 3.4); shape(E(0, y + 24, 14, 11), C.red, 3.4); } }
function visage(t, i) { const y = -262 + Math.sin(t * 2 + i * 1.7) * 2.2; for (const s of [-1, 1]) { shape(E(s * 22, y, 11, 9), C.cream, 2.4); shape(E(s * 22, y, 4.8), C.ink, 0); } trait(`M-16 ${f1(y + 27)}Q0 ${f1(y + 42)} 16 ${f1(y + 27)}`, 4.4, C.ink); }
const MAL = 6;
function dix(t) {
  fillOnly(R(-60, -10, 1200, 1940), C.ground); const y0 = 236; for (const x of [230, 800]) line([[x, -20], [x, y0]], 5, C.cream, 'stroke-dasharray="11 6"'); shadow(R(84, y0, 870, 280, 7), 12, 10, C.groundD); shape(R(84, y0, 870, 280, 7), C.cream, 4.8); fillOnly(R(106, y0 + 22, 26, 236), C.red);
  if (t > K.un) txt(150, y0 + 182, '1 ADULTE SUR 10', ajuste('1 ADULTE SUR 10', 780, 190, 2), { w: 900, ls: 2 }); txt(152, y0 + 246, 'Cameroun, environ · revue de 30 études, 2020', 35, { fam: FONT.sans, w: 600 });
  for (let i = 0; i < 10; i++) { const x = 124 + (i % 5) * 196, b = i < 5 ? 912 : 1296, q = seg(t, K.dix - .1 + (i % 5) * .05, K.dix + .32 + (i % 5) * .05), dos = q > .5, p = [1, 3, 0, 2, 3, 0, 2, 1, 3, 1][i], m = i === MAL && t > K.dix + .5;
    if (m) { const k = backE(seg(t, K.dix + .5, K.dix + .75), 2); shape(R(x - 100 * k, b - 246 * k + 0, 200 * k, 256 * k, 12), C.redL, 5); }
    gr(`translate(${x} ${b}) scale(${(.62 * Math.max(.05, Math.abs(Math.cos(q * Math.PI)))).toFixed(4)} .62)`, () => { personne(p, 0, 0, t + i, (cx, cy) => { if (dos) deuxReins(cx, cy - 26, 1.1, i === MAL ? MORT : C.redD, i === MAL ? MORT : C.redD, t); }); dos ? nuque(p, t + i) : visage(t + i, p); }); }
  for (const b of [912, 1296]) shape(R(-60, b, 1200, 26, 4), C.blush, 4.2);
}
// ---------- l'hôpital ----------
const PX = [150, 410, 670, 930];
function hopital(t) {
  const z = 1 + .014 * seg(t, K.hop, 60), cy = 790; out(`<g transform="translate(540 790) scale(${z.toFixed(4)}) translate(-540 ${f1(-cy)})">`);
  fillOnly(R(-600, -600, 2300, 3400), C.ground); for (let k = 0; k < 24; k++) out(`<circle cx="${(k * 173) % 1300 - 100}" cy="${(k * 97) % 190 + 6}" r="${2 + k % 3}" fill="${C.sunL}" opacity=".7"/>`);
  shape(R(30, 226, 1020, 1700), C.wallD, 4.5); shape(R(0, 196, 1080, 42, 4), C.blushD, 4); enseigne(84, 268, 'FAITES CONTRÔLER VOS REINS', 'Tension ou diabète : urines et sang. Tôt, ça se freine.');
  shadow(R(84, 772, 912, 236, 6), 10, 8, C.wallS); shape(R(84, 772, 912, 236, 6), C.cream, 4); shape(R(84, 968, 912, 34, 4), C.blush, 4); line([[540, 786], [540, 966]], 3.4);
  // urines : gobelet et bandelette
  { const u = seg(t, K.urin, K.urin + .3), v = seg(t, K.urin + .6, K.urin + .9), y = lerp(600, 856, eo(u)) - 62 * eio(v), on = t > K.urin + .95; if (u > 0) clip(R(100, 778, 420, 190), () => { shape(R(168, y, 30, 106, 3), C.cream, 3.4); [0, 1, 2].forEach(j => shape(R(172, y + 46 + j * 19, 22, 15, 2), on && j === 1 ? C.teal : on ? C.tealL : C.wallS, 2.8)); }); fillOnly('M129 922H237L230 966H137Z', C.sun); shape('M124 902H242L230 966H136Z', null, 4.4); shape(R(116, 892, 134, 16, 5), C.cream, 3.8); if (t > K.urin) plaque(282, 832, 'URINES', null, { size: 64 }); }
  // sang : portoir et tubes
  { for (let j = 0; j < 3; j++) { const x = 600 + j * 46, a = K.sg + j * .08, y = 812 - 130 * (1 - eo(seg(t, a, a + .3))); if (t < a) continue; clip(R(550, 778, 440, 190), () => { shape(R(x - 15, y, 30, 140, 14), C.cream, 3.6); fillOnly(R(x - 12, y + 42, 24, 94, 12), C.red); shape(R(x - 18, y - 10, 36, 26, 5), C.teal, 3.6); }); } shape(R(570, 926, 152, 40, 4), C.blushD, 4); if (t > K.sg) plaque(758, 832, 'SANG', null, { size: 64 }); }
  PX.forEach((x, i) => { gr(`translate(${x} 1376) scale(.9)`, () => { personne(i, 0, 0, t, () => {}); visage(t, i); }); const k = backE(seg(t, K.exam + i * .22, K.exam + .28 + i * .22), 2.2); if (k > 0) { shape(E(x + 74, 1296, 40 * k), C.cream, 3.6); coche(x + 74, 1296, .3 * k); } });
  shape(R(-600, 1366, 2300, 700), C.blush, 4.2); for (let y = 1420; y < 2000; y += 74) for (let x = -560 + (y / 74 % 2 | 0) * 90; x < 1700; x += 180) out(`<path d="M${x} ${y}h150" stroke="${C.blushD}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`); shape(R(-600, 1356, 2300, 26, 4), C.blushD, 4); out('</g>');
}
// ---------- raccords ----------
function vague(t, a) {                                    // l'eau d'un bidon tombe, couvre l'image et s'écoule
  const h = lerp(-420, 2300, ei(seg(t, a - .42, a))), b = lerp(-420, 2300, ei(seg(t, a, a + .5))); if (h < -400 || b > 2250) return; const on = (y, g) => { let d = ''; for (let i = 0; i <= 12; i++) d += `L${i * 95 - 30} ${f1(y + 46 * Math.sin(i * 1.3 + t * 16 + g))}`; return d; };
  const bas = on(h, 0), haut = on(b, 2).split('L').filter(Boolean).reverse().join('L'); shape('M' + bas.slice(1) + 'L' + haut + 'Z', EAU2, 7); for (let i = 0; i < 16; i++) { const x = hash(i) * 1080, y = h + 60 + hash(i + 5) * 170; if (h < 2200) goutteE(x, y, 12 + 20 * hash(i + 9)); } for (let i = 0; i < 9; i++) { const y = lerp(b, h, .1 + .8 * hash(i + 21)); trait(`M${60 + i * 118} ${f1(y - 70)}v${f1(90 + 80 * hash(i))}`, 12, '#fff', 'opacity=".5"'); }
}
function file(t, a, s1, s2) {                             // filé horizontal
  const p = u => eio(seg(u, a - .24, a + .24)), v = Math.abs(p(t + 1 / 48) - p(t - 1 / 48)) * 1180; flou(v, 0, () => { const x = p(t) * 1180; if (x < 1100) gr(`translate(${f1(-x)} 0)`, () => s1(t)); if (x > 80) gr(`translate(${f1(1180 - x)} 0)`, () => clip(R(-60, -10, 1200, 1940), () => s2(t))); });
}
// ---------- montage ----------
function regler() {
  const W = TL.words, dern = (i, k) => M(i, W[i].length - k), mot = (i, r) => W[i].find(w => r.test(w[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()))[1];
  const s7 = mot('v01', /sept|^7/); K = { b0: .18, pan: s7 - .25, bout: mot('v02', /bouteille/) - .16, tour: mot('v03', /allons/) - .05, r1: V('v04') + .15, mil: mot('v04', /chacun/) + .12, sig: mot('v04', /chacun/) + .02 };
  K.bp = (s7 + .1 - K.b0) / 7; K.zoom = mot('v04', /chacun/) - .75; K.pousse = FIN('v04') + .75; K.atel = K.pousse + .55;
  K.deb = V('v05') - .2; K.leg = [mot('v05', /eau/), mot('v05', /dechet/), mot('v05', /proteine/) - .25]; K.eau = V('v06'); K.uri = V('v07'); K.r8 = V('v08') - .5; K.tens = mot('v08', /tension/); K.sucre = mot('v08', /diab/); K.cachet = mot('v09', /douleur/) - .1; K.trou = [K.tens + .9, K.sucre + .9, K.cachet + 1]; K.fuite = V('v10') - .2;
  K.cour = V('v11') - .35; const c5 = mot('v11', /cinq|^5/), c3 = mot('v11', /trois|^3/), f = FIN('v11'), un = mot('v12', /seul/); K.perd = [c5 - .3, c5 + .05, c3 - .3, c3 + .05, lerp(c3, f, .62), un - .1]; K.assis = un + .35; K.panne = K.assis + .75;
  K.dixD = V('v13') - .3; K.un = mot('v13', /touche/); K.dix = mot('v13', /dix|^10/) - .15; K.hop = V('v14') - .3; K.urin = mot('v14', /urine/) - .15; K.sg = mot('v14', /sang/) - .15; K.recul = FIN('v14') + .05; K.exam = mot('v15', /rein/) - .2;
  camA = camera([[0, 540, 790, 1], [K.tour - .1, 540, 790, 1.03], [K.tour + .85, 224, 838, 3.5], [K.zoom, 224, 840, 3.62], [K.mil, 222 - 44 * .94 * 1.06, 847.6, 11 / (.74 * .94 * 1.06)]]);
  camB = camera([[K.atel, 0, 0, 1.9], [K.atel + .5, 0, -20, 1], [K.leg[2] + .5, 0, -10, 1.03], [K.eau - .3, 0, 60, 1.03], [K.eau + .7, 20, 1010, 1.06], [K.uri - .4, 20, 1060, 1.08], [K.uri + .35, -20, 1880, 1.16], [K.r8 - .35, -20, 1890, 1.18], [K.r8 + .55, 0, -70, 1], [K.fuite - .3, 0, -66, 1.01], [K.fuite + .7, 0, -50, 1.02], [K.cour, 0, -40, 1.04]]);
}
filmer({ dur: 60, scene(t) {
  if (!K) regler(); const fil = (cam, f) => { const c = cam(t), a = cam(t - 1 / 48), b = cam(t + 1 / 48); flou(Math.abs(b.x - a.x) * c.z, Math.abs(b.y - a.y) * c.z, () => f(t)); };
  if (t < K.mil) fil(camA, cour1); else if (t < K.atel) million(t); else if (t < K.cour) fil(camB, atelier); else if (t < K.dixD - .24) cour2(t); else if (t < K.dixD + .24) file(t, K.dixD, cour2, dix); else if (t < K.hop - .24) dix(t); else if (t < K.hop + .24) file(t, K.hop, dix, hopital); else hopital(t);
  vague(t, K.cour);
} });
