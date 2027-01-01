// codecratu: a love website drawn on one canvas. (c) 2026 codecratu. Free to make your own gift with. Please do not sell or repost it.
(() => {
const G = window.GIFT, V = { x0: 0, y0: 0, x1: 1080, y1: 720, tall: false, ty: 0 };
const W = 1080, H = 720, TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const out = x => 1 - Math.pow(1 - x, 3);
const back = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
const mix = (a, b, k) => a + (b - a) * k;
let seed = 7;
const R = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

// when each part starts, and the moments that need a click
const S = { love: 0, door: 11.6, pic: 15.2, hoop: 19.6, mail: 23.6, list: 30.2, bouquet: 33.7, ask: 37.6, end: 42.6 };

/* ---------- petals ---------- */
const COL = ["#f7c6cf", "#f2a3b3", "#e87f95", "#d95c78", "#c23a5b", "#fbe0e2", "#a92a48"];
const petal = COL.map(c => {
  const s = cv(64, 64), g = s.getContext("2d"); g.translate(32, 32);
  g.beginPath(); g.moveTo(0, 28); g.bezierCurveTo(-30, 10, -24, -26, -5, -26);
  g.quadraticCurveTo(0, -18, 5, -26); g.bezierCurveTo(24, -26, 30, 10, 0, 28);
  g.fillStyle = c; g.fill(); g.clip();
  let q = g.createRadialGradient(0, 26, 2, 0, 0, 40); q.addColorStop(0, "rgba(120,15,45,.38)"); q.addColorStop(.6, "rgba(255,255,255,0)"); q.addColorStop(1, "rgba(255,255,255,.4)");
  g.fillStyle = q; g.fillRect(-32, -32, 64, 64);
  g.strokeStyle = "rgba(120,20,50,.14)"; g.lineWidth = 1.2;
  for (const k of [-10, 0, 10]) { g.beginPath(); g.moveTo(0, 26); g.quadraticCurveTo(k, 0, k * 1.3, -20); g.stroke(); }
  return s;
});
const curve = a => [Math.pow(Math.sin(a), 3) * 1.12, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 14.3];
const HP = [...Array(80)].map((_, i) => curve(i / 80 * TAU));
const inHeart = (x, y) => { let q = false; for (let i = 0, j = 79; i < 80; j = i++) { const [a, b] = HP[i], [c, d] = HP[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) q = !q; } return q; };
const heartPt = () => { for (;;) { const x = R() * 2.4 - 1.2, y = R() * 2.4 - 1.1; if (inHeart(x, y)) return [x, y]; } };
const N = 760, P = [];
for (let i = 0; i < N; i++) {
  const h = heartPt(), c = heartPt(), a = R() * TAU, u = R() * 4;
  P.push({
    heart: [540 + h[0] * 158, 318 + h[1] * 158], su: [R(), R()], u, j: (R() + R() + R() - 1.2) * 44, sky: [0, 0], ring: [0, 0], tree: [0, 0], c0: c,
    a, d: R(), s: .26 + R() * .3, c: Math.floor(Math.pow(R(), 1.25) * COL.length), sp: (R() - .5) * 2.4, f: R() * TAU, z: R(), fall: R() < .1
  });
}
function layout(w, h) {       // w, h: the screen; everything keeps inside it
  V.tall = w / h < .9; const k = V.tall ? Math.min(w / 740, h / 960) : Math.min(w / 1080, h / 800);
  V.k = k; V.x0 = 540 - w / k / 2; V.x1 = 540 + w / k / 2; V.y0 = V.tall ? 360 - h / k / 2 : 400 - h / k / 2; V.y1 = V.y0 + h / k; V.ty = V.tall ? Math.min(150, (V.y1 - 720) * .4) : 0;
  const a = V.tall ? 300 : 390, b = V.tall ? 330 : 236;
  for (const p of P) {
    p.sky = [mix(V.x0 - 80, V.x1 + 80, p.su[0]), mix(V.y0 - 70, V.y1 + 70, p.su[1])]; p.tree = [540 + p.c0[0] * 268, 280 + p.c0[1] * 222 + V.ty];
    const u = p.u, j = p.j; let x, y;
    if (u < 1) { x = mix(-a, a, u); y = -b - j; } else if (u < 2) { x = a + j; y = mix(-b, b, u - 1); } else if (u < 3) { x = mix(a, -a, u - 2); y = b + j; } else { x = -a - j; y = mix(b, -b, u - 3); }
    p.ring = [540 + x, 360 + y];
  }
}
function petals(g, t, id, back) {
  const m1 = 1.7, m2 = 4.4, m3 = 7.3, m4 = 11.0;
  for (const p of P) {
    if (t > m3 + .7 && t < m4 + 1 && (p.z < .3) !== back) continue;
    if (!(t > m3 + .7 && t < m4 + 1) && back) continue;
    let x, y, k, sc = 1, al = 1, wob = 1;
    const go = (A, B, t0, len, sw) => { k = io(seg(t, t0 + p.d * .5, t0 + p.d * .5 + len)); const b = Math.sin(k * Math.PI) * sw; x = mix(A[0], B[0], k) + Math.cos(p.a) * b; y = mix(A[1], B[1], k) + Math.sin(p.a) * b; };
    if (t < m1) {
      const q = p.d < .72 ? 1 : 0;                       // most petals already make the heart
      if (q) { x = p.heart[0]; y = p.heart[1]; } else go([p.sky[0], p.sky[1]], p.heart, -.55, 1.3, 60);
      const beat = 1 + .055 * Math.pow(Math.max(0, Math.sin(id * 5.4)), 6); x = 540 + (x - 540) * beat; y = 318 + (y - 318) * beat; wob = .35;
    } else if (t < m2) {
      const e = out(seg(t, m1, m1 + .75 + p.d * .5)); x = mix(p.heart[0], p.sky[0], e); y = mix(p.heart[1], p.sky[1], e); sc = 1 + .75 * e * (.4 + p.z);
      const l = t - m1; x += Math.sin(l * 1.1 + p.f) * 22 * e; y += l * 16 * e;
    } else if (t < m3) { const l = m2 - m1; go([p.sky[0] + Math.sin(l * 1.1 + p.f) * 22, p.sky[1] + l * 16], p.ring, m2, .9, 70); sc = mix(1 + .75 * (.4 + p.z), 1.1, k); }
    else if (t < m4) {
      go(p.ring, p.tree, m3, 1.15, 90); const sway = Math.sin(id * 1.5 + p.tree[0] * .006) * 5 * k * (1 - (p.tree[1] - 60) / 700); x += sway; sc = mix(1.1, 1.22, k);
      if (p.fall) { const l = ((id * .16 + p.f) % 1) * k; x += l * (90 + 120 * p.z); y += l * l * 470; al = 1 - seg(l, .85, 1); }
    } else {
      const e = seg(t, m4 + p.d * .35, m4 + p.d * .35 + .75), q = e * e; x = p.tree[0] + q * (900 + 500 * p.z); y = p.tree[1] - q * 260 * Math.cos(p.a) + q * 60; sc = 1.22 + q; al = 1 - seg(e, .8, 1);
    }
    if (al <= 0 || x < V.x0 - 60 || x > V.x1 + 60 || y < V.y0 - 60 || y > V.y1 + 60) continue;
    x += Math.sin(id * 1.3 + p.f) * 3 * wob; y += Math.cos(id * 1.1 + p.f) * 3 * wob;
    const r = p.f + id * p.sp * .5 * wob + Math.sin(id + p.f) * .2, fl = .45 + .55 * Math.abs(Math.cos(id * .9 * wob + p.f * 2)), z = p.s * sc, co = Math.cos(r) * z, si = Math.sin(r) * z;
    g.save(); g.globalAlpha *= al; g.transform(co * fl, si * fl, -si, co, x, y); g.drawImage(petal[p.c], -32, -32); g.restore();
  }
}

/* ---------- tree ---------- */
const B = [];
(function grow(x, y, a, len, w, d, t0) {
  const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len, bend = (R() - .5) * len * .22;
  if (d > 1 && !inHeart((x2 - 540) / 250, (y2 - 280) / 205)) return;
  B.push({ x, y, x2, y2, cx: (x + x2) / 2 + Math.cos(a + 1.57) * bend, cy: (y + y2) / 2 + Math.sin(a + 1.57) * bend, w, w2: w * .68, t0, d });
  if (d > 5) return;
  const n = d === 0 ? 4 : d < 3 ? 3 : 2;
  for (let i = 0; i < n; i++) { const s = d === 0 ? .62 : .5; grow(x2, y2, a + mix(-s, s, n === 1 ? .5 : i / (n - 1)) + (R() - .5) * .16, (d === 0 ? 150 : len) * (d === 0 ? .82 : .7 + R() * .08), w * .66, d + 1, t0 + .13); }
})(540, 730, -Math.PI / 2, 215, 25, 0, 0);
function tree(g, t) {
  const l = t - 7.35; if (l < 0) return; g.lineCap = "round"; const gone = seg(t, 11.1, 11.6); g.save(); g.globalAlpha = 1 - gone; g.translate(0, V.ty);
  { const k = out(seg(l, 0, .3)), y = V.y1 - V.ty + 5; g.beginPath(); g.moveTo(540, y); g.lineTo(540, mix(y, 726, k)); g.lineWidth = 25; g.strokeStyle = "#8f6459"; g.stroke(); }
  for (const b of B) {
    const k = out(seg(l, b.t0 * 1.1, b.t0 * 1.1 + .42)); if (!k) continue;
    const n = b.d < 2 ? 9 : 4;
    for (let i = 0; i < n; i++) { const p = q => { q *= k; const u = 1 - q; return [u * u * b.x + 2 * u * q * b.cx + q * q * b.x2, u * u * b.y + 2 * u * q * b.cy + q * q * b.y2]; };
      const A = p(i / n), C = p((i + 1) / n); g.beginPath(); g.moveTo(...A); g.lineTo(...C); g.lineWidth = mix(b.w, b.w2, i / n); g.strokeStyle = b.d < 2 ? "#8f6459" : "#a77a6d"; g.stroke();
      if (b.d < 2) { g.beginPath(); g.moveTo(A[0] - b.w * .22, A[1]); g.lineTo(C[0] - b.w * .2, C[1]); g.lineWidth = b.w * .2; g.strokeStyle = "rgba(255,225,210,.28)"; g.stroke(); } }
  }
  g.restore();
}

/* ---------- small helpers ---------- */
const F = { head: '700 {}px "Fraunces"', body: '500 {}px "Fredoka"', script: '400 {}px "Great Vibes"', hand: '600 {}px "Caveat"', bn: '600 {}px "Atma"' };
const font = (g, f, s) => g.font = F[f].replace("{}", s);
function text(g, s, x, y, f, size, col, al = 1, align = "center") { if (al <= 0) return; g.save(); g.globalAlpha *= al; font(g, f, size); g.textAlign = align; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
const bg = (g, a, b, c) => { const q = g.createLinearGradient(0, V.y0, 0, V.y1); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0); if (c) { const r = g.createRadialGradient(540, 340, 40, 540, 360, 640); r.addColorStop(0, c); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0); } };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const shadow = (g, b, y, c = "rgba(110,30,60,.28)") => { g.shadowBlur = b; g.shadowOffsetY = y; g.shadowColor = c; };
const noSh = g => { g.shadowBlur = 0; g.shadowOffsetY = 0; g.shadowColor = "transparent"; };
function heart(g, x, y, s) { g.beginPath(); g.moveTo(x, y + s * .9); g.bezierCurveTo(x - s * 1.5, y - s * .1, x - s * .75, y - s * 1.1, x, y - s * .35); g.bezierCurveTo(x + s * .75, y - s * 1.1, x + s * 1.5, y - s * .1, x, y + s * .9); g.closePath(); }
const CONF = [...Array(90)].map(() => [R(), R(), R(), R()]);
function confetti(g, l, x, y) { if (l < 0 || l > 1.8) return; for (const c of CONF) { const a = c[0] * TAU, v = 200 + c[1] * 520, px = x + Math.cos(a) * v * out(l / 1.8), py = y + Math.sin(a) * v * .7 * out(l / 1.8) + l * l * 150; g.save(); g.translate(px, py); g.rotate(l * 6 * (c[2] - .5) + a); g.globalAlpha *= 1 - seg(l, 1, 1.8); g.fillStyle = COL[1 + Math.floor(c[3] * 4)]; if (c[2] > .5) { heart(g, 0, 0, 8); g.fill(); } else g.fillRect(-6, -3, 12, 6); g.restore(); } }

/* ---------- 1 petals, words, tree ---------- */
function love(g, t, id) {
  bg(g, "#fbf4ea", "#f6e9dc", "rgba(255,255,255,.55)");
  const rose = seg(t, 4.5, 5.1) * (1 - seg(t, 7.3, 8)); if (rose) { g.save(); g.globalAlpha = io(rose); bg(g, "#c9707c", "#b0506a", "rgba(255,190,190,.4)"); g.restore(); }
  text(g, G.start, 540, 560, "bn", 40, "#b0506a", (1 - seg(t, 1.5, 1.8)) * .85);
  petals(g, t, id, true); tree(g, t); petals(g, t, id, false);
  const a = seg(t, 2.25, 2.7) * (1 - seg(t, 4.35, 4.65)), L = ["You are my", "favourite person."];
  if (a > 0) { g.save(); g.globalAlpha = a * .8; const q = g.createRadialGradient(540, 360, 60, 540, 360, 420); q.addColorStop(0, "#fbf2e8"); q.addColorStop(.55, "rgba(251,242,232,.85)"); q.addColorStop(1, "rgba(251,242,232,0)"); g.fillStyle = q; g.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0); g.restore(); L.forEach((s, i) => { const e = out(seg(t, 2.25 + i * .2, 2.85 + i * .2)); text(g, s, 540, 318 + i * 84 + (1 - e) * 26, "head", 72, "#8d2743", a * e); }); }
  const b = 1 - seg(t, 7.2, 7.5);
  if (t > 5 && b > 0) { text(g, "this one is for you", 540, 236, "body", 32, "#ffe9e4", seg(t, 5, 5.4) * b);
    g.save(); g.beginPath(); g.rect(200, 250, 680 * io(seg(t, 5.2, 6.3)), 230); g.clip(); text(g, "I love you", 540, 358, "script", V.tall ? 126 : 150, "#fff8f2", b); g.restore();
    text(g, "today, tomorrow, always", 540, 478, "body", 32, "#ffe9e4", seg(t, 6.1, 6.5) * b); }
  const c = seg(t, 8.9, 9.4) * (1 - seg(t, 10.9, 11.2)); if (V.tall) { text(g, "it keeps growing,", 540, V.ty - 90, "script", 74, "#8d2743", c); text(g, "just like us", 540, V.ty - 12, "script", 74, "#8d2743", c); } else { text(g, "it keeps growing,", 40, 596, "script", 62, "#8d2743", c, "left"); text(g, "just like us", 40, 660, "script", 62, "#8d2743", c, "left"); }
}

/* ---------- 2 the door ---------- */
const arch = (g, w, h, y = 640) => { g.beginPath(); g.moveTo(540 - w, y); g.lineTo(540 - w, y - h + w); g.arc(540, y - h + w, w, Math.PI, 0); g.lineTo(540 + w, y); g.closePath(); };
function door(g, t, id) {
  const l = t - S.door, o = io(seg(t, 13.25, 14.3)), z = 1 + 5.5 * Math.pow(seg(t, 13.8, 15.2), 2.4);
  bg(g, "#6b1c42", "#43102c", "rgba(214,84,130,.35)");
  g.save(); g.translate(540, 440); g.scale(z, z); g.translate(-540, -440);
  for (let i = 0; i < 40; i++) { const p = P[i], y = V.y1 + 30 - ((p.su[1] * 3000 + id * (14 + p.z * 16)) % (V.y1 - V.y0 + 60)); g.save(); g.globalAlpha = .1 + p.z * .2; g.fillStyle = "#ff9dbb"; heart(g, p.sky[0], y, 6 + p.z * 9); g.fill(); g.restore(); }
  const e = back(seg(l, .1, .8)); g.save(); g.translate(540, 640); g.scale(.7 + .3 * e, .7 + .3 * e); g.globalAlpha = seg(l, .05, .35); g.translate(-540, -640);
  const cols = ["#8e2c56", "#b9486f", "#dd7694", "#f2a9b8", "#fbd9d6"]; shadow(g, 40, 16, "rgba(20,0,12,.5)");
  cols.forEach((c, i) => { arch(g, 200 - i * 19, 470 - i * 19); g.fillStyle = c; g.fill(); noSh(g); });
  g.save(); arch(g, 106, 376); g.clip(); const q = g.createRadialGradient(540, 470, 10, 540, 470, 260); q.addColorStop(0, "#fffdf0"); q.addColorStop(.5, "#ffe7a8"); q.addColorStop(1, "#ffb98a"); g.fillStyle = q; g.fillRect(400, 200, 300, 460);
  for (const s of [-1, 1]) { g.save(); g.translate(540 + s * 106, 0); g.scale(Math.max(.05, 1 - o * .93), 1); const w = 106; g.fillStyle = "#7fbfae"; g.fillRect(s > 0 ? -w : 0, 240, w, 420); g.fillStyle = "#6aab9a"; const x = s > 0 ? -w + 16 : 16; rr(g, x, 400, w - 32, 90, 8); g.fill(); rr(g, x, 510, w - 32, 106, 8); g.fill(); g.fillStyle = "#ffe9a9"; rr(g, x, 296, w - 32, 86, [s < 0 ? 60 : 8, s < 0 ? 8 : 60, 8, 8]); g.fill(); g.fillStyle = "rgba(40,90,80,.35)"; g.fillRect(s > 0 ? -w : w - 3, 240, 3, 420); g.fillStyle = "#f6c65b"; g.beginPath(); g.arc(s > 0 ? -w + 11 : w - 11, 500, 7, 0, TAU); g.fill(); g.restore(); }
  g.restore();
  for (let i = 0; i < 19; i++) { const a = Math.PI + i / 18 * Math.PI, x = 540 + Math.cos(a) * 192, y = 370 + Math.sin(a) * 192; g.save(); g.translate(x, y); g.fillStyle = i % 2 ? "#ffd9df" : "#ff8fab"; const s = back(seg(l, .5 + i * .03, .9 + i * .03)); for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(Math.cos(k * TAU / 5) * 9 * s, Math.sin(k * TAU / 5) * 9 * s, 8 * s, 0, TAU); g.fill(); } g.fillStyle = "#ffd166"; g.beginPath(); g.arc(0, 0, 5.5 * s, 0, TAU); g.fill(); g.restore(); }
  g.restore(); g.restore();
  const a = seg(l, .2, .6) * (1 - seg(t, 13.4, 13.8)); text(g, "I made you a tiny museum", 540, 92, "head", V.tall ? 55 : 62, "#ffeef0", a); 
  const w = seg(t, 14.4, 15.15); if (w) { g.save(); g.globalAlpha = w; g.fillStyle = "#fff6e6"; g.fillRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0); g.restore(); }
}

/* ---------- 3 scratch the gold ---------- */
const PW = 520, PH = 400, art = cv(PW, PH), foil = cv(PW, PH);
(() => {
  const g = art.getContext("2d"); let q = g.createLinearGradient(0, 0, 0, PH); q.addColorStop(0, "#221a4d"); q.addColorStop(.55, "#8a3f7c"); q.addColorStop(1, "#f59a86"); g.fillStyle = q; g.fillRect(0, 0, PW, PH);
  for (let i = 0; i < 90; i++) { g.globalAlpha = .3 + R() * .7; g.fillStyle = "#fff"; g.beginPath(); g.arc(R() * PW, R() * 210, .7 + R() * 1.5, 0, TAU); g.fill(); } g.globalAlpha = 1;
  q = g.createRadialGradient(270, 180, 60, 270, 180, 190); q.addColorStop(0, "rgba(255,238,200,.75)"); q.addColorStop(1, "rgba(255,238,200,0)"); g.fillStyle = q; g.fillRect(0, 0, PW, PH);
  g.fillStyle = "#fff1cf"; g.beginPath(); g.arc(270, 180, 92, 0, TAU); g.fill(); g.fillStyle = "rgba(230,190,140,.35)"; for (const [x, y, r] of [[235, 150, 16], [310, 205, 20], [300, 135, 9], [240, 215, 11]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  g.fillStyle = "#5b2a5e"; g.beginPath(); g.moveTo(0, 300); g.quadraticCurveTo(140, 240, 290, 300); g.quadraticCurveTo(420, 340, PW, 270); g.lineTo(PW, PH); g.lineTo(0, PH); g.fill();
  g.fillStyle = "#23133a"; g.beginPath(); g.moveTo(0, 350); g.quadraticCurveTo(260, 296, PW, 350); g.lineTo(PW, PH); g.lineTo(0, PH); g.fill();
  // two people on a bench, seen from behind
  g.strokeStyle = g.fillStyle = "#170b28"; g.lineWidth = 9; g.lineCap = "round"; g.fillRect(160, 282, 220, 11); g.fillRect(160, 302, 220, 11); g.fillRect(172, 280, 9, 66); g.fillRect(359, 280, 9, 66);
  const man = (x, tilt, hair) => { g.save(); g.translate(x, 300); g.rotate(tilt); g.beginPath(); g.moveTo(-36, 10); g.bezierCurveTo(-38, -50, -26, -62, 0, -64); g.bezierCurveTo(26, -62, 38, -50, 36, 10); g.fill(); g.fillRect(-8, -76, 16, 18); g.beginPath(); g.ellipse(0, -92, 21, 24, 0, 0, TAU); g.fill(); if (hair) { g.beginPath(); g.moveTo(-23, -96); g.bezierCurveTo(-30, -126, 30, -126, 24, -94); g.bezierCurveTo(30, -60, 30, -36, 20, -24); g.quadraticCurveTo(0, -14, -20, -24); g.bezierCurveTo(-28, -50, -24, -70, -23, -96); g.fill(); } g.restore(); };
  man(240, .1, false); man(298, -.15, true);
  g.fillStyle = "#170b28"; g.fillRect(70, 150, 7, 210); g.beginPath(); g.moveTo(54, 152); g.lineTo(93, 152); g.lineTo(84, 118); g.lineTo(63, 118); g.fill(); g.fillStyle = "#ffe08a"; g.fillRect(66, 125, 15, 24); q = g.createRadialGradient(73, 138, 4, 73, 138, 80); q.addColorStop(0, "rgba(255,224,138,.6)"); q.addColorStop(1, "rgba(255,224,138,0)"); g.fillStyle = q; g.fillRect(-20, 50, 190, 190);
})();
const along = (pts, k) => { const n = pts.length - 1, i = Math.min(n - 1, Math.floor(k * n)), f = k * n - i; return [mix(pts[i][0], pts[i + 1][0], f), mix(pts[i][1], pts[i + 1][1], f)]; };
const goldBar = (g, x0, y0, x1, y1) => { const q = g.createLinearGradient(x0, y0, x1, y1);["#a87420", "#f7dc8f", "#c9942f", "#fff0b8", "#b17d25", "#efcf7a", "#9a6a1c"].forEach((c, i) => q.addColorStop(i / 6, c)); return q; };
function title(g, small, big, l) { const e = out(seg(l, .05, .5)); text(g, big, 540, 72 + (1 - e) * 20, "head", 56, "#7a2140", e); text(g, small, 540, 126, "body", 30, "#b5647c", seg(l, .2, .6)); }
function pic(g, t, id) {
  const l = t - S.pic; bg(g, "#fff3ea", "#fcdde2", "rgba(255,255,255,.7)"); title(g, "scratch the gold", G.pictureTitle, l);
  const e = back(seg(l, .1, .7)), k = 0; g.save(); g.translate(540, 390); g.scale(.85 + .15 * e, .85 + .15 * e); g.globalAlpha = seg(l, .05, .35); g.translate(-540, -390);
  shadow(g, 44, 22); g.fillStyle = goldBar(g, 250, 160, 830, 620); g.fillRect(250, 160, 580, 460); noSh(g); g.strokeStyle = "rgba(90,50,5,.45)"; g.lineWidth = 3; g.strokeRect(258, 168, 564, 444); g.strokeRect(276, 186, 528, 408);
  frames(g, id);
  const f = foil.getContext("2d"); f.globalCompositeOperation = "source-over"; f.fillStyle = goldBar(f, 0, 0, PW, PH); f.fillRect(0, 0, PW, PH); font(f, "script", 84); f.textAlign = "center"; f.fillStyle = "rgba(120,75,10,.5)"; f.fillText("scratch me", PW / 2, PH / 2 + 22);
  { f.globalCompositeOperation = "destination-out"; f.lineWidth = 104; f.lineCap = f.lineJoin = "round"; for (const q of LIVE.scratch) { f.beginPath(); f.moveTo(q[0][0], q[0][1]); for (const p of q) f.lineTo(p[0] + .1, p[1]); f.stroke(); } }
  g.save(); g.globalAlpha *= 1 - seg(t, 17.7, 18); g.drawImage(foil, 280, 190); g.restore();
  g.restore(); if (k > 0 && k < 1) { const q = along(ZIG, k); for (let i = 0; i < 16; i++) { const p = P[i * 7], u = (t * 2.4 + p.d) % 1; g.fillStyle = i % 2 ? "#e7bd55" : "#c9942f"; g.globalAlpha = 1 - u; g.fillRect(280 + q[0] + Math.cos(p.a) * 70 * u, 190 + q[1] + Math.sin(p.a) * 40 * u + u * u * 90, 7, 5); } g.globalAlpha = 1; }
  const b = seg(t, 17.8, 18.15); if (b) { g.save(); g.globalAlpha = b; shadow(g, 14, 6); g.fillStyle = goldBar(g, 330, 632, 750, 692); rr(g, 310, 634, 460, 62, 8); g.fill(); noSh(g); text(g, G.photos[LIVE.pic]?.line ?? "you and me", 540, 666, "hand", 44, "#5a3708"); g.restore(); }
}

/* ---------- 4 embroidery ---------- */
const ST = [];
(() => {
  const line = (pts, c, w = 5, gap = 15) => { let L = 0; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; L += Math.hypot(b[0] - a[0], b[1] - a[1]); } const n = Math.round(L / gap); for (let i = 0; i < n; i++) ST.push([...along(pts, i / n), ...along(pts, (i + .74) / n), c, w]); };
  const H1 = s => [...Array(61)].map((_, i) => { const a = i / 60 * TAU; return [16 * Math.pow(Math.sin(a), 3) * s, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s - 14]; });
  line(H1(8.6), "#b3203f", 7, 13); line(H1(7.5), "#e2768c", 4.5, 12);
  const flower = (x, y, s, c, d) => { for (let k = 0; k < 6; k++) for (let j = -2; j <= 2; j++) { const a = k * TAU / 6 + j * .15, r = s * (1 - Math.abs(j) * .13); ST.push([x + Math.cos(a) * s * .24, y + Math.sin(a) * s * .24, x + Math.cos(a) * r, y + Math.sin(a) * r, j % 2 ? d : c, 5]); } for (let k = 0; k < 6; k++) ST.push([x, y, x + Math.cos(k * 1.05) * 7, y + Math.sin(k * 1.05) * 7, "#efb43c", 6]); };
  const leaf = (x, y, a) => { for (let i = 0; i < 6; i++) { const u = i * 7, w = 12 * Math.sin((i + .8) / 6.6 * Math.PI); for (const s of [-1, 1]) ST.push([x + Math.cos(a) * u, y + Math.sin(a) * u, x + Math.cos(a) * (u + 8) - Math.sin(a) * w * s, y + Math.sin(a) * (u + 8) + Math.cos(a) * w * s, i % 2 ? "#5f9468" : "#78ad7c", 4.5]); } };
  for (const s of [-1, 1]) { line([[s * 6, 158], [s * 70, 150], [s * 124, 116], [s * 158, 62]], "#5f9468", 4.5, 12); leaf(s * 72, 150, s > 0 ? .7 : 2.44); leaf(s * 112, 124, s > 0 ? -1.9 : -1.24); flower(s * 160, 44, 30, "#f08aa0", "#d95c78"); flower(s * 112, 148, 22, "#f7c35f", "#e89f3c"); }
  flower(0, 160, 30, "#d95c78", "#b3203f");
  line([[-52, -28], [-52, 8], [-44, 24], [-28, 26], [-14, 12], [-12, -28]], "#7a2140", 6, 10); line([[-12, -28], [-12, 26]], "#7a2140", 6, 10); line([[50, -18], [36, -30], [18, -26], [16, -10], [34, -2], [50, 8], [46, 24], [28, 28], [12, 18]], "#7a2140", 6, 10);
})();
function hoop(g, t, id) {
  const l = t - S.hoop, k = io(seg(l, .5, 3.1)); bg(g, "#fdf0e2", "#f9d9d2", "rgba(255,255,255,.6)"); title(g, "stitched together", "You and me", l);
  g.save(); g.translate(540, 441); const e = back(seg(l, .1, .7)); g.scale((.8 + .2 * e) * 1.03, (.8 + .2 * e) * 1.03); g.globalAlpha = seg(l, .05, .35); g.rotate(Math.sin(id * .9) * .012);
  shadow(g, 40, 20); g.fillStyle = "#c08a52"; g.beginPath(); g.arc(0, 0, 236, 0, TAU); g.fill(); noSh(g); g.fillStyle = "#8f6234"; rr(g, -20, -258, 40, 30, 6); g.fill(); g.fillStyle = "#e8c260"; rr(g, -30, -250, 60, 11, 5); g.fill();
  g.strokeStyle = "#dcaa72"; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 228, 0, TAU); g.stroke(); g.fillStyle = "#fdf8ee"; g.beginPath(); g.arc(0, 0, 212, 0, TAU); g.fill(); g.save(); g.clip(); g.strokeStyle = "rgba(170,140,110,.13)"; g.lineWidth = 1; for (let i = -212; i < 212; i += 6) { g.beginPath(); g.moveTo(i, -212); g.lineTo(i, 212); g.moveTo(-212, i); g.lineTo(212, i); g.stroke(); } g.strokeStyle = "rgba(110,70,30,.22)"; g.lineWidth = 14; g.beginPath(); g.arc(0, -4, 217, 0, TAU); g.stroke(); g.restore();
  const n = k * ST.length; g.lineCap = "round"; let tip = null;
  for (let i = 0; i < n; i++) { const s = ST[i], f = Math.min(1, n - i), x = mix(s[0], s[2], f), y = mix(s[1], s[3], f); g.strokeStyle = "rgba(90,40,30,.22)"; g.lineWidth = s[5]; g.beginPath(); g.moveTo(s[0] + 1, s[1] + 3); g.lineTo(x + 1, y + 3); g.stroke(); g.strokeStyle = s[4]; g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(x, y); g.stroke(); g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(s[0], s[1] - 1); g.lineTo(x, y - 1); g.stroke(); tip = [x, y, s[4]]; }
  if (tip && k < 1) { const d = 10 + 8 * Math.abs(Math.sin(id * 16)); g.strokeStyle = tip[2]; g.lineWidth = 2.5; g.beginPath(); g.moveTo(tip[0], tip[1]); g.quadraticCurveTo(tip[0] + 90, tip[1] + 90, tip[0] + 74 + d, tip[1] - 62 - d); g.stroke(); shadow(g, 6, 6); g.strokeStyle = "#a9b0bd"; g.lineWidth = 6; g.beginPath(); g.moveTo(tip[0] + d * .5, tip[1] - d * .5); g.lineTo(tip[0] + 76 + d, tip[1] - 66 - d); g.stroke(); noSh(g); g.strokeStyle = "#fff"; g.lineWidth = 1.6; g.stroke(); }
  g.restore();
}

/* ---------- 5 the letter ---------- */
const NOTE = [["#fffdf7", "#ef8ba4"], ["#fff3f4", "#d6456a"], ["#fdf6e9", "#d79a3c"], ["#f7f1fd", "#9b74c9"], ["#fff6ee", "#e2768c"], ["#f2f8f3", "#5f9468"], ["#fff1f3", "#b3203f"]];
function card(g, w, h, k = 1, n = 0) {
  const [paper, ink] = NOTE[n % NOTE.length]; shadow(g, 34, 16); g.fillStyle = paper; rr(g, -w / 2, -h / 2, w, h, 22); g.fill(); noSh(g); if (k < 1) return;
  g.strokeStyle = ink; g.globalAlpha *= .45; g.lineWidth = 2.5; rr(g, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 14); g.stroke(); g.globalAlpha /= .45;
  for (const [sx, sy] of [[-1, 1], [1, -1]]) for (let i = 0; i < 5; i++) { const p = P[n * 9 + i]; g.save(); g.translate(sx * (w / 2 - 34 - i * 22), sy * (h / 2 - 30 - (i % 2) * 18)); g.rotate(p.f); g.scale(.62, .62); g.drawImage(petal[p.c], -32, -32); g.restore(); }
}
function wrap(g, s, size, width) { font(g, "bn", size); const out = []; let line = ""; for (const w of s.split(" ")) { const q = line ? line + " " + w : w; if (line && g.measureText(q).width > width) { out.push(line); line = w; } else line = q; } out.push(line); return out; }
function note(g, n, age) {
  card(g, 660, 500, 1, n); const ink = NOTE[n % NOTE.length][1]; g.fillStyle = ink; heart(g, 0, -192, 17); g.fill();
  let size = 54, L; while ((L = wrap(g, G.notes[n], size, 556)).length * size * 1.42 > 330) size -= 2;
  const gap = size * 1.42, sp = g.measureText(" ").width; let c = 0;
  L.forEach((s, i) => { font(g, "bn", size); let x = -g.measureText(s).width / 2; const y = 14 + (i - (L.length - 1) / 2) * gap; for (const w of s.split(" ")) { const k = out(seg(age, .35 + c * .09, .75 + c * .09)); c++; text(g, w, x, y + (1 - k) * 12, "bn", size, "#5b2338", k, "left"); font(g, "bn", size); x += g.measureText(w).width + sp; } });
  for (let i = 0; i < G.notes.length; i++) { g.fillStyle = ink; g.globalAlpha = i === n ? 1 : .28; g.beginPath(); g.arc((i - (G.notes.length - 1) / 2) * 24, 206, 5.5, 0, TAU); g.fill(); } g.globalAlpha = 1;
}
function notes(g, id) {
  LIVE.noteAt ||= id; const n = LIVE.note, age = id - LIVE.noteAt, k = io(seg(age, 0, .6));
  for (let i = Math.min(2, G.notes.length - 1 - n); i > 0; i--) { g.save(); g.translate(540, 370 + i * 15); g.rotate((i % 2 ? .035 : -.04)); g.scale(1 - i * .03, 1 - i * .03); card(g, 660, 500, .5, n + i); g.restore(); }
  g.save(); g.translate(540, 370); note(g, n, age); g.restore();
  if (n && k < 1) { g.save(); g.translate(540 - k * 980, 370 - k * 60); g.rotate(-k * .35); note(g, n - 1, 99); g.restore(); }
}
function mail(g, t, id) {
  const l = t - S.mail, o = io(seg(t, 24.65, 25.1)), up = io(seg(t, 24.95, 25.8)); bg(g, "#fbe7f1", "#e9daf4", "rgba(255,255,255,.65)");
  for (let i = 0; i < 26; i++) { const p = P[i + 60]; g.save(); g.globalAlpha = .16 + p.z * .16; g.fillStyle = "#e58bab"; heart(g, p.sky[0], V.y1 + 30 - ((p.su[1] * 3000 + id * 14) % (V.y1 - V.y0 + 60)), 7 + p.z * 11); g.fill(); g.restore(); }
  text(g, G.mail, 540, 78, "bn", 66, "#7a2140", seg(l, .1, .5) * (1 - seg(t, 24.8, 25.1)));
  const e = back(seg(l, .1, .7)), y = 380 + up * 520 + Math.sin(id * 2.2) * 5 * (1 - up), sc = (.8 + .2 * e);
  const paper = () => { const h = mix(270, 500, up), w = mix(440, 660, up), py = mix(y, 370, up); if (up < 1) { g.save(); g.translate(540, py); card(g, w, h, up); g.restore(); } };
  g.save(); g.globalAlpha = seg(l, .05, .35) * (1 - seg(up, .75, 1)); g.translate(540, y); g.scale(sc, sc); g.translate(-540, -y); shadow(g, 40, 20); g.fillStyle = "#d9688a"; rr(g, 270, y - 170, 540, 340, 14); g.fill(); noSh(g);
  if (o > .5) { g.fillStyle = "#c85579"; g.beginPath(); g.moveTo(272, y - 166); g.lineTo(808, y - 166); g.lineTo(540, y - 166 - 200 * (o - .5) * 2); g.fill(); } g.restore();
  if (up > 0 && up <= .75) paper();
  g.save(); g.globalAlpha = seg(l, .05, .35) * (1 - seg(up, .75, 1)); g.translate(540, y); g.scale(sc, sc); g.translate(-540, -y);
  g.fillStyle = "#f4a3ba"; g.beginPath(); g.moveTo(270, y - 160); g.lineTo(540, y + 30); g.lineTo(270, y + 165); g.moveTo(810, y - 160); g.lineTo(540, y + 30); g.lineTo(810, y + 165); g.fill(); g.fillStyle = "#f8b9ca"; g.beginPath(); g.moveTo(272, y + 168); g.lineTo(540, y - 10); g.lineTo(808, y + 168); g.fill();
  if (o <= .5) { shadow(g, 14, 6); g.fillStyle = "#ee8fab"; g.beginPath(); g.moveTo(272, y - 168); g.lineTo(808, y - 168); g.lineTo(540, y - 168 + 215 * (1 - o * 2)); g.fill(); noSh(g); }
  if (o < .2) { g.globalAlpha *= 1 - o * 5; shadow(g, 10, 5); g.fillStyle = "#b3203f"; g.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = 40 + 3 * Math.sin(a * 7); g.lineTo(540 + Math.cos(a) * r, y + 32 + Math.sin(a) * r); } g.fill(); noSh(g); g.fillStyle = "#e0607c"; heart(g, 540, y + 32, 19); g.fill(); } g.restore();
  if (up > .75) paper();
  if (up >= 1) notes(g, id);
}

/* ---------- 6 coupons ---------- */
const TODO = G.gifts;
function list(g, t, id) {
  const l = t - S.list; bg(g, "#fff1e6", "#fbd5dc", "rgba(255,255,255,.6)"); title(g, "valid forever", "Pick your gifts", l);
  const e = back(seg(l, .1, .65)); g.save(); g.translate(540, 420); g.scale(.85 + .15 * e, .85 + .15 * e); g.rotate(-.012); g.globalAlpha = seg(l, .05, .3); shadow(g, 40, 20); g.fillStyle = "#fffaf0"; rr(g, -330, -238, 660, 476, 20); g.fill(); noSh(g); g.setLineDash([12, 10]); g.strokeStyle = "#eab0bb"; g.lineWidth = 3; rr(g, -312, -220, 624, 440, 12); g.stroke(); g.setLineDash([]);
  TODO.forEach((s, i) => { const y = -156 + i * 104, k = LIVE.ticks[i] ? seg(id, LIVE.ticks[i], LIVE.ticks[i] + .22) : 0, b = back(k); if (k) { g.save(); g.globalAlpha *= k * .8; g.fillStyle = "#fde3e6"; rr(g, -292, y - 42, 584, 84, 14); g.fill(); g.restore(); } g.fillStyle = k ? "#d6456a" : "#fff"; g.strokeStyle = "#d6456a"; g.lineWidth = 4; const z = 25 * (1 + .25 * Math.sin(k * Math.PI)); rr(g, -246 - z, y - z, z * 2, z * 2, 10); g.fill(); g.stroke(); if (k) { g.strokeStyle = "#fff"; g.lineWidth = 7; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(-258, y); g.lineTo(-249, y + 11 * b); g.lineTo(-233, y - 12 * b); g.stroke(); } text(g, s, -196, y + 2, "body", 42, "#5b2338", 1, "left"); });
  const k = seg(t, 32.75, 32.95); if (k) { const z = mix(2.2, .84, out(k)); g.save(); g.translate(214, 206); g.rotate(-.13); g.scale(z, z); g.globalAlpha = k * .95; g.strokeStyle = "#c3183f"; g.lineWidth = 9; g.fillStyle = "rgba(255,250,240,.82)"; rr(g, -176, -58, 352, 116, 14); g.fill(); g.stroke(); text(g, "ALL YOURS", 0, 5, "head", 56, "#c3183f"); g.restore(); }
  g.restore(); confetti(g, t - 32.85, 640, 440);
}

/* ---------- 7 bouquet ---------- */
const FL = []; [[0, -40, 74, 0], [-104, -8, 62, 1], [106, -4, 62, 1], [-58, -122, 62, 2], [62, -124, 62, 0], [0, -196, 58, 1], [-146, -96, 52, 0], [150, -98, 52, 2], [-104, -190, 48, 1], [108, -192, 48, 0], [-36, 48, 50, 2], [52, 46, 48, 1], [-168, 16, 40, 2], [172, 14, 40, 0]].forEach((f, i) => FL.push([...f, i]));
const ROSE = [["#f6a8b6", "#e06a86", "#a92a48"], ["#fff1ea", "#f7cdc6", "#d98d92"], ["#ef7f8f", "#c23a5b", "#7e1735"]];
function rose(g, x, y, s, c, a) { if (s <= 0) return; g.save(); g.translate(x, y); g.rotate(a); const C = ROSE[c];
  for (const [n, r, w, o] of [[6, .62, .5, 0], [5, .42, .44, .5], [4, .24, .34, .2]]) for (let i = 0; i < n; i++) { const q = i / n * TAU + o, px = Math.cos(q) * s * r, py = Math.sin(q) * s * r, G = g.createRadialGradient(px * .4, py * .4, 1, px, py, s * w * 1.15); G.addColorStop(0, C[2]); G.addColorStop(.55, C[1]); G.addColorStop(1, C[0]); g.fillStyle = G; g.beginPath(); g.ellipse(px, py, s * w, s * w * .86, q, 0, TAU); g.fill(); g.strokeStyle = "rgba(120,20,50,.16)"; g.lineWidth = 1.5; g.stroke(); }
  g.strokeStyle = C[2]; g.lineWidth = s * .055; g.lineCap = "round"; g.beginPath(); for (let i = 0; i < 34; i++) { const q = i * .36, r = s * .009 * i; g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } g.stroke(); g.restore(); }
function bouquet(g, t, id) { bouquetIn(g, t, id); sparks(g, t, id); }
function bouquetIn(g, t, id) {
  const l = t - S.bouquet; bg(g, "#fff0ee", "#f9c9d4", "rgba(255,255,255,.65)"); for (let i = 0; i < 44; i++) { const p = P[i + 200], a = seg(t, 34.6, 35.4); if (!a) continue; const y = V.y0 - 40 + (p.su[1] * 3000 + id * (46 + p.z * 50)) % (V.y1 - V.y0 + 80), z = p.s * 1.5; g.save(); g.globalAlpha = a * .9; g.translate(p.sky[0] + Math.sin(id + p.f) * 24, y); g.rotate(id * p.sp * .6 + p.f); g.scale(z * (.4 + .6 * Math.abs(Math.cos(id + p.f))), z); g.drawImage(petal[p.c], -32, -32); g.restore(); }
  { const k = seg(t, 35.4, 35.9); g.save(); g.globalAlpha = 1 - k; title(g, "no water needed", "Flowers that never fade", l); g.restore(); const u = V.tall ? 30 : 60; text(g, G.end[0], 540, u + (1 - k) * 20, "head", V.tall ? 60 : 58, "#7a2140", k); text(g, G.end[1], 540, u + (V.tall ? 92 : 70), "bn", V.tall ? 72 : 54, "#c3183f", seg(t, 35.8, 36.3)); }
  g.save(); g.translate(540, 456); const e = back(seg(l, .05, .55)); g.scale((.8 + .2 * e) * .9, (.8 + .2 * e) * .9); g.rotate(Math.sin(id * 1.3) * .014); g.globalAlpha = seg(l, 0, .3);
  shadow(g, 36, 18); g.fillStyle = "#e9a0b4"; g.beginPath(); g.moveTo(-232, -40); g.quadraticCurveTo(-120, -110, 0, -80); g.quadraticCurveTo(120, -110, 232, -40); g.lineTo(46, 268); g.lineTo(-46, 268); g.fill(); noSh(g);
  for (let i = 0; i < 22; i++) { const a = -Math.PI * (.04 + .92 * i / 21), k = back(seg(l, .25 + (i % 5) * .05, .75 + (i % 5) * .05)), r = (212 + (i % 3) * 20) * k; g.save(); g.translate(Math.cos(a) * r, -60 + Math.sin(a) * r * .92); g.rotate(a); g.fillStyle = i % 2 ? "#7fae86" : "#5f9468"; g.beginPath(); g.ellipse(-18, 0, 46, 15, 0, 0, TAU); g.fill(); g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = 2; g.beginPath(); g.moveTo(-60, 0); g.lineTo(22, 0); g.stroke(); g.restore(); }
  for (const f of [...FL].reverse()) rose(g, f[0], f[1] - 20, f[2] * back(seg(t, 34.3 + f[4] * .055, 34.85 + f[4] * .055)), f[3], f[4] * 1.3 + Math.sin(id * .8 + f[4]) * .05);
  let q = g.createLinearGradient(-200, 0, 200, 0); q.addColorStop(0, "#f6c4d0"); q.addColorStop(.5, "#fde4e8"); q.addColorStop(1, "#f0afc0"); g.fillStyle = q; g.beginPath(); g.moveTo(-236, -36); g.quadraticCurveTo(-120, 62, 0, 92); g.quadraticCurveTo(120, 62, 236, -36); g.lineTo(56, 180); g.lineTo(80, 274); g.lineTo(-80, 274); g.lineTo(-56, 180); g.fill(); g.strokeStyle = "rgba(200,90,120,.3)"; g.lineWidth = 2; for (const x of [-150, -70, 70, 150]) { g.beginPath(); g.moveTo(x, 34 + (150 - Math.abs(x)) * .3); g.lineTo(x * .3, 178); g.stroke(); }
  g.fillStyle = "#b3203f"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, 180); g.bezierCurveTo(s * 40, 120, s * 112, 128, s * 92, 178); g.bezierCurveTo(s * 100, 220, s * 40, 226, 0, 180); g.fill(); g.beginPath(); g.moveTo(s * 4, 184); g.lineTo(s * 52, 262); g.lineTo(s * 24, 256); g.lineTo(s * 10, 272); g.fill(); } g.fillStyle = "#8d1733"; rr(g, -17, 162, 34, 36, 9); g.fill();
  g.restore();
  const k = io(seg(t, 35.5, 36.1)); if (k) { g.save(); g.translate(V.tall ? 540 : 850, (V.tall ? 800 : 560) + (1 - k) * 40); g.rotate(.07); g.globalAlpha = k; shadow(g, 24, 12); g.fillStyle = "#fffdf7"; rr(g, -150, -64, 300, 128, 10); g.fill(); noSh(g); text(g, G.sign, 0, 2, "script", 60, "#b3203f"); g.restore(); }
}

function ask(g, t, id) {                 // the question, two answers, and then I love you
  const l = t - S.ask, yes = seg(t, 39.65, 40.3), q = 1 - yes, op = io(seg(l, .5, 1.2)), dy = V.tall ? 40 : 0;
  bg(g, "#8f2a4e", "#4d1130", "rgba(240,130,160,.45)");
  for (let i = 0; i < 40; i++) { const p = P[i], y = V.y1 + 30 - ((p.su[1] * 3000 + id * (14 + p.z * 16)) % (V.y1 - V.y0 + 60)); g.save(); g.globalAlpha *= .12 + p.z * .2; g.fillStyle = "#ffb0c6"; heart(g, p.sky[0], y, 6 + p.z * 9); g.fill(); g.restore(); }
  if (q > 0) { g.save(); g.globalAlpha *= q;
    text(g, G.ask[0], 540, 60, "bn", V.tall ? 62 : 58, "#ffe3ea", seg(l, .1, .5)); text(g, G.ask[1], 540, 136, "bn", V.tall ? 62 : 58, "#fff8f2", seg(l, 1.1, 1.6));
    g.save(); g.translate(540, 400 + dy); const e = back(seg(l, .1, .6)); g.scale(.8 + .2 * e, .8 + .2 * e);
    if (op > .3) { const r = g.createRadialGradient(0, -20, 10, 0, -20, 250); r.addColorStop(0, `rgba(255,240,200,${.75 * op})`); r.addColorStop(1, "rgba(255,240,200,0)"); g.fillStyle = r; g.fillRect(-260, -280, 520, 520); }
    shadow(g, 30, 16, "rgba(20,0,12,.5)"); g.fillStyle = "#b3203f"; rr(g, -125, -mix(20, 128, op), 250, mix(60, 130, op), 22); g.fill(); noSh(g); if (op > .4) { g.fillStyle = "#fbe3e4"; rr(g, -108, -mix(8, 112, op), 216, mix(20, 106, op), 14); g.fill(); }
    if (op > .2) { g.save(); g.translate(0, mix(40, 0, op)); g.lineWidth = 11; g.strokeStyle = goldBar(g, -46, -40, 46, 50); g.beginPath(); g.arc(0, 6, 40, 0, TAU); g.stroke(); g.fillStyle = "#e9f6ff"; g.beginPath(); g.moveTo(-27, -56); g.lineTo(-15, -72); g.lineTo(15, -72); g.lineTo(27, -56); g.lineTo(0, -28); g.fill(); g.fillStyle = "#b9def5"; g.beginPath(); g.moveTo(-10, -56); g.lineTo(10, -56); g.lineTo(0, -28); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 2; g.beginPath(); g.moveTo(-27, -56); g.lineTo(27, -56); g.stroke();
      const w = Math.pow(Math.abs(Math.sin(id * 2.4)), 5) * 24; g.lineWidth = 3; g.beginPath(); g.moveTo(20 - w, -74); g.lineTo(20 + w, -74); g.moveTo(20, -74 - w); g.lineTo(20, -74 + w); g.stroke(); g.restore(); }
    shadow(g, 24, 14, "rgba(20,0,12,.45)"); g.fillStyle = "#9c1836"; rr(g, -132, 14, 264, 104, 22); g.fill(); noSh(g); g.fillStyle = "#c42b4c"; rr(g, -132, 14, 264, 26, 13); g.fill(); g.fillStyle = "#e8c260"; rr(g, -18, 26, 36, 22, 6); g.fill(); g.restore();
    const b = back(seg(l, 1.5, 2)); G.answers.forEach((s, i) => { const x = 540 + (i ? 165 : -165), p = 1 + .03 * Math.sin(id * 4 + i * 2); g.save(); g.translate(x, 616 + dy * 1.5); g.scale(b * p, b * p); if (b > .02) { shadow(g, 18, 8, "rgba(20,0,12,.4)"); g.fillStyle = i ? "#f27b99" : "#fff5f2"; rr(g, -148, -44, 296, 88, 44); g.fill(); noSh(g); text(g, s, 0, 3, "bn", 42, i ? "#5a0f2b" : "#b3203f"); } g.restore(); });
    g.restore(); }
  if (yes > 0) {
    const beat = 1 + .05 * Math.pow(Math.max(0, Math.sin(id * 5.4)), 6), Y = V.tall ? 330 : 345;
    for (const p of P) { const k = io(seg(t, 39.65 + p.d * .5, 40.7 + p.d * .5)), z = p.s * 1.35, x = mix(p.sky[0], 540 + (p.heart[0] - 540) * 1.95 * beat, k) + Math.sin(k * Math.PI) * Math.cos(p.a) * 80, y = mix(p.sky[1], Y + (p.heart[1] - 318) * 1.8 * beat, k) + Math.sin(id + p.f) * 3; g.save(); g.globalAlpha *= seg(yes, 0, .5); g.translate(x, y); g.rotate(p.f + id * p.sp * .15); g.scale(z * (.5 + .5 * Math.abs(Math.cos(id * .4 + p.f))), z); g.drawImage(petal[p.c], -32, -32); g.restore(); }
    LIVE.fire2 ||= id; for (let q = 0; q < 3; q++) { const u = id - LIVE.fire2 - q * .75, n = Math.floor(u / 2.25); if (u < 0) continue; const p = P[(n * 11 + q * 37 + 5) % N]; confetti(g, u - n * 2.25, mix(V.x0 + 120, V.x1 - 120, p.su[0]), V.tall ? (p.su[1] < .5 ? mix(V.y0 + 80, 40, p.su[1] * 2) : mix(660, V.y1 - 80, p.su[1] * 2 - 1)) : mix(60, 640, p.su[1])); }
    const a = seg(t, 40.7, 41.2); { const r = g.createRadialGradient(540, Y, 30, 540, Y, 300); r.addColorStop(0, `rgba(110,15,55,${.6 * a})`); r.addColorStop(1, "rgba(110,15,55,0)"); g.fillStyle = r; g.fillRect(200, Y - 300, 680, 600); } g.save(); g.shadowBlur = 26; g.shadowColor = "rgba(90,5,40,.95)"; for (let i = 0; i < 2; i++) text(g, "I love you", 540, Y - 28, "script", 138, "#fff", a); g.shadowBlur = 16; for (let i = 0; i < 2; i++) text(g, G.mine, 540, Y + 82, "bn", 56, "#fff", seg(t, 41.2, 41.7)); g.restore();
    text(g, G.last, 540, V.tall ? 700 : 690, "bn", V.tall ? 50 : 42, "#ffe3ea", seg(t, 41.7, 42.3));
  }
}
function sparks(g, t, id) { if (t < 35.4) return; LIVE.fire ||= id; const l = id - LIVE.fire; for (let q = 0; q < 3; q++) { const u = l - q * .75, n = Math.floor(u / 2.25); if (u < 0) continue; const p = P[(n * 7 + q * 31) % N]; confetti(g, u - n * 2.25, mix(V.x0 + 120, V.x1 - 120, p.su[0]), mix(V.y0 + 70, V.tall ? -40 : 320, p.su[1])); } }
const LIVE = { scratch: [], ticks: [], pic: 0, picAt: 0, note: 0, noteAt: 0, fire: 0, fire2: 0 };
const ORDER = [["love", love], ["door", door], ["pic", pic], ["hoop", hoop], ["mail", mail], ["list", list], ["bouquet", bouquet], ["ask", ask]];
function draw(g, t, id = t) {   // each part fades into the next one
  for (let i = 0; i < ORDER.length; i++) { const [n, f] = ORDER[i], a = S[n], b = i < ORDER.length - 1 ? S[ORDER[i + 1][0]] + .35 : 1e9; if (t < a || t >= b) continue; g.save(); if (i) g.globalAlpha = 1; const L = cvL, q = L.getContext("2d"), C = g.canvas; if (L.width !== C.width || L.height !== C.height) { L.width = C.width; L.height = C.height; } if (i && t < a + .35) { q.setTransform(g.getTransform()); q.globalAlpha = 1; f(q, t, id); g.globalAlpha = io(seg(t, a, a + .35)); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(L, 0, 0); } else f(g, t, id); g.restore(); }
}
const cvL = cv(8, 8);
// pictures: "us1" looks for us1.jpg, us1.jpeg, us1.png and so on. A picture that is not there is skipped.
const EXT = [".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG", ".PNG"], IM = [];
G.photos = (G.photos || []).slice();
const PICS = Promise.all(G.photos.map(p => new Promise(done => {
  const c = cv(PW * 2, PH * 2), names = /\.\w+$/.test(p.file) ? [p.file] : EXT.map(e => p.file + e), im = new Image(); let i = 0;
  im.onload = () => { const k = Math.max(c.width / im.width, c.height / im.height); c.getContext("2d").drawImage(im, (c.width - im.width * k) / 2, (c.height - im.height * k) * (p.top ?? .4), im.width * k, im.height * k); done([p, c]); };
  im.onerror = () => ++i < names.length ? im.src = names[i] : done(null); im.src = names[0];
}))).then(r => { r = r.filter(Boolean); G.photos.splice(0, 99, ...r.map(x => x[0])); IM.splice(0, 99, ...(r.length ? r.map(x => x[1]) : [art])); });
IM.push(art);
function frames(g, id) { const i = LIVE.pic, k = i ? io(seg(id, LIVE.picAt, LIVE.picAt + .7)) : 1; g.save(); g.beginPath(); g.rect(280, 190, PW, PH); g.clip(); if (k < 1) g.drawImage(IM[i - 1], 280 - PW * k, 190, PW, PH); g.drawImage(IM[i] ?? art, 280 + PW * (1 - k), 190, PW, PH); g.restore(); }
window.LOVE = { draw, layout, V, S, LIVE, PW, PH, PICS };
})();
