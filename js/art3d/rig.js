// Squelette de l'avatar 3D : calculs purs (aucun affichage). Repère en mètres : y vers le haut,
// visage vers +z, gauche du personnage vers +x. Une pose donne la rotation de chaque os dans le monde.
// Les membres se décrivent de deux façons :
//   directions  { u: [x,y,z], f: [x,y,z] }  bras puis avant-bras (ou cuisse puis tibia), dans le repère du buste / bassin ;
//   contact     { at: [x,y,z], e: [x,y,z] } main ou pied posé à un endroit précis, e = où pointe le coude / genou.
// x est toujours « vers l'extérieur » : le côté droit est le miroir du gauche.

export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a) => Math.hypot(a[0], a[1], a[2]);
export const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const RAD = Math.PI / 180;
const off = (v, axis) => norm(add(v, axis, -dot(v, axis))); // partie de v perpendiculaire à l'axe

// Matrices 3×3 en colonnes [c0, c1, c2]
export const mul3 = (A, B) => B.map((c) => rot(A, c));
export const rot = (M, v) => [M[0][0] * v[0] + M[1][0] * v[1] + M[2][0] * v[2], M[0][1] * v[0] + M[1][1] * v[1] + M[2][1] * v[2], M[0][2] * v[0] + M[1][2] * v[1] + M[2][2] * v[2]];
const tr = (M) => [[M[0][0], M[1][0], M[2][0]], [M[0][1], M[1][1], M[2][1]], [M[0][2], M[1][2], M[2][2]]];
export const ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export function axisRot(a, deg) {
  const [x, y, z] = norm(a); const c = Math.cos(deg * RAD); const s = Math.sin(deg * RAD); const t = 1 - c;
  return [[t * x * x + c, t * x * y + s * z, t * x * z - s * y], [t * x * y - s * z, t * y * y + c, t * y * z + s * x], [t * x * z + s * y, t * y * z - s * x, t * z * z + c]];
}
// [flexion avant, rotation vers la gauche, inclinaison vers la gauche], en degrés
export const euler = ([p = 0, y = 0, r = 0]) => mul3(axisRot([0, 1, 0], y), mul3(axisRot([1, 0, 0], p), axisRot([0, 0, 1], -r)));
const frame = (axis, side) => { const a = norm(axis); const s = off(side, a); return [a, s, cross(a, s)]; };
const turn = (from, to) => mul3(to, tr(from)); // rotation qui amène un repère sur un autre
// Rotation partielle (0 → identité, 1 → M)
function part(M, t) {
  const c = Math.max(-1, Math.min(1, (M[0][0] + M[1][1] + M[2][2] - 1) / 2)); const a = Math.acos(c); if (a < 1e-4) return ID;
  return axisRot([M[1][2] - M[2][1], M[2][0] - M[0][2], M[0][1] - M[1][0]], (a / RAD) * t);
}

export function makeRig(bones, joints) {
  const id = Object.fromEntries(bones.map(([n], i) => [n, i])); const J = (n) => joints[id[n]];
  const side = (s) => {
    const [S, E, W, M, I, P] = ['upperarm', 'lowerarm', 'hand', 'middle_01', 'index_01', 'pinky_01'].map((n) => J(`${n}_${s}`));
    const [H, K, A, B] = ['thigh', 'calf', 'foot', 'ball'].map((n) => J(`${n}_${s}`));
    const fin = norm(sub(M, W)); let palm = off(cross(sub(I, P), fin), fin); if (palm[1] > 0) palm = palm.map((v) => -v); // paume vers le bas au repos
    const up = norm(sub(E, S)); const fo = norm(sub(W, E));
    return { S, E, W, H, K, A, B, fin, palm, up, fo, flexA: off([0, 0.25, 1], up), flexF: off([0, 0.25, 1], fo), th: norm(sub(K, H)), sh: norm(sub(A, K)),
      l1: len(sub(E, S)), l2: len(sub(W, E)), l3: len(sub(K, H)), l4: len(sub(A, K)), sg: s === 'l' ? 1 : -1 };
  };
  return { bones, joints, id, J, L: side('l'), R: side('r'), hip: J('pelvis')[1], k: J('pelvis')[1] / 0.9 };
}

// Axe de la charnière (coude, genou) : perpendiculaire aux deux segments. Il oriente les deux os et reste valable à toute
// flexion ; un repère tiré du côté de la flexion s'annule puis s'inverse à 90°. Presque tendu, la charnière de repos h0 sert.
function hingeOf(u, f, h0) {
  const c = cross(u, f); const w = Math.max(0, Math.min(1, (len(c) - 0.04) / 0.16)); return off(add(h0.map((v) => v * (1 - w)), c, w / (len(c) || 1)), u);
}

function twoBone(S, target, pole, l1, l2) {
  const d = sub(target, S); const D = Math.min(len(d), (l1 + l2) * 0.9985); const dir = norm(d);
  const c = Math.max(-1, Math.min(1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D))); const p = off(pole, dir);
  const E = add(add(S, dir, l1 * c), p, l1 * Math.sqrt(1 - c * c));
  return [E, add(S, dir, D)];
}

// Passage d'un membre « dirigé » (u, f) à un membre « posé » (at) : les deux sont calculés, puis on va de l'un à l'autre
// dans le repère du corps, sans saut (champ mx, donné par mixPose).
function arc(a, b, t) { const c = Math.max(-1, Math.min(1, dot(a, b))); const w = Math.acos(c); if (w < 0.02) return norm(mix(a, b, t)); if (w > 3.1) return norm(add(mix(a, b, t), [0, 0, 1], Math.sin(Math.PI * t))); const s = Math.sin(w); return norm(add(a.map((v) => (v * Math.sin((1 - t) * w)) / s), b, Math.sin(t * w) / s)); }

// pose → { R: rotations, P: positions des os, hands, feet }
export function solve(rig, q) {
  const { id, J } = rig; const n = rig.bones.length; const R = new Array(n); const P = new Array(n);
  const place = (name, M, pos) => { const i = id[name]; R[i] = M; const p = rig.bones[i][1]; P[i] = pos || (p < 0 ? [0, 0, 0] : add(P[p], rot(R[p], sub(rig.joints[i], rig.joints[p])))); return P[i]; };
  const k = rig.k; const at = (v) => [v[0] * k, v[1] * k, v[2] * k];
  const world = q.turn ? euler([0, q.turn, 0]) : ID; const W = (v) => rot(world, v);
  const hipR = mul3(world, euler(q.r || [0, 0, 0])); const bend = euler(q.s || [0, 0, 0]); const chest = mul3(hipR, bend);
  place('Root', ID, [0, 0, 0]);
  const pel = q.p || [0, 0.9, 0]; place('pelvis', hipR, W(at(pel)));
  // Le dos se répartit sur trois vertèbres mobiles ; le bas du dos suit d'abord le bassin
  place('spine_01', mul3(hipR, part(bend, 0.3))); place('spine_02', mul3(hipR, part(bend, 0.68))); place('spine_03', chest);
  const head = euler(q.n || [0, 0, 0]); place('neck_01', mul3(chest, part(head, 0.45))); place('head', mul3(chest, head));
  const out = { R, P, chest, hipR, hands: {}, feet: {}, k };

  for (const s of ['l', 'r']) {
    const B = rig[s === 'l' ? 'L' : 'R']; const m = B.sg; const flip = (v) => [v[0] * m, v[1], v[2]];
    // ---- Bras
    const a = { ...(q.a || {}), ...(s === 'l' ? q.al : q.ar) }; const pair = a.mx; const via = (x, y) => rot(chest, arc(norm(rot(tr(chest), x)), norm(rot(tr(chest), y)), pair[2]));
    const rest = [0.12, -1, 0.02];
    // Omoplate et clavicule accompagnent le bras quand il s'élève ou avance
    const Cl = id['clavicle_' + s]; const aim = (b) => (b.at ? norm(sub(W(at(flip(b.at))), P[id.spine_03])) : rot(chest, flip(b.u || rest))); const guess = pair ? via(aim(pair[0]), aim(pair[1])) : aim(a);
    const loc = rot(tr(chest), guess); const lift = Math.max(0, loc[1] + 0.35) * 17 + (pair ? (pair[0].shrug || 0) * (1 - pair[2]) + (pair[1].shrug || 0) * pair[2] : a.shrug || 0); const reach = loc[2] * 9 + (a.pro || 0);
    place('clavicle_' + s, mul3(chest, mul3(axisRot([0, 0, 1], lift * m), axisRot([0, 1, 0], -reach * m))));
    const Sh = add(P[Cl], rot(R[Cl], sub(B.S, rig.joints[Cl]))); 
    const reachOf = (a) => { let El; let Wr; let h;
    if (!a.at) {
      const dirU = rot(chest, flip(a.u || rest)); El = add(Sh, norm(dirU), B.l1); const f = rot(chest, flip(a.f || a.u || [0.06, -1, 0.14])); Wr = add(El, norm(f), B.l2);
      const u = norm(dirU); h = hingeOf(u, norm(f), norm(cross(u, rot(chest, flip(a.e ? a.e.map((v) => -v) : [-0.15, 0.1, 1])))));
    } else {
      const pole = a.w ? W(flip(a.e || [0.4, -0.3, -1])) : rot(chest, flip(a.e || [0.4, -0.3, -1]));
      [El, Wr] = twoBone(Sh, W(at(flip(a.at))), pole, B.l1, B.l2); h = norm(cross(pole, sub(Wr, Sh)));
    }
    const sp = (v) => (a.w || a.at ? W(flip(v)) : rot(chest, flip(v))); const fin = a.d ? norm(sp(a.d)) : norm(sub(Wr, El)); return { El, Wr, h, fin, palm: off(sp(a.p || [-1, 0, 0.12]), fin) }; };
    let { El, Wr, h, fin, palm } = reachOf(pair ? pair[0] : a);
    if (pair) { const b = reachOf(pair[1]); const E2 = add(Sh, via(sub(El, Sh), sub(b.El, Sh)), B.l1); Wr = add(E2, via(sub(Wr, El), sub(b.Wr, b.El)), B.l2); El = E2; h = via(h, b.h); fin = via(fin, b.fin); palm = off(via(palm, b.palm), fin); }
    const ax1 = norm(sub(El, Sh)); const ax2 = norm(sub(Wr, El));
    place('upperarm_' + s, turn(frame(B.up, B.flexA), frame(ax1, cross(h, ax1))), Sh);
    // Main : paume (p) et doigts (d) ; l'avant-bras absorbe une partie de la rotation, comme le vrai
    const handR = turn(frame(B.fin, B.palm), frame(fin, palm)); const free2 = turn(frame(B.fo, B.flexF), frame(ax2, cross(h, ax2)));
    // torsion entre l'avant-bras neutre et la main, autour de l'axe de l'avant-bras ; la main est d'abord redressée dans cet
    // axe, sinon la mesure s'annule quand le poignet est plié à 90° (pompes)
    const bw = cross(fin, ax2); const straight = len(bw) > 1e-4 ? axisRot(bw, Math.atan2(len(bw), dot(fin, ax2)) / RAD) : ID;
    const v0 = off(rot(free2, B.palm), ax2); const v1 = off(rot(straight, palm), ax2); let tw = Math.atan2(dot(cross(v0, v1), ax2), dot(v0, v1)) / RAD; tw = Math.max(-150, Math.min(150, tw));
    place('lowerarm_' + s, mul3(axisRot(ax2, tw * 0.55), free2), El); place('hand_' + s, handR, Wr);
    const g = pair ? (pair[0].g ?? 0.22) * (1 - pair[2]) + (pair[1].g ?? 0.22) * pair[2] : a.g ?? 0.22; const gAxis = cross(fin, palm);
    for (const f of ['index', 'middle', 'ring', 'pinky']) for (let i = 1; i < 4; i++) place(`${f}_0${i}_${s}`, mul3(axisRot(gAxis, (i === 1 ? 72 : i === 2 ? 172 : 232) * g * (f === 'pinky' ? 1.06 : 1)), handR));
    for (let i = 1; i < 4; i++) place(`thumb_0${i}_${s}`, mul3(axisRot(fin, m * -34 * g), mul3(axisRot(gAxis, 38 * g * i * 0.7), handR)));
    out.hands[s] = { pos: Wr, fin, palm, axis: gAxis, grip: add(add(Wr, fin, 0.088 * k), palm, 0.036 * k) };

    // ---- Jambe
    const l = { ...(q.l || {}), ...(s === 'l' ? q.ll : q.lr) }; const Hp = add(P[id.pelvis], rot(hipR, sub(B.H, J('pelvis')))); 
    const legOf = (l) => { let Kn; let An; let hk; let footR;
    if (l.u) {
      const u = norm(rot(hipR, flip(l.u))); const f = norm(rot(hipR, flip(l.f || l.u))); Kn = add(Hp, u, B.l3); An = add(Kn, f, B.l4);
      hk = hingeOf(u, f, l.e ? norm(cross(u, rot(hipR, flip(l.e.map((v) => -v))))) : rot(hipR, [1, 0, 0]));
      const shR = turn(frame(B.sh, off([0, 0, -1], B.sh)), frame(f, cross(hk, f))); footR = mul3(shR, euler([l.t || 0, 0, 0]));
    } else {
      const [x, y, z] = l.at || [0.11, 0, 0]; const [pt = 0, yw = 10, ro = 0] = l.t || []; footR = mul3(world, mul3(euler([0, yw * m, ro * m]), axisRot([1, 0, 0], pt)));
      // pivot : l'avant du pied si le talon se lève, le talon si la pointe se lève
      const flat = W(at(flip([x, y, z]))); const base = (v) => add(flat, rot(mul3(world, euler([0, yw * m, 0])), sub(v, [B.A[0], 0, B.A[2]])));
      const pv = pt > 0 ? [B.B[0], 0.012, B.B[2]] : [B.A[0], 0, B.A[2] - 0.045]; An = add(base(pv), rot(footR, sub(B.A, pv)));
      const e = W(flip(l.e || [Math.sin(yw * RAD) + 0.05, 0.02, Math.cos(yw * RAD)])); [Kn, An] = twoBone(Hp, An, e, B.l3, B.l4); hk = norm(cross(e, sub(An, Hp)));
    }
    return { Kn, An, hk, footR }; };
    let { Kn, An, hk, footR } = legOf(l.mx ? l.mx[0] : l);
    if (l.mx) { const t = l.mx[2]; const b = legOf(l.mx[1]); const go = (x, y) => rot(hipR, arc(norm(rot(tr(hipR), x)), norm(rot(tr(hipR), y)), t)); const K2 = add(Hp, go(sub(Kn, Hp), sub(b.Kn, Hp)), B.l3); An = add(K2, go(sub(An, Kn), sub(b.An, b.Kn)), B.l4); const low = Math.min(legOf(l.mx[0]).An[1], b.An[1]); if (An[1] < low) [Kn, An] = twoBone(Hp, [An[0], low, An[2]], sub(K2, Hp), B.l3, B.l4); else Kn = K2; hk = go(hk, b.hk); footR = mul3(part(mul3(b.footR, tr(footR)), t), footR); }
    const th = norm(sub(Kn, Hp)); const sh = norm(sub(An, Kn));
    place('thigh_' + s, turn(frame(B.th, off([0, 0, -1], B.th)), frame(th, cross(hk, th))), Hp);
    place('calf_' + s, turn(frame(B.sh, off([0, 0, -1], B.sh)), frame(sh, cross(hk, sh))), Kn);
    place('foot_' + s, footR, An); const roll = l.at && l.t && l.t[0] > 0 ? l.t[0] : 0;
    place('ball_' + s, roll ? mul3(footR, axisRot([1, 0, 0], -roll * 0.85)) : l.toe ? mul3(footR, axisRot([1, 0, 0], l.toe)) : footR);
    out.feet[s] = { pos: An, knee: Kn, hip: Hp, ball: P[id['ball_' + s]] };
    out.hands[s].elbow = El; out.hands[s].shoulder = Sh;
  }
  return out;
}

// Matrices envoyées à la carte graphique : 3 lignes de 4 nombres par os
export function skinMatrices(rig, sol, arr) {
  for (let i = 0; i < rig.bones.length; i++) {
    const M = sol.R[i]; const t = sub(sol.P[i], rot(M, rig.joints[i]));
    for (let r = 0; r < 3; r++) { const o = i * 12 + r * 4; arr[o] = M[0][r]; arr[o + 1] = M[1][r]; arr[o + 2] = M[2][r]; arr[o + 3] = t[r]; }
  }
  return arr;
}
