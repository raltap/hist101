// The model: an equal-area map lies flat, time rises. Every territory is a stack of yearly sheets,
// as tall as the time it stayed Ottoman. Sheets are coloured by reign.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, DirectionalLight, BufferGeometry, Float32BufferAttribute,
  MeshStandardMaterial, MeshDepthMaterial, RGBADepthPacking, Mesh, ShapeUtils, Vector2, Vector3, LineSegments, LineBasicMaterial, ShaderMaterial,
  PlaneGeometry, BoxGeometry, SphereGeometry, ConeGeometry, InstancedMesh, MeshBasicMaterial, Matrix4, Quaternion, CanvasTexture, TubeGeometry, QuadraticBezierCurve3,
  Raycaster, Spherical, PCFShadowMap, SRGBColorSpace, Group, NormalBlending, MathUtils
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export const Y0 = 1768, Y1 = 1923, H = 0.074, LIFT = 0.07;
export const yOf = (year) => Math.max(0, (Math.min(year, Y1) - Y0) * H);
export const COL = { deep: "#0d2a30", sea: "#123d47", ground: "#2c505a", paper: "#f7f3e8", cause: "#f2603c", effect: "#f3b53f", ink: "#151515" };

const R = 63.71, LAT0 = 36 * Math.PI / 180, LON0 = 29 * Math.PI / 180;
export function project(lat, lon) {
  const la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
  const k = Math.sqrt(2 / (1 + Math.sin(LAT0) * Math.sin(la) + Math.cos(LAT0) * Math.cos(la) * Math.cos(lo - LON0)));
  return [R * k * Math.cos(la) * Math.sin(lo - LON0), -R * k * (Math.cos(LAT0) * Math.sin(la) - Math.sin(LAT0) * Math.cos(la) * Math.cos(lo - LON0))];
}

const NR = 12;
const clampVertex = `
  float kTop=min(aSpan.y,uNow); float kAlive=step(aSpan.x+.0005,uNow+.001*step(aSpan.x,.0001)+step(aSpan.x,.0001));
  vec3 transformed=vec3(position.x, kAlive>.5 ? mix(aSpan.x, max(kTop,aSpan.x)+${LIFT.toFixed(3)}, aK) : -3., position.z);`;

export function createModel(canvas, geo, reigns, opts) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new Scene(); scene.background = new Color(COL.deep); scene.fog = new Fog(COL.deep, 80, 170);
  const camera = new PerspectiveCamera(30, 1, 0.5, 260);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.minDistance = 9; controls.maxDistance = 92; controls.maxPolarAngle = 1.5; controls.zoomSpeed = 0.7; controls.rotateSpeed = 0.55; controls.panSpeed = 0.7;

  scene.add(new HemisphereLight("#fdf6e6", "#2c5a60", 1.55));
  const sun = new DirectionalLight("#fff0d6", 2.5); sun.position.set(-24, 40, 24); sun.castShadow = true;
  sun.shadow.mapSize.set(opts.small ? 2048 : 3072, opts.small ? 2048 : 3072); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04; sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -38, right: 34, top: 32, bottom: -32, near: 5, far: 110 });
  const fill = new DirectionalLight("#cfe4ff", 0.85); fill.position.set(22, 16, -30);
  scene.add(sun, sun.target, fill);

  const U = {
    uNow: { value: yOf(Y1) }, uXray: { value: 0 }, uH: { value: H },
    uRY: { value: Array.from({ length: NR }, (_, i) => i < reigns.length ? yOf(reigns[i].from) : 999) },
    uRC: { value: Array.from({ length: NR }, (_, i) => new Color(reigns[Math.min(i, reigns.length - 1)].c)) },
    uPaper: { value: new Color(COL.paper) }, uInk: { value: new Color("#1b1712") }, uHot: { value: -1 }
  };

  /* ---------- the table and the sheet ---------- */
  const [fx0, fy0, fx1, fy1] = geo.frame, fw = fx1 - fx0, fh = fy1 - fy0, fcx = (fx0 + fx1) / 2, fcz = -(fy0 + fy1) / 2;
  const table = new Mesh(new PlaneGeometry(420, 420), new MeshBasicMaterial({ color: COL.deep, fog: false }));
  table.rotation.x = -Math.PI / 2; table.position.y = -0.9; scene.add(table);
  const sheet = new Mesh(new BoxGeometry(fw + 1.6, 0.9, fh + 1.6), new MeshStandardMaterial({ color: COL.sea, roughness: 1 }));
  sheet.position.set(fcx, -0.45, fcz); sheet.receiveShadow = true; sheet.castShadow = true; scene.add(sheet);

  const ring = (r) => { const a = []; for (let i = 0; i < r.length; i += 2) a.push(new Vector2(r[i] / 1000, r[i + 1] / 1000)); return a; };
  const orient = (pts, ccw) => (ShapeUtils.area(pts) > 0) === ccw ? pts : pts.slice().reverse();

  { // other lands: a low, quiet relief
    const pos = [], nor = [];
    for (const rs of geo.land) {
      const c = orient(ring(rs[0]), true), hs = rs.slice(1).map((h) => orient(ring(h), false)), all = c.concat(...hs);
      for (const t of ShapeUtils.triangulateShape(c, hs)) for (const i of t) { pos.push(all[i].x, 0.05, -all[i].y); nor.push(0, 1, 0); }
      for (const r of [c, ...hs]) for (let i = 0; i < r.length; i++) {
        const p = r[i], q = r[(i + 1) % r.length], dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1;
        for (const [v, y] of [[p, 0], [q, 0], [q, 0.05], [p, 0], [q, 0.05], [p, 0.05]]) { pos.push(v.x, y, -v.y); nor.push(dy / l, 0, dx / l); }
      }
    }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
    const m = new Mesh(g, new MeshStandardMaterial({ color: COL.ground, roughness: 1 })); m.receiveShadow = true; scene.add(m);
  }
  const lineSet = (lists, y, color, opacity) => {
    const pos = [];
    for (const l of lists) for (let i = 0; i + 3 < l.length; i += 2) pos.push(l[i] / 1000, y, -l[i + 1] / 1000, l[i + 2] / 1000, y, -l[i + 3] / 1000);
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    const m = new LineSegments(g, new LineBasicMaterial({ color, transparent: true, opacity })); scene.add(m); return m;
  };
  const byD = {}; geo.water.forEach((w) => (byD[w[0]] = byD[w[0]] || []).push(w.slice(1)));
  Object.keys(byD).map(Number).sort((a, b) => a - b).forEach((d, i) => lineSet(byD[d], 0.015, "#bfe0d8", [0.5, 0.36, 0.25, 0.16, 0.09][i] || 0.08));
  lineSet(geo.rivers, 0.06, "#123d47", 0.9);
  { // map frame with a graduated border
    const f = [], o = 0.28, B = (a, b, c, d) => f.push([a * 1000, b * 1000, c * 1000, d * 1000]);
    for (const e of [0, o]) { B(fx0 - e, fy0 - e, fx1 + e, fy0 - e); B(fx1 + e, fy0 - e, fx1 + e, fy1 + e); B(fx1 + e, fy1 + e, fx0 - e, fy1 + e); B(fx0 - e, fy1 + e, fx0 - e, fy0 - e); }
    for (let x = Math.ceil(fx0); x < fx1; x++) { B(x, fy0, x, fy0 - o); B(x, fy1, x, fy1 + o); }
    for (let y = Math.ceil(fy0); y < fy1; y++) { B(fx0, y, fx0 - o, y); B(fx1, y, fx1 + o, y); }
    lineSet(f, 0.02, "#d8e6df", 0.55);
  }

  /* ---------- names printed on the sheet ---------- */
  const prints = [];
  function printName(o) {
    const cv = document.createElement("canvas"), x = cv.getContext("2d"), px = 96;
    const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ transparent: true, opacity: o.op || 0.5, depthWrite: false }));
    m.rotation.set(-Math.PI / 2, 0, o.rot || 0); m.position.set(o.at[0], o.sea ? 0.02 : 0.062, -o.at[1]); scene.add(m);
    prints.push((lang) => {
      const s = o[lang], font = `${o.sea ? "italic 500" : "600"} ${px}px ${o.sea ? "Literata" : "Archivo"}, serif`;
      x.font = font; x.letterSpacing = (o.sp || 18) + "px"; const w = x.measureText(s).width + 40; cv.width = w; cv.height = px * 1.5;
      x.font = font; x.letterSpacing = (o.sp || 18) + "px"; x.fillStyle = o.sea ? "#cfe9e1" : "#d5e2d8"; x.textBaseline = "middle"; x.fillText(s, 20, px * 0.78);
      const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; if (m.material.map) m.material.map.dispose(); m.material.map = t; m.material.needsUpdate = true;
      m.scale.set(o.size * w / px, o.size * 1.5, 1);
    });
  }
  [
    { tr: "AKDENİZ", en: "MEDITERRANEAN", at: [-6.2, -2.6], size: 1.15, sea: 1, op: 0.75, sp: 34 }, { tr: "KARADENİZ", en: "BLACK SEA", at: [4.7, 7.6], size: 0.95, sea: 1, op: 0.75, sp: 26 },
    { tr: "KIZILDENİZ", en: "RED SEA", at: [9.4, -14.6], size: 0.72, sea: 1, rot: -1.02, op: 0.7, sp: 22 }, { tr: "Adriyatik", en: "Adriatic", at: [-10.6, 8.3], size: 0.5, sea: 1, rot: -0.75, op: 0.6, sp: 8 },
    { tr: "RUSYA", en: "RUSSIA", at: [9.5, 14.6], size: 1.5, sp: 60 }, { tr: "AVUSTURYA", en: "AUSTRIA", at: [-9.6, 14.2], size: 1.1, sp: 40 }, { tr: "FRANSA", en: "FRANCE", at: [-21.5, 14.4], size: 1.1, sp: 40 },
    { tr: "İTALYA", en: "ITALY", at: [-14.2, 8.7], size: 0.6, rot: -0.75, sp: 16 }, { tr: "İRAN", en: "PERSIA", at: [20.2, 1.2], size: 1.3, sp: 60 }, { tr: "ARABİSTAN", en: "ARABIA", at: [17.6, -13.2], size: 0.9, sp: 40 }, { tr: "BÜYÜK SAHRA", en: "SAHARA", at: [-11.5, -15.2], size: 1.1, sp: 56 }
  ].forEach(printName);

  /* ---------- the stacks ---------- */
  const A = { position: [], normal: [], aK: [], aSpan: [], aPh: [], aSt: [], aCap: [], aId: [] }, E = { position: [], aK: [], aSpan: [] };
  const CODE = { D: 0, A: 1, O: 2 }, pieces = [];
  geo.pieces.forEach((p, pi) => {
    const polys = p.polys.map((rs) => { const c = orient(ring(rs[0]), true), hs = rs.slice(1).map((h) => orient(ring(h), false)); return { c, hs, tri: ShapeUtils.triangulateShape(c, hs), all: c.concat(...hs) }; });
    pieces.push({ ...p, polys });
    for (const [a, b, ph] of p.spans) {
      const sp = [a <= Y0 ? 0 : yOf(a), yOf(b)], st = [CODE[ph[0][1]], CODE[(ph[1] || ph[0])[1]], CODE[(ph[2] || ph[1] || ph[0])[1]]], th = [ph[1] ? yOf(ph[1][0]) : 999, ph[2] ? yOf(ph[2][0]) : 999];
      const push = (x, z, k, n, cap) => { A.position.push(x, k ? sp[1] : sp[0], z); A.normal.push(...n); A.aK.push(k); A.aSpan.push(...sp); A.aPh.push(...th); A.aSt.push(...st); A.aCap.push(cap); A.aId.push(pi); };
      for (const q of polys) {
        for (const t of q.tri) for (const i of t) push(q.all[i].x, -q.all[i].y, 1, [0, 1, 0], 1);
        if (sp[0] > 0) for (const t of q.tri) for (const i of [t[0], t[2], t[1]]) push(q.all[i].x, -q.all[i].y, 0, [0, -1, 0], 1);
        for (const r of [q.c, ...q.hs]) for (let i = 0; i < r.length; i++) {
          const u = r[i], v = r[(i + 1) % r.length], dx = v.x - u.x, dy = v.y - u.y, l = Math.hypot(dx, dy) || 1, n = [dy / l, 0, dx / l];
          push(u.x, -u.y, 0, n, 0); push(v.x, -v.y, 0, n, 0); push(v.x, -v.y, 1, n, 0); push(u.x, -u.y, 0, n, 0); push(v.x, -v.y, 1, n, 0); push(u.x, -u.y, 1, n, 0);
          for (const w of [u, v]) { E.position.push(w.x, sp[1], -w.y); E.aK.push(1); E.aSpan.push(...sp); }
        }
      }
    }
  });
  const g = new BufferGeometry(), itemSize = { position: 3, normal: 3, aK: 1, aSpan: 2, aPh: 2, aSt: 3, aCap: 1, aId: 1 };
  for (const k in A) g.setAttribute(k, new Float32BufferAttribute(A[k], itemSize[k]));
  const attrs = `attribute float aK; attribute vec2 aSpan; attribute vec2 aPh; attribute vec3 aSt; attribute float aCap; attribute float aId; uniform float uNow;
    varying vec3 vP; varying vec2 vSpan; varying vec2 vPh; varying vec3 vSt; varying float vCap; varying float vId;`;
  const mat = new MeshStandardMaterial({ color: "#ffffff", roughness: 0.96, transparent: true });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + attrs).replace("#include <begin_vertex>", clampVertex + "\n vP=transformed; vSpan=aSpan; vPh=aPh; vSt=aSt; vCap=aCap; vId=aId;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      uniform float uNow,uXray,uH,uHot; uniform float uRY[${NR}]; uniform vec3 uRC[${NR}]; uniform vec3 uPaper,uInk;
      varying vec3 vP; varying vec2 vSpan; varying vec2 vPh; varying vec3 vSt; varying float vCap; varying float vId;
      vec3 reignAt(float y){ vec3 c=uRC[0]; for(int i=1;i<${NR};i++) c=mix(c,uRC[i],step(uRY[i],y)); return c; }
      float h1(float n){ return fract(sin(n*91.17)*4375.85); }
      float rule(float v,float w){ float d=min(fract(v),1.-fract(v)); return (1.-smoothstep(w*.5,w*1.4,d))*(1.-smoothstep(.22,.5,w)); }`)
      .replace("#include <color_fragment>", `
      float done=step(vSpan.y+.002,uNow), top=min(vSpan.y,uNow);
      float y=vCap>.5 ? top-.01 : clamp(vP.y-${LIFT.toFixed(3)}*step(vSpan.x,.001),vSpan.x,top);
      vec3 rc=reignAt(max(y,0.)); float st=vSt.x; if(y>vPh.x) st=vSt.y; if(y>vPh.y) st=vSt.z;
      vec3 c; float yr=y/uH;
      if(vCap>.5){ c = done>.5 ? mix(rc,uPaper,.12) : mix(uPaper,rc,.2); }
      else { float n=h1(floor(yr)); c=mix(rc,uPaper,.06+.12*n);
        float fw=fwidth(yr); c=mix(c,uInk,.26*rule(yr,fw)); c=mix(c,uInk,.62*rule((yr+8.)/10.,fwidth(yr/10.))); }
      float u=vCap>.5 ? (vP.x+vP.z)*2.1 : (vP.x-vP.z)*2.1+vP.y*2.1; float du=max(fwidth(u),.0001);
      float hatch=smoothstep(.5-du,.5+du,abs(fract(u)-.5)*2.); hatch=mix(hatch,.5,smoothstep(.25,.9,du));
      vec3 strong=mix(rc,uInk,.08);
      if(st>1.5){ float v=vCap>.5 ? (vP.x-vP.z)*2.1 : (vP.x-vP.z)*2.1-vP.y*2.1; float dv=max(fwidth(v),.0001);
        float h2=smoothstep(.72-dv,.72+dv,abs(fract(v)-.5)*2.); float h3=smoothstep(.72-du,.72+du,abs(fract(u)-.5)*2.); float hh=mix(max(h2,h3),.4,smoothstep(.25,.9,du));
        c=mix(mix(c,uPaper,.62),strong,hh*.75); }
      else if(st>.5){ c=mix(c,mix(rc,uPaper,vCap>.5&&done<.5?.35:.62),hatch*.8); }
      if(abs(vId-uHot)<.5) c=mix(c,vec3(1.,.93,.7),.38);
      float al=1.; if(uXray>0.){ float ed= vCap>.5 ? .05 : .055+.3*rule((yr+8.)/10.,fwidth(yr/10.)); al=mix(1.,ed,uXray); c=mix(c,mix(c,uPaper,.35),uXray); }
      diffuseColor=vec4(c,al);`);
  };
  const stacks = new Mesh(g, mat); stacks.castShadow = stacks.receiveShadow = true; stacks.frustumCulled = false; stacks.renderOrder = 2;
  const dm = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  dm.onBeforeCompile = (s) => { s.uniforms.uNow = U.uNow; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aK; attribute vec2 aSpan; uniform float uNow;").replace("#include <begin_vertex>", clampVertex); };
  stacks.customDepthMaterial = dm; scene.add(stacks);

  const eg = new BufferGeometry(); eg.setAttribute("position", new Float32BufferAttribute(E.position, 3)); eg.setAttribute("aK", new Float32BufferAttribute(E.aK, 1)); eg.setAttribute("aSpan", new Float32BufferAttribute(E.aSpan, 2));
  const edges = new LineSegments(eg, new ShaderMaterial({
    uniforms: { uNow: U.uNow, uXray: U.uXray, uInk: U.uInk, uPaper: U.uPaper }, transparent: true, depthWrite: false,
    vertexShader: `attribute float aK; attribute vec2 aSpan; uniform float uNow; void main(){ ${clampVertex} transformed.y+=.012; vec4 mv=modelViewMatrix*vec4(transformed,1.); mv.z+=.02; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uInk,uPaper; uniform float uXray; void main(){ gl_FragColor=vec4(mix(uInk,uPaper,uXray), mix(.5,.3,uXray)); }`
  })); edges.frustumCulled = false; edges.renderOrder = 3; scene.add(edges);

  /* ---------- events: beads in space-time ---------- */
  const beads = new InstancedMesh(new SphereGeometry(0.13, 16, 12), new MeshBasicMaterial({ transparent: true }), opts.events.length);
  beads.renderOrder = 6; beads.frustumCulled = false; scene.add(beads);
  const M = new Matrix4(), Q = new Quaternion(), beadState = new Map();
  function setBeads(fn) {
    opts.events.forEach((e, i) => { const s = fn(e); M.compose(e.pos, Q, new Vector3(s.k, s.k, s.k)); beads.setMatrixAt(i, M); beads.setColorAt(i, new Color(s.c || "#ffffff")); beadState.set(e.id, s); });
    beads.instanceMatrix.needsUpdate = true; if (beads.instanceColor) beads.instanceColor.needsUpdate = true; invalidate();
  }
  /* ---------- threads: cause and effect through time ---------- */
  const threads = new Group(); threads.renderOrder = 5; scene.add(threads);
  const T = { value: 0 };
  function thread(a, b, color, grow) { // a = earlier (cause), b = later (effect)
    const axis = opts.axis, mid = a.clone().add(b).multiplyScalar(0.5), out = new Vector3(mid.x - axis.x, 0, mid.z - axis.z);
    if (out.length() < 0.5) out.set(0.6, 0, 0.8); out.normalize();
    const d = a.distanceTo(b); mid.addScaledVector(out, Math.min(3.2, 0.5 + d * 0.16)); mid.y += Math.min(1.6, d * 0.06);
    const curve = new QuadraticBezierCurve3(a, mid, b), len = curve.getLength(), geo2 = new TubeGeometry(curve, 48, 0.055, 7, false);
    const m = new ShaderMaterial({
      uniforms: { uT: T, uC: { value: new Color(color) }, uL: { value: len }, uG: { value: grow ? 0 : 1 } }, transparent: true, depthWrite: false,
      vertexShader: "varying float vU; void main(){ vU=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "varying float vU; uniform float uT,uL,uG; uniform vec3 uC; void main(){ if(vU>uG) discard; float f=fract(vU*uL*.55-uT); float p=smoothstep(.0,.35,f)*(1.-smoothstep(.55,1.,f)); gl_FragColor=vec4(mix(uC*.78,uC*1.05+.12,p),.96); }"
    });
    const mesh = new Mesh(geo2, m); mesh.renderOrder = 5; threads.add(mesh);
    const cone = new Mesh(new ConeGeometry(0.17, 0.46, 12), new MeshBasicMaterial({ color })); const tan = curve.getTangent(1), tip = curve.getPoint(Math.max(0, 1 - 0.32 / len));
    cone.position.copy(tip); cone.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), tan); cone.renderOrder = 6; cone.visible = !grow; threads.add(cone);
    if (grow) anim(1100, (k) => { m.uniforms.uG.value = k; if (k >= 1) cone.visible = true; });
    invalidate();
  }
  function clearThreads() { for (const c of threads.children.slice()) { c.geometry.dispose(); c.material.dispose(); threads.remove(c); } invalidate(); }

  /* ---------- the measuring rod: years and reigns ---------- */
  const rod = new Group(); scene.add(rod); const rodAt = opts.rodAt;
  reigns.forEach((r, i) => {
    const a = yOf(r.from), b = yOf(i + 1 < reigns.length ? reigns[i + 1].from : Y1); if (b - a < 0.02) return;
    const m = new Mesh(new BoxGeometry(0.34, b - a, 0.34), new MeshStandardMaterial({ color: r.c, roughness: 0.9 })); m.position.set(rodAt[0], (a + b) / 2 + LIFT, -rodAt[1]); m.castShadow = true; m.userData = { a, b }; rod.add(m);
  });

  // a thin year axis through the capital, shown only in the x-ray
  const axP = [], ax0 = opts.axis; axP.push(ax0.x, 0, ax0.z, ax0.x, yOf(Y1) + LIFT, ax0.z); for (let y = 1770; y <= 1920; y += 10) { const w = y % 50 ? 0.14 : 0.3, h = yOf(y) + LIFT; axP.push(ax0.x - w, h, ax0.z, ax0.x + w, h, ax0.z); }
  const axG = new BufferGeometry(); axG.setAttribute("position", new Float32BufferAttribute(axP, 3)); const axis = new LineSegments(axG, new LineBasicMaterial({ color: "#f2ecdc", transparent: true, opacity: 0 })); axis.renderOrder = 4; scene.add(axis);
  function growRod(y) { for (const m of rod.children) { const { a, b } = m.userData, t = Math.min(b, y); m.visible = t > a + 0.01; if (m.visible) { m.scale.y = (t - a) / (b - a); m.position.y = (a + t) / 2 + LIFT; } } }
  const setRod = (v) => { rod.visible = v; invalidate(); };
  /* ---------- camera ---------- */
  const anims = new Set();
  function anim(ms, fn, ease) { const o = { t0: performance.now(), ms: Math.max(1, ms), fn, ease: ease || ((k) => 1 - Math.pow(1 - k, 4)) }; anims.add(o); invalidate(); return o; }
  let fly = null;
  const inOut = (k) => k < 0.5 ? 8 * k * k * k * k : 1 - Math.pow(-2 * k + 2, 4) / 2;
  function flyTo(v, ms) {
    if (fly) anims.delete(fly);
    const s = new Spherical().setFromVector3(camera.position.clone().sub(controls.target)), t0 = controls.target.clone(), r0 = s.radius, a0 = s.theta, e0 = s.phi;
    const t1 = v.target, r1 = v.dist, e1 = Math.PI / 2 - v.el; let a1 = v.az; while (a1 - a0 > Math.PI) a1 -= 2 * Math.PI; while (a1 - a0 < -Math.PI) a1 += 2 * Math.PI;
    const go = (k) => { controls.target.lerpVectors(t0, t1, k); s.set(MathUtils.lerp(r0, r1, k), MathUtils.lerp(e0, e1, k), MathUtils.lerp(a0, a1, k)); camera.position.setFromSpherical(s).add(controls.target); };
    if (opts.reduced || !ms) { go(1); controls.update(); invalidate(); return; }
    fly = anim(ms, go, inOut);
  }
  controls.addEventListener("start", () => { if (fly) { anims.delete(fly); fly = null; } opts.onGrab && opts.onGrab(); });
  controls.addEventListener("change", () => invalidate());

  let W = 1, Hh = 1, inset = { r: 0, b: 0 };
  function resize(w, h, ins) {
    W = w; Hh = h; if (ins) inset = ins;
    renderer.setPixelRatio(ratio || Math.min(window.devicePixelRatio || 1, opts.small ? 1.75 : 2)); renderer.setSize(w, h, false);
    camera.aspect = w / h; const vw = w - inset.r, vh = h - inset.b; camera.fov = vw / vh < 1 ? 44 : 30;
    camera.setViewOffset(w, h, inset.r / 2, inset.b / 2, w, h); camera.updateProjectionMatrix(); invalidate();
  }
  const v3 = new Vector3();
  function toScreen(p) { v3.copy(p).project(camera); return { x: (v3.x * 0.5 + 0.5) * W, y: (-v3.y * 0.5 + 0.5) * Hh, z: v3.z }; }

  /* ---------- picking: test the visible top of every stack ---------- */
  const ray = new Raycaster(), ndc = new Vector2(), hit = new Vector3();
  const inRing = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i].y > y) !== (r[j].y > y) && x < (r[j].x - r[i].x) * (y - r[i].y) / (r[j].y - r[i].y) + r[i].x) c = !c; return c; };
  function pick(px, py) {
    ndc.set(px / W * 2 - 1, -(py / Hh) * 2 + 1); ray.setFromCamera(ndc, camera); let best = null;
    const o = ray.ray.origin, d = ray.ray.direction; if (Math.abs(d.y) < 1e-4) return null;
    pieces.forEach((p, i) => {
      const live = p.spans.filter((s) => yOf(s[0]) <= U.uNow.value + 0.001 || s[0] <= Y0); if (!live.length) return;
      const y = Math.min(yOf(live[live.length - 1][1]), U.uNow.value) + LIFT, t = (y - o.y) / d.y; if (t < 0 || (best && t > best.t)) return;
      hit.copy(d).multiplyScalar(t).add(o); if (p.polys.some((q) => inRing(q.c, hit.x, -hit.z))) best = { t, i, piece: p, point: hit.clone() };
    });
    return best;
  }

  /* ---------- loop ---------- */
  let need = true, running = false, last = 0, spin = 0, shadowDirty = true, shadowAt = 0, slow = 0, ratio = 0;
  function invalidate() { need = true; if (!running) { running = true; requestAnimationFrame(frame); } }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; let live = false;
    for (const a of Array.from(anims)) { const k = Math.min(1, Math.max(0, (now - a.t0) / a.ms)); a.fn(a.ease(k), k); if (k >= 1) { anims.delete(a); if (a === fly) fly = null; a.done && a.done(); } live = true; }
    if (spin && !opts.reduced) { const s = new Spherical().setFromVector3(camera.position.clone().sub(controls.target)); s.theta += spin * dt; camera.position.setFromSpherical(s).add(controls.target); live = true; }
    if (threads.children.length && !opts.reduced) { T.value += dt * 0.5; live = true; }
    if (controls.update()) live = true;
    // shadows follow at a slower pace while time runs; resolution drops if the machine cannot keep up
    if (shadowDirty && (now - shadowAt > 90)) { renderer.shadowMap.needsUpdate = true; shadowDirty = false; shadowAt = now; } else if (shadowDirty) live = true;
    if (live && dt < 0.05) { slow = slow * 0.95 + dt * 0.05; if (!ratio) ratio = renderer.getPixelRatio(); if (slow > 0.026 && ratio > 1 && now > 2500) { ratio = Math.max(1, ratio - 0.25); renderer.setPixelRatio(ratio); renderer.setSize(W, Hh, false); slow = 0.012; } }
    if (need || live) { need = false; opts.onFrame && opts.onFrame(); renderer.render(scene, camera); }
    if (live || need) requestAnimationFrame(frame); else running = false;
  }
  function setNow(y) { U.uNow.value = y; growRod(y); shadowDirty = true; invalidate(); }
  let xa = null;
  function setXray(on, ms = 700) {
    const a = U.uXray.value, b = on ? 1 : 0; if (a === b && !xa) return; if (xa) anims.delete(xa);
    mat.depthWrite = !on; stacks.castShadow = !on; renderer.shadowMap.needsUpdate = true;
    if (opts.reduced) { U.uXray.value = b; axis.material.opacity = b * 0.7; invalidate(); return; }
    xa = anim(ms, (k) => { U.uXray.value = MathUtils.lerp(a, b, k); axis.material.opacity = U.uXray.value * 0.7; }); xa.done = () => { xa = null; };
  }
  return {
    camera, controls, pieces, U, setNow, setXray, setBeads, thread, clearThreads, flyTo, resize, toScreen, pick, invalidate, anim, stop: (a) => anims.delete(a),
    setSpin: (v) => { spin = v; invalidate(); }, setHot: (i) => { if (U.uHot.value !== i) { U.uHot.value = i; invalidate(); } }, setLang: (l) => { prints.forEach((f) => f(l)); invalidate(); }, rodAt, setRod, renderer
  };
}
