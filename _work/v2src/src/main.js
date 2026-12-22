import { Vector3 } from "three";
import geo from "./geo.json";
import places from "./places.json";
import { createModel, project, yOf, Y0, Y1, H, LIFT, COL } from "./scene.js";

const C = window.COURSES.hist101, V = window.HIST_V2 || { tours: {}, decisions: [] };
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem("hist101." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("hist101." + k, JSON.stringify(v)); } catch (e) {} }
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const small = () => innerWidth < 860;

/* ---------- words ---------- */
const T = {
  tr: {
    title: "İmparatorluğun Kesiti", sub: "HIST 101 · 1768–1923", classic: "Klasik site", classicEv: "Klasik sitede aç",
    lead: "Harita yerde yatıyor, zaman yukarı doğru akıyor. Her toprak, Osmanlı’da kaldığı yıl kadar yükseliyor.",
    lead2: "Her yaprak bir yıl. Her renk bir padişah. Kısa kalan her sütun, erken kopan bir toprak.",
    start: "1768’e in ve başla", free: "Serbestçe gez",
    gez: "Gez", hikaye: "Hikâye", kazi: "Kazı", karar: "Karar",
    gezT: "Zamanı sürükle, imparatorluğu izle", gezP: "Alttaki cetvelde yılı değiştir ya da oynat. Bir olaya tıklayınca imparatorluğun içi görünür: kırmızı yollar onu doğuranlar, sarı yollar onun doğurdukları.",
    around: "Bu yılların olayları", reignOf: "Tahtta", legend: "Yüzeydeki desenler", lgD: "Doğrudan yönetim", lgA: "Özerk ya da bağlı", lgO: "Kâğıt üstünde Osmanlı, başkasının elinde",
    why: "Neden o zaman?", cons: "Ne değişti?", causes: "Onu doğuranlar", effects: "Onun doğurdukları", myth: "Yaygın yanılgı", more: "Ayrıntılı oku", less: "Ayrıntıyı kapat", back: "Kapat", terms: "Kavramlar",
    storyT: "Dönemi baştan sona izle", storyP: "Bir konu seç. Kamera olaydan olaya uçar, anlatı seni bir sonrakine bağlar.", week: "Hafta", step: "Adım", prev: "Geri", next: "İleri", done: "Bitti", nextTopic: "Sonraki konu", listen: "Sesli anlat", mute: "Sesi durdur", openEv: "Bu olayı incele", allTopics: "Konular",
    digT: "Yüzeyden başla, sebebe doğru kaz", digP: "Bir sonuçtan başla. Her adımda onu doğrudan doğuran olayı bul. Doğru bildikçe katmanların içinde aşağı inersin. Sonunda elinde bir sınav cevabının iskeleti kalır.", digFrom: "Nereden kazmaya başlayalım?", digQ: "Bunlardan hangisi buna doğrudan yol açtı?", digNo: "Bu bağ değil.", digYes: "Doğru bağ.", digOn: "Daha derine", digEnd: "Zincirin tamam", digEndP: "Aşağıdan yukarı okuyunca bir neden-sonuç anlatısı çıkıyor. Sınavda bu sırayla yazabilirsin.", digFirst: "ilk denemede", digAgain: "Yeniden kaz", digOther: "Başka yerden kaz", copy: "Zinciri kopyala", copied: "Kopyalandı", dug: "yıl kazıldı", stop: "Burada bitir",
    decT: "Onun yerinde olsan?", decP: "Tarihi sonucu bilerek okuruz. O gün kararı verenler bilmiyordu. Eldeki imkânlarla seç, sonra ne olduğunu gör.", decPick: "Ne yaparsın?", decYou: "Senin yolun", decReal: "Gerçekte seçilen yol", decOther: "Öteki yol", decLesson: "Bu anın öğrettiği", decAll: "Kararlar", decNext: "Sıradaki karar", decSame: "Tarihte de bu yol seçildi.",
    play: "Oynat", pause: "Durdur", year: "Yıl", land: "1768’deki toprağın yaklaşık %{n}’i", landNote: "Parçalar bugünkü il sınırlarından yaklaşık olarak kuruldu.", noEv: "Bu yıllarda işaretli olay yok.", lost: "elden çıktı", now: "şu an", untilL: "yılına kadar", panel: "Anlatım", mustafa: "III. Mustafa", republic: "Cumhuriyet", noGL: "Tarayıcın bu 3B görünümü açamadı. Aynı içerik klasik sitede.", loading: "Harita yaprakları diziliyor…", srcNote: "Sınırlar: Natural Earth (kamu malı), yaklaşık."
  },
  en: {
    title: "Cross-Section of an Empire", sub: "HIST 101 · 1768–1923", classic: "Classic site", classicEv: "Open in the classic site",
    lead: "The map lies flat and time rises. Every territory is as tall as the years it stayed Ottoman.",
    lead2: "Each sheet is a year. Each colour is a sultan. Every short column is a land that broke away early.",
    start: "Go down to 1768 and start", free: "Look around freely",
    gez: "Explore", hikaye: "Story", kazi: "Dig", karar: "Decide",
    gezT: "Drag time and watch the empire", gezP: "Change the year on the ruler below, or press play. Click an event and the empire turns transparent: red paths lead from its causes, yellow paths to what it caused.",
    around: "Events of these years", reignOf: "On the throne", legend: "Patterns on the surface", lgD: "Direct rule", lgA: "Autonomous or tributary", lgO: "Ottoman on paper, run by others",
    why: "Why then?", cons: "What changed?", causes: "What led to it", effects: "What it led to", myth: "Common misreading", more: "Read in detail", less: "Hide the detail", back: "Close", terms: "Key terms",
    storyT: "Follow a period from start to finish", storyP: "Pick a topic. The camera flies from event to event and the story carries you to the next one.", week: "Week", step: "Step", prev: "Back", next: "Next", done: "Finish", nextTopic: "Next topic", listen: "Read aloud", mute: "Stop reading", openEv: "Look into this event", allTopics: "Topics",
    digT: "Start at the surface, dig for the cause", digP: "Start from an outcome. At each step find the event that directly led to it. Every right answer takes you down through the layers. At the end you hold the skeleton of an exam answer.", digFrom: "Where shall we start digging?", digQ: "Which of these led to it directly?", digNo: "Not this link.", digYes: "That is the link.", digOn: "Go deeper", digEnd: "Your chain is complete", digEndP: "Read it from the bottom up and it is a cause-and-effect story. You can write it in this order in the exam.", digFirst: "right first time", digAgain: "Dig again", digOther: "Dig from elsewhere", copy: "Copy the chain", copied: "Copied", dug: "years dug", stop: "Finish here",
    decT: "What would you have done?", decP: "We read history knowing the ending. The people who decided did not. Choose with what they had, then see what happened.", decPick: "What do you do?", decYou: "Your road", decReal: "The road actually taken", decOther: "The other road", decLesson: "What this moment teaches", decAll: "Decisions", decNext: "Next decision", decSame: "This is also what was done.",
    play: "Play", pause: "Pause", year: "Year", land: "about {n}% of the land held in 1768", landNote: "The pieces are built approximately from today’s provincial borders.", noEv: "No marked events in these years.", lost: "lost", now: "now", untilL: "until", panel: "Text", mustafa: "Mustafa III", republic: "Republic", noGL: "Your browser could not open this 3D view. The same content is on the classic site.", loading: "Laying out the map sheets…", srcNote: "Borders: Natural Earth (public domain), approximate."
  }
};
let lang = store.get("lang", "tr");
const t = (k) => T[lang][k] || k, L = (o) => o ? (o[lang] || o.en || o.tr || "") : "";
const paras = (s) => esc(s).split("\n").filter(Boolean).map((p) => `<p>${p}</p>`).join("");
const first = (s) => (s.match(/^.*?[.!?](?=\s|$)/) || [s])[0];

/* ---------- reigns ---------- */
const reigns = [{ name: "Mustafa III", from: 1768, c: "#a3714a" }].concat(C.reigns.filter((r) => r[2] - r[1] >= 1).map((r) => ({ name: r[0], from: Math.floor(r[1]), c: r[0] === "Mehmed V" ? "#4aa397" : r[3] })), [{ name: "*", from: 1922, c: "#efe9da" }]);
const rName = (r) => r.name === "*" ? t("republic") : lang === "tr" ? r.name.replace(/^(.*) (I|II|III|IV|V|VI)$/, "$2. $1") : r.name;
const reignAt = (y) => reigns.reduce((a, r) => (r.from <= y ? r : a), reigns[0]);

/* ---------- events in space-time ---------- */
const byId = {}, spots = {};
const EV = C.events.slice().sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
EV.forEach((e) => {
  byId[e.id] = e; e.y = Math.max(Y0, Math.min(Y1, e.year)); const pl = e.place || (places.ev[e.id] ? { lat: places.ev[e.id][0], lon: places.ev[e.id][1], name: { tr: places.ev[e.id][2], en: places.ev[e.id][3] } } : { lat: places.default[0], lon: places.default[1], name: { tr: places.default[2], en: places.default[3] } });
  e.pl = pl; const [x, z] = project(pl.lat, pl.lon), key = Math.round(x) + "," + Math.round(z), n = (spots[key] = (spots[key] || 0) + 1) - 1;
  // events of the same city climb around it like a staircase
  const r = n === 0 && key !== "0,-6" ? 0 : Math.min(1.7, 0.55 + n * 0.05), a = n * 2.39996;
  e.pos = new Vector3(x + Math.cos(a) * r, yOf(e.year) + LIFT + 0.12, z + Math.sin(a) * r);
  e.concept = e.id.startsWith("concept-");
});
const links = (e, k) => (e[k] || []).filter((i) => byId[i]).map((i) => byId[i]);
const LOST = geo.pieces.map((p, i) => ({ id: "piece" + i, lost: p, year: p.spans[p.spans.length - 1][1], pos: new Vector3(p.c[0] > 100 || p.c[0] < -100 ? p.c[0] / 1000 : p.c[0], yOf(p.spans[p.spans.length - 1][1]) + LIFT, -(Math.abs(p.c[1]) > 100 ? p.c[1] / 1000 : p.c[1])) })).filter((o) => o.year < Y1);
const short = (e) => e.lost ? e.lost[lang] + " " + t("lost") : shortEv(e);
const shortEv = (e) => { const s = (e.strip && L(e.strip)) || L(e.title); return s.length > 42 ? s.slice(0, 40).replace(/\s+\S*$/, "") + "…" : s; };
const threadColor = (e) => (C.threads[e.threads && e.threads[0]] || { c: "#888" }).c;

/* ---------- land area by year ---------- */
const area = []; for (let y = Y0; y <= Y1; y++) { let d = 0, n = 0; geo.pieces.forEach((p) => p.spans.forEach(([a, b, ph]) => { if (y >= a && (y < b || b >= Y1)) { let s = "D"; ph.forEach(([f, q]) => { if (y >= f) s = q; }); s === "D" ? d += p.area : n += p.area; } })); area.push([d, n]); }
const total0 = area[0][0] + area[0][1];

/* ---------- state ---------- */
const S = { mode: "intro", year: Y1, sel: null, tour: null, step: 0, dig: null, dec: null, more: store.get("depth2", "genel") === "genel" && false, play: false, speak: false };
let model = null;
const canvas = $("#world"), panel = $("#panel"), body = $("#panelBody"), flags = $("#flags"), tip = $("#tip");
const ISTANBUL = (() => { const [x, z] = project(places.default[0], places.default[1]); return new Vector3(x, 0, z); })();

function setYear(y, o = {}) {
  y = Math.max(Y0, Math.min(Y1, y)); S.year = y; if (model) model.setNow(yOf(y)); drawYear(); if (S.mode === "gez" && !S.sel && !o.quiet) renderAround(); refreshFlags();
}
let yearAnim = null;
function goYear(y, ms = 1300) {
  if (yearAnim && model) { model.stop(yearAnim); yearAnim = null; }
  if (reduced || !model) return setYear(y);
  const a = S.year; if (Math.abs(a - y) < 0.01) return setYear(y);
  yearAnim = model.anim(ms, (k) => setYear(a + (y - a) * k, { quiet: k < 1 }), (k) => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2); yearAnim.done = () => { yearAnim = null; };
}

/* ---------- camera views ---------- */
const D2 = Math.PI / 180;
const wide = () => ({ target: new Vector3(-1, 3.2, 3.2), dist: small() ? 84 : 76, az: -20 * D2, el: 27 * D2 });
const top = () => ({ target: new Vector3(0.6, Math.max(0, yOf(S.year) * 0.55), 2.6), dist: small() ? 80 : 74, az: -9 * D2, el: 50 * D2 });
function lookAtEvent(e, others) {
  const pts = [e.pos, ...(others || []).map((o) => o.pos)], min = e.pos.clone(), max = e.pos.clone(); pts.forEach((p) => { min.min(p); max.max(p); });
  const c = min.clone().add(max).multiplyScalar(0.5).lerp(e.pos, 0.35), size = max.clone().sub(min).length();
  return { target: c, dist: Math.max(small() ? 26 : 19, size * (small() ? 2.4 : 1.95) + 10), az: (e.pos.x > 3 ? -34 : e.pos.x < -5 ? 24 : -14) * D2, el: 17 * D2 };
}
const lookAtSurface = (e, y) => ({ target: new Vector3(e.pos.x * 0.86, yOf(y || e.year) * 0.92, e.pos.z * 0.86 + 0.6), dist: small() ? 34 : 27, az: (e.pos.x > 4 ? -26 : e.pos.x < -4 ? 18 : -10) * D2, el: 36 * D2 });

/* ---------- flags: labels standing on the model ---------- */
let flagItems = [];
const bestOf = (x, k) => links(x, k).sort((a, b) => b.importance - a.importance || Math.abs(a.year - x.year) - Math.abs(b.year - x.year)).slice(0, small() ? 3 : 6);
function refreshFlags() {
  let list = [];
  const x = S.mode === "gez" && S.sel ? byId[S.sel] : S.mode === "kazi" && S.dig ? byId[S.dig.cur] : null;
  if (S.mode === "intro") list = [];
  else if (S.mode === "kazi" && S.dig) list = S.dig.chain.map((i, n) => ({ e: byId[i], k: n === S.dig.chain.length - 1 ? "sel" : "in", pri: 100 + n }));
  else if (x) { const best = (k) => bestOf(x, k); list = [{ e: x, k: "sel", pri: 100 }].concat(best("caused_by").map((e) => ({ e, k: "in", pri: 50 })), best("led_to").map((e) => ({ e, k: "out", pri: 40 }))); }
  else if (S.mode === "hikaye" && S.tour) { const st = tourOf(S.tour); list = st.slice(0, S.step + 1).slice(-3).map((s, i, a) => ({ e: byId[s.event], k: i === a.length - 1 ? "sel" : "past", pri: i === a.length - 1 ? 100 : 20 })); }
  else if (S.mode === "karar" && S.dec) { const e = byId[S.dec.event]; if (e) list = [{ e, k: "sel", pri: 100 }]; }
  else if (S.mode === "gez") list = EV.filter((e) => e.y <= S.year + 0.4 && e.y > S.year - 5).map((e) => ({ e, k: "now", pri: e.importance * 10 - (S.year - e.year) - (e.concept ? 8 : 0) })).concat(LOST.filter((o) => o.year <= S.year + 0.4 && o.year > S.year - 5).sort((a, b) => b.lost.area - a.lost.area).slice(0, small() ? 1 : 3).map((o) => ({ e: o, k: "lost", pri: 26 })));
  const seen = new Set(); list = list.filter((f) => f.e && !seen.has(f.e.id) && seen.add(f.e.id)).sort((a, b) => b.pri - a.pri).slice(0, S.mode === "gez" && !x ? (small() ? 4 : 8) : 14);
  const keep = new Map(flagItems.map((f) => [f.e.id, f]));
  const next = list.map((f) => {
    const o = keep.get(f.e.id); keep.delete(f.e.id); const el = o ? o.el : document.createElement("button");
    if (!o) { el.type = "button"; if (!f.e.lost) el.dataset.ev = f.e.id; flags.appendChild(el); }
    el.className = "flag " + f.k; el.innerHTML = (f.e.concept ? "" : `<b>${f.e.year}</b> `) + esc(short(f.e)); el.style.setProperty("--c", f.k === "in" ? COL.cause : f.k === "out" ? COL.effect : "#fff");
    return { ...f, el, w: el.offsetWidth, h: el.offsetHeight };
  });
  keep.forEach((f) => f.el.remove()); flagItems = next;
  if (model) {
    const on = new Map(next.map((f) => [f.e.id, f.k])), xr = !!x;
    model.setBeads((e) => { const k = on.get(e.id); if (k) return { k: k === "sel" ? 1.25 : 1.05, c: k === "in" ? COL.cause : k === "out" ? COL.effect : "#fffaf0" }; return { k: S.mode === "intro" || e.y > S.year + 0.5 && !xr ? 0.0001 : xr ? 0.34 : 0.55, c: "#dfe9e2" }; });
    model.invalidate();
  }
}
const leads = $("#leads");
function placeFlags() {
  const used = [], sm = small(), pw = sm ? 0 : panel.classList.contains("open") ? panel.offsetWidth : 0, maxX = innerWidth - pw - 10, maxY = sm ? $("#stage").clientHeight - 6 : innerHeight - $("#ruler").offsetHeight - 8, minY = sm ? 56 : 70;
  let d = ""; const put = (f, x, y, s, side) => {
    f.el.style.visibility = "visible"; f.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; used.push({ x, y, w: f.w, h: f.h });
    const ex = side < 0 ? x + f.w : side > 0 ? x : Math.max(x + 8, Math.min(x + f.w - 8, s.x)), ey = side ? y + f.h / 2 : y > s.y ? y : y + f.h; d += `M${ex.toFixed(1)} ${ey.toFixed(1)}L${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
  };
  // causes stand in a column on the left, effects on the right, so the picture reads as a sentence
  const web = S.mode === "kazi" ? !!S.dig : !!S.sel;
  if (web) for (const side of [-1, 1]) {
    const col = flagItems.filter((f) => f.k === (side < 0 ? "in" : "out")).map((f) => ({ f, s: model.toScreen(f.e.pos) })).sort((a, b) => S.mode === "kazi" ? b.f.e.year - a.f.e.year || a.f.pri - b.f.pri : a.s.y - b.s.y); if (!col.length) continue;
    const gap = 7, tot = col.reduce((n, c) => n + c.f.h + gap, 0); let y = Math.max(minY, Math.min(maxY - tot, col.reduce((n, c) => n + c.s.y, 0) / col.length - tot / 2));
    col.forEach(({ f, s }) => { put(f, side < 0 ? 14 : maxX - f.w - 4, y, s, side); y += f.h + gap; });
  }
  for (const f of flagItems) {
    if (web && f.k !== "sel") continue;
    const s = model.toScreen(f.e.pos), lift = f.k === "sel" ? 30 : 24; let x = Math.max(8, Math.min(maxX - f.w, s.x - f.w / 2)), y = s.y - f.h - lift, ok = s.z < 1 && s.x > 0 && s.x < maxX && s.y > minY && s.y < maxY;
    if (ok) { let tries = 0, u; const hit = () => used.find((u) => x < u.x + u.w + 5 && x + f.w + 5 > u.x && y < u.y + u.h + 4 && y + f.h + 4 > u.y); while ((u = hit()) && tries++ < 9) y = u.y - f.h - 5; if (y < minY) { y = s.y + lift; tries = 0; while ((u = hit()) && tries++ < 9) y = u.y + u.h + 5; if (y + f.h > maxY) ok = false; } }
    if (ok) put(f, x, y, s, 0); else f.el.style.visibility = "hidden";
  }
  leads.setAttribute("d", d);
  let ry = 1e9;
  rodLabels.forEach((r) => { const s = model.toScreen(r.p), xr = S.mode === "kazi" || !!S.sel, on = S.mode !== "intro" && !!r.year === xr && s.z < 1 && s.x > 10 && s.x < maxX - 40 && s.y > 60 && s.y < maxY && (r.year || r.y <= yOf(S.year) - 0.2 && ry - s.y > 14); if (on && !r.year) ry = s.y; r.el.style.visibility = on ? "visible" : "hidden"; if (on) r.el.style.transform = `translate(${(s.x + 9).toFixed(1)}px,${(s.y - 8).toFixed(1)}px)`; });
}
const ROD = [-19.6, -13.2]; let rodLabels = [];
function buildRod() {
  rodLabels.forEach((r) => r.el.remove()); rodLabels = [];
  reigns.forEach((r, i) => { const b = i + 1 < reigns.length ? reigns[i + 1].from : Y1; if (b - r.from < 5) return; const el = document.createElement("span"); el.className = "rod"; el.innerHTML = `${esc(rName(r))} <i>${r.from === 1768 ? "" : r.from}</i>`; flags.appendChild(el); const y = (yOf(r.from) + yOf(b)) / 2; rodLabels.push({ el, y: yOf(r.from), p: new Vector3(ROD[0] + 0.3, y, -ROD[1]) }); });
  for (let y = 1800; y <= 1900; y += 50) { const el = document.createElement("span"); el.className = "rod"; el.textContent = y; flags.appendChild(el); rodLabels.push({ el, year: 1, y: yOf(y), p: new Vector3(ISTANBUL.x + 0.3, yOf(y) + LIFT, ISTANBUL.z) }); }
}

/* ---------- x-ray: the web of one event ---------- */
function weave(e, grow) { model.clearThreads(); links(e, "caused_by").forEach((c) => model.thread(c.pos, e.pos, COL.cause, grow)); links(e, "led_to").forEach((c) => model.thread(e.pos, c.pos, COL.effect, grow)); }
function select(id, o = {}) {
  const e = byId[id]; if (!e) return; leaveIntro(); stopPlay(); S.mode = "gez"; S.sel = id; setTabs(); openPanel();
  goYear(Math.max(S.year, Math.max(e.year, ...links(e, "led_to").map((x) => x.year)) + 1), 900); model.setXray(true); weave(e, true); model.flyTo(lookAtEvent(e, bestOf(e, "caused_by").concat(bestOf(e, "led_to"))), 1500);
  refreshFlags(); renderEvent(e); if (!o.silent) hash("e/" + id);
}
function deselect() { S.sel = null; model.clearThreads(); model.setXray(false); model.flyTo(top(), 1200); refreshFlags(); render(); hash(""); }
function hash(h) { history.replaceState(null, "", "#/" + h); }

/* ---------- panel ---------- */
function openPanel() { if (!panel.classList.contains("open")) { panel.classList.add("open"); document.body.classList.add("reading"); layout(); } }
const head = (h, p) => `<h2>${esc(h)}</h2><p class="lead">${esc(p)}</p>`;
function setHTML(h, keep) { body.innerHTML = h; if (!keep) { body.scrollTop = 0; body.classList.remove("in"); void body.offsetWidth; body.classList.add("in"); } }
function render() { ({ gez: renderGez, hikaye: renderStory, kazi: renderDig, karar: renderDec }[S.mode] || (() => {}))(); }
function renderGez() {
  if (S.sel) return renderEvent(byId[S.sel]);
  setHTML(head(t("gezT"), t("gezP")) + `<div id="around"></div><h3>${t("legend")}</h3><ul class="legend"><li><i class="sw d"></i>${t("lgD")}</li><li><i class="sw a"></i>${t("lgA")}</li><li><i class="sw o"></i>${t("lgO")}</li></ul><p class="fine">${t("landNote")} ${t("srcNote")}</p>`); renderAround();
}
function renderAround() {
  const box = $("#around"); if (!box) return; const y = Math.round(S.year); if (box.dataset.y === y + lang) return; box.dataset.y = y + lang;
  const l = EV.filter((e) => Math.abs(e.y - y) <= 4).sort((a, b) => Math.abs(a.year - y) - Math.abs(b.year - y) || b.importance - a.importance).slice(0, 7).sort((a, b) => a.year - b.year);
  box.innerHTML = `<h3>${t("around")}</h3>` + (l.length ? `<ul class="evs">${l.map((e) => `<li><button type="button" data-ev="${e.id}"><b>${e.year}</b><span>${esc(L(e.title))}</span></button></li>`).join("")}</ul>` : `<p class="fine">${t("noEv")}</p>`);
}
const linkList = (e, k, cls) => { const l = links(e, k); return l.length ? `<h3 class="${cls}">${t(k === "caused_by" ? "causes" : "effects")}</h3><ul class="links ${cls}">${l.map((x) => `<li><button type="button" data-ev="${x.id}"><b>${x.year}</b><span>${esc(L(x.title))}</span><em>${esc(L((e.link_notes || {})[x.id]))}</em></button></li>`).join("")}</ul>` : ""; };
const mythBox = (e) => e.myth ? `<div class="myth"><h3>${t("myth")}</h3><p class="claim">${esc(L(e.myth.claim))}</p><p>${esc(L(e.myth.answer))}</p></div>` : "";
function renderEvent(e) {
  setHTML(`<button class="txt" type="button" data-act="close"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>${t("back")}</button>
    <p class="when">${esc(L(e.date_label) || e.year)}, ${esc(L(e.pl.name))}</p><h2>${esc(L(e.title))}</h2><p class="lead">${esc(L(e.summary))}</p>
    <h3>${t("why")}</h3><div class="why">${paras(L(e.why))}</div>${mythBox(e)}<h3>${t("cons")}</h3>${paras(L(e.consequence))}
    ${e.detail ? `<button class="btn" type="button" data-act="more" aria-expanded="${S.more}">${t(S.more ? "less" : "more")}</button><div class="detail" ${S.more ? "" : "hidden"}>${paras(L(e.detail))}</div>` : ""}
    ${linkList(e, "caused_by", "in")}${linkList(e, "led_to", "out")}
    ${(e.terms || []).length ? `<h3>${t("terms")}</h3><dl>${e.terms.map((x) => `<dt>${esc(x.term)}</dt><dd>${esc(L(x))}</dd>`).join("")}</dl>` : ""}
    <p class="fine"><a href="../?c=hist101#/e/${e.id}">${t("classicEv")}</a></p>`);
}

/* ---------- story ---------- */
const tourOf = (w) => (V.tours[w] && V.tours[w].filter((s) => byId[s.event])) || EV.filter((e) => e.week == w && e.importance >= 3 && !e.concept).slice(0, 8).map((e) => ({ event: e.id, tr: first(e.summary.tr), en: first(e.summary.en) }));
const weeks = C.topics.map((x) => x.week).filter((w) => tourOf(w).length);
const dated = (e) => !e.concept && e.year >= Y0;
function stepYear(st, i) { const own = byId[st[i].event]; if (dated(own)) return own.y; for (let j = i - 1; j >= 0; j--) if (dated(byId[st[j].event])) return byId[st[j].event].y; for (let j = i + 1; j < st.length; j++) if (dated(byId[st[j].event])) return byId[st[j].event].y; return own.y; }
function renderStory() {
  if (!S.tour) {
    const seen = store.get("v2tours", {});
    return setHTML(head(t("storyT"), t("storyP")) + `<ol class="topics">${C.topics.filter((x) => weeks.includes(x.week)).map((x) => `<li><button type="button" data-tour="${x.week}" ${seen[x.week] ? 'class="seen"' : ""}><b>${x.from < Y0 ? Y0 : x.from}</b><span>${esc(L(x.title))}</span>${seen[x.week] ? '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>' : ""}</button></li>`).join("")}</ol>`);
  }
  const st = tourOf(S.tour), s = st[S.step], e = byId[s.event], tp = C.topics.find((x) => x.week === S.tour), lastS = S.step === st.length - 1, nw = weeks[weeks.indexOf(S.tour) + 1];
  setHTML(`<button class="txt" type="button" data-act="tours"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>${t("allTopics")}</button>
    <p class="when">${esc(L(tp.title))}</p><div class="dots" role="group" aria-label="${t("step")}">${st.map((_, i) => `<button type="button" data-step="${i}" aria-label="${t("step")} ${i + 1}" ${i === S.step ? 'aria-current="step"' : ""} class="${i <= S.step ? "on" : ""}"></button>`).join("")}</div>
    ${dated(e) ? `<h2 class="yr">${e.year}</h2>` : `<h2>${esc(L(e.title))}</h2>`}<p class="tale" aria-live="polite">${esc(L(s))}</p><button class="txt u" type="button" data-ev="${e.id}">${esc(dated(e) ? L(e.title) : t("openEv"))}</button>
    <div class="nav"><button class="btn" type="button" data-act="prev" ${S.step ? "" : "disabled"}>${t("prev")}</button><button class="btn pri" type="button" data-act="${lastS ? (nw ? "nextTopic" : "tours") : "next"}">${lastS ? (nw ? t("nextTopic") : t("done")) : t("next")}</button>${voiceFor() ? `<button class="btn ico" type="button" data-act="speak" aria-pressed="${S.speak}" title="${t(S.speak ? "mute" : "listen")}" aria-label="${t(S.speak ? "mute" : "listen")}"><svg viewBox="0 0 24 24">${S.speak ? '<path d="M8 6v12M16 6v12"/>' : '<path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>'}</svg></button>` : ""}</div>`);
}
function goStep(w, i) {
  leaveIntro(); stopPlay(); S.mode = "hikaye"; S.sel = null; const st = tourOf(w); S.tour = w; S.step = Math.max(0, Math.min(st.length - 1, i)); setTabs(); openPanel();
  const e = byId[st[S.step].event]; model.setXray(false); model.clearThreads(); if (S.step) { const p = byId[st[S.step - 1].event]; if (p !== e && p.pos.distanceTo(e.pos) > 0.4) model.thread(p.year <= e.year ? p.pos : e.pos, p.year <= e.year ? e.pos : p.pos, COL.effect, true); }
  const sy = stepYear(st, S.step); goYear(Math.min(Y1, sy + 0.3), 1500); model.flyTo(lookAtSurface(e, sy), 1800); refreshFlags(); renderStory(); hash(`h/${w}/${S.step + 1}`);
  if (S.step === st.length - 1) { const seen = store.get("v2tours", {}); seen[w] = 1; store.set("v2tours", seen); }
  if (S.speak) say(L(st[S.step]));
}
/* read aloud with the browser's own voice */
let voices = []; const synth = window.speechSynthesis;
const loadVoices = () => { voices = synth ? synth.getVoices() : []; }; if (synth) { loadVoices(); synth.addEventListener && synth.addEventListener("voiceschanged", () => { const had = !!voiceFor(); loadVoices(); if (!had && voiceFor() && S.mode === "hikaye" && S.tour) renderStory(); }); }
const voiceFor = () => { const l = voices.filter((v) => v.lang.toLowerCase().startsWith(lang)); return l.find((v) => /natural|online/i.test(v.name)) || l.find((v) => /google/i.test(v.name)) || l[0]; };
let sayId = 0;
function say(s) { if (!synth) return; synth.cancel(); const v = voiceFor(); if (!v) return; const u = new SpeechSynthesisUtterance(s), id = ++sayId; u.voice = v; u.lang = v.lang; u.rate = 0.98; u.onend = () => { if (id !== sayId || !S.speak || S.mode !== "hikaye" || !S.tour) return; const st = tourOf(S.tour); if (S.step < st.length - 1) setTimeout(() => { if (id === sayId && S.speak) goStep(S.tour, S.step + 1); }, 700); else { S.speak = false; renderStory(); } }; setTimeout(() => { if (id === sayId) synth.speak(u); }, 60); }
function hush() { S.speak = false; sayId++; if (synth) synth.cancel(); }

/* ---------- dig: walk back from an outcome to its causes ---------- */
const DIGS = ["1923-republic", "1918-mudros", "1908-young-turk-revolution", "1878-parliament-suspended", "1876-first-constitution", "1856-islahat-edict", "1839-gulhane", "1826-auspicious-incident"].filter((i) => byId[i]);
const FLOOR = 1775;
const NOGAME = new Set(["1894-armenian-massacres", "1915-armenian-deportations"]); // told in full, never a quiz option
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function digStart(id) { leaveIntro(); S.mode = "kazi"; S.sel = null; S.dig = { start: id, cur: id, chain: [id], first: 0, asked: 0, wrong: [], q: null, end: false }; stopPlay(); setTabs(); openPanel(); goYear(Y1, 700); model.setXray(true); model.clearThreads(); digAsk(); }
// how far back a chain can still go from here, so the player is not led into a dead end
function reach(e, used, seen = new Set()) { if (seen.has(e.id)) return e.y; seen.add(e.id); return links(e, "caused_by").reduce((m, c) => used.has(c.id) || NOGAME.has(c.id) || c.year > e.year ? m : Math.min(m, reach(c, used, seen)), e.y); }
function digAsk() {
  const g = S.dig, cur = byId[g.cur], used = new Set(g.chain), cs = links(cur, "caused_by").filter((e) => !NOGAME.has(e.id) && !used.has(e.id) && e.year <= cur.year && (e.year < cur.year || !e.concept));
  g.wrong = []; g.right = null;
  if (!cs.length || cur.year <= FLOOR) { g.end = true; g.q = null; }
  else {
    const far = cs.filter((e) => reach(e, used) <= 1800); const depth = (e) => links(e, "caused_by").filter((x) => !used.has(x.id)).length, ranked = shuffle(far.length ? far : cs).sort((a, b) => (b.importance + Math.min(2, depth(b)) + (b.year < cur.year ? 1 : 0)) - (a.importance + Math.min(2, depth(a)) + (a.year < cur.year ? 1 : 0))), ans = ranked[Math.floor(Math.random() * Math.min(2, ranked.length))];
    const near = new Set([...(cur.caused_by || []), ...(cur.led_to || []), cur.id]); links(cur, "caused_by").forEach((c) => (c.caused_by || []).forEach((i) => near.add(i)));
    const bad = EV.filter((e) => !NOGAME.has(e.id) && !near.has(e.id) && !used.has(e.id) && !(e.led_to || []).includes(cur.id) && e.year < cur.year && e.importance >= 2).sort((a, b) => Math.abs(a.year - ans.year) - Math.abs(b.year - ans.year)).slice(0, 9);
    g.q = { ans: ans.id, opts: shuffle([ans, ...shuffle(bad).slice(0, 3)]).map((e) => e.id) }; g.asked++;
  }
  model.flyTo(digView(cur, g), 1300); refreshFlags(); renderDig();
}
const digView = (e, g) => { const v = lookAtEvent(e, (g.end ? g.chain : g.chain.slice(-3)).map((i) => byId[i])); v.dist = Math.max(v.dist, small() ? 40 : 32); return v; };
function digAnswer(id) {
  const g = S.dig; if (!g.q || g.right) return; if (id !== g.q.ans) { if (!g.wrong.includes(id)) g.wrong.push(id); return renderDig(true); }
  if (!g.wrong.length) g.first++; const cur = byId[g.cur], c = byId[id]; g.right = id; g.from = g.cur; model.thread(c.pos, cur.pos, COL.cause, true); g.chain.push(id); g.cur = id;
  model.flyTo(digView(c, g), 1500); refreshFlags(); renderDig(true);
}
const chainText = () => { const c = S.dig.chain.slice().reverse().map((i) => byId[i]); return c.map((e, i) => `${e.year} ${L(e.title)}` + (i < c.length - 1 ? `\n   → ${L((c[i + 1].link_notes || {})[e.id]) || ""}` : "")).join("\n"); };
function renderDig(keep) {
  const g = S.dig; if (!g) return setHTML(head(t("digT"), t("digP")) + `<h3>${t("digFrom")}</h3><ul class="evs">${DIGS.map((i) => `<li><button type="button" data-dig="${i}"><b>${byId[i].year}</b><span>${esc(L(byId[i].title))}</span></button></li>`).join("")}</ul>`);
  const dug = byId[g.start].year - Math.max(Y0, byId[g.cur].year), meter = `<div class="meter"><div style="--p:${Math.min(1, dug / (byId[g.start].year - Y0))}"></div><span><b>${dug}</b> ${t("dug")}</span><span>${g.first}/${g.asked} ${t("digFirst")}</span></div>`;
  if (g.end) {
    store.set("v2dig", { ...store.get("v2dig", {}), [g.start]: Math.max(dug, (store.get("v2dig", {})[g.start]) || 0) });
    return setHTML(meter + `<h2>${t("digEnd")}</h2><p class="lead">${t("digEndP")}</p><ol class="chain">${g.chain.map((i, n) => { const e = byId[i], up = g.chain[n - 1]; return `<li><button type="button" data-ev="${i}"><b>${e.year}</b><span>${esc(L(e.title))}</span></button>${up ? `<em>${esc(L((byId[up].link_notes || {})[i]))}</em>` : ""}</li>`; }).join("")}</ol><div class="nav"><button class="btn pri" type="button" data-act="copy">${t("copy")}</button><button class="btn" type="button" data-act="digAgain">${t("digAgain")}</button><button class="btn" type="button" data-act="digOther">${t("digOther")}</button></div>`);
  }
  const cur = byId[g.right ? g.from : g.cur];
  setHTML(meter + `<p class="when">${esc(L(cur.date_label) || cur.year)}</p><h2>${esc(L(cur.title))}</h2><p class="lead">${esc(L(cur.summary))}</p><h3>${t("digQ")}</h3><ul class="opts">${g.q.opts.map((i) => { const e = byId[i], w = g.wrong.includes(i), r = g.right === i; return `<li><button type="button" data-opt="${i}" class="${w ? "no" : r ? "yes" : ""}" ${w || g.right ? "disabled" : ""}><b>${e.year}</b><span>${esc(L(e.title))}</span></button>${w ? `<p class="fb"><b>${t("digNo")}</b> ${esc(first(L(e.consequence)))}</p>` : r ? `<p class="fb ok"><b>${t("digYes")}</b> ${esc(L((cur.link_notes || {})[i]))}</p>` : ""}</li>`; }).join("")}</ul>
    <div class="nav">${g.right ? `<button class="btn pri" type="button" data-act="digOn">${t("digOn")}</button>` : ""}${g.chain.length > 2 ? `<button class="btn" type="button" data-act="digStop">${t("stop")}</button>` : ""}<button class="btn" type="button" data-act="digOther">${t("digOther")}</button></div>`, keep);
  if (keep && g.right) { const b = $("[data-act=digOn]", body); b && b.focus({ preventScroll: true }); b && b.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" }); }
}

/* ---------- decide ---------- */
const DEC = (V.decisions || []).slice().sort((a, b) => a.year - b.year);
function decStart(id) {
  const d = DEC.find((x) => x.id === id); if (!d) return; leaveIntro(); stopPlay(); S.mode = "karar"; S.sel = null; S.dec = d; S.pick = null; setTabs(); openPanel();
  d.order = d.order || shuffle([0, 1, 2]); model.setXray(false); model.clearThreads(); const e = byId[d.event]; goYear(d.year, 1300); if (e) model.flyTo({ ...lookAtSurface(e), dist: small() ? 30 : 22, el: 28 * D2 }, 1700); refreshFlags(); renderDec(); hash("k/" + id);
}
function renderDec(keep) {
  const d = S.dec, seen = store.get("v2dec", {});
  if (!d) return setHTML(head(t("decT"), t("decP")) + `<ul class="evs dec">${DEC.map((x) => `<li><button type="button" data-dec="${x.id}" class="${seen[x.id] ? "seen" : ""}"><b>${x.year}</b><span>${esc(L(x.title))}<small>${esc(L(x.who))}</small></span>${seen[x.id] ? '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>' : ""}</button></li>`).join("")}</ul>`);
  const p = S.pick, nx = DEC[DEC.indexOf(d) + 1];
  setHTML(`<button class="txt" type="button" data-act="decs"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>${t("decAll")}</button><p class="when">${d.year}, ${esc(L(d.who))}</p><h2>${esc(L(d.title))}</h2><div class="scene">${paras(L(d.scene))}</div>
    <h3>${t("decPick")}</h3><ul class="opts">${d.order.map((i) => { const o = d.options[i], mine = p === i; return `<li><button type="button" data-pick="${i}" ${p != null ? "disabled" : ""} class="${p != null ? (o.history ? "yes" : mine ? "mine" : "") : ""}"><span>${esc(L(o.label))}</span></button>${p != null ? `<p class="fb ${o.history ? "ok" : ""}"><b>${o.history ? (mine ? t("decSame") : t("decReal") + ".") : mine ? t("decYou") + "." : t("decOther") + "."}</b> ${esc(L(o.result))}</p>` : ""}</li>`; }).join("")}</ul>
    ${p != null ? `<div class="lesson"><h3>${t("decLesson")}</h3><p>${esc(L(d.lesson))}</p></div><div class="nav">${byId[d.event] ? `<button class="btn" type="button" data-ev="${d.event}">${t("openEv")}</button>` : ""}${nx ? `<button class="btn pri" type="button" data-dec="${nx.id}">${t("decNext")}</button>` : `<button class="btn pri" type="button" data-act="decs">${t("decAll")}</button>`}</div>` : ""}`, keep);
}

/* ---------- time ruler ---------- */
const ruler = $("#profile"), range = $("#year");
let RW = 0;
function drawRuler() {
  const w = RW = ruler.clientWidth, h = 78, top = 6, base = 52, n = Y1 - Y0, bw = w / (n + 1), sc = (base - top) / total0; let s = "";
  area.forEach(([d, a], i) => { const c = reignAt(Y0 + i).c, hd = d * sc, ha = a * sc, x = i * bw; s += `<g data-i="${i}"><rect x="${x.toFixed(2)}" y="${(base - hd).toFixed(1)}" width="${Math.max(0.6, bw - 0.7).toFixed(2)}" height="${hd.toFixed(1)}" fill="${c}"/><rect x="${x.toFixed(2)}" y="${(base - hd - ha).toFixed(1)}" width="${Math.max(0.6, bw - 0.7).toFixed(2)}" height="${ha.toFixed(1)}" fill="${c}" opacity=".5"/></g>`; });
  EV.forEach((e) => { if (e.importance >= 3 && !e.concept && e.year >= Y0) s += `<circle cx="${((Math.min(e.year, Y1) - Y0 + 0.5) * bw).toFixed(1)}" cy="${base + 5}" r="1.5" fill="#fff6dd" opacity=".75"/>`; });
  const every = w < 560 ? 40 : 20; for (let y = 1780; y <= 1920; y += every) s += `<text x="${((y - Y0 + 0.5) * bw).toFixed(1)}" y="${h - 6}" text-anchor="middle">${y}</text>`;
  ruler.innerHTML = `<svg width="${w}" height="${h}" aria-hidden="true">${s}<line id="hand" y1="0" y2="${base + 9}" x1="0" x2="0"/></svg>`; ruler._g = $$("g", ruler); ruler._i = -1; drawYear();
}
function drawYear() {
  const y = Math.round(S.year), i = y - Y0; $("#yearNo").textContent = y; const r = reignAt(y); $("#yearWho").textContent = rName(r); const [d, a] = area[i]; $("#yearLand").textContent = t("land").replace("{n}", Math.round((d + a) / total0 * 100));
  if (document.activeElement !== range || +range.value !== y) range.value = y; range.setAttribute("aria-valuetext", `${y}, ${rName(r)}`);
  const hand = $("#hand"); if (hand) hand.setAttribute("transform", `translate(${((S.year - Y0 + 0.5) * RW / (Y1 - Y0 + 1)).toFixed(1)} 0)`);
  if (ruler._g && ruler._i !== i) { ruler._i = i; ruler._g.forEach((g, k) => g.setAttribute("class", k <= i ? "" : "fut")); }
}
let playRaf = 0;
function startPlay() { if (S.year >= Y1 - 0.5) setYear(Y0); if (S.mode !== "gez" || S.sel) { S.mode = "gez"; S.sel = null; model.clearThreads(); model.setXray(false); setTabs(); render(); } S.play = true; playBtn(); model.flyTo(top(), 1200); let last = performance.now(); const tick = (n) => { if (!S.play) return; const dt = Math.min(0.1, (n - last) / 1000); last = n; const y = S.year + dt * 5.5; setYear(y); if (y >= Y1) return stopPlay(); playRaf = requestAnimationFrame(tick); }; playRaf = requestAnimationFrame(tick); }
function stopPlay() { if (!S.play) return; S.play = false; cancelAnimationFrame(playRaf); playBtn(); renderAround(); }
function playBtn() { const b = $("#play"); b.setAttribute("aria-label", t(S.play ? "pause" : "play")); b.title = t(S.play ? "pause" : "play"); b.innerHTML = `<svg viewBox="0 0 24 24"><path d="${S.play ? "M8 5v14M16 5v14" : "M8 5l11 7-11 7z"}"/></svg>`; b.classList.toggle("on", S.play); }

/* ---------- shell ---------- */
function setTabs() { $$("#tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.mode === S.mode)); }
function setMode(m) {
  stopPlay(); hush(); leaveIntro(); S.mode = m; S.sel = null; S.tour = null; S.dig = null; S.dec = null; setTabs(); openPanel(); model.clearThreads(); model.setXray(m === "kazi"); if (m === "kazi") { goYear(Y1, 900); model.flyTo(wide(), 1400); } else { if (m !== "gez" && S.year > 1900) goYear(Y1, 600); model.flyTo(top(), 1400); } refreshFlags(); render(); hash("");
}
function leaveIntro() { if (document.body.classList.contains("intro")) { document.body.classList.remove("intro"); model.setSpin(0); model.setRod(true); layout(); } }
function begin() { leaveIntro(); hush(); goYear(Y0, 3200); model.flyTo(top(), 3000); S.mode = "hikaye"; S.tour = null; setTabs(); setTimeout(() => goStep(weeks[0], 0), reduced ? 0 : 3100); }
function words() {
  document.documentElement.lang = lang; document.title = `${t("title")} · HIST 101`; $$("[data-t]").forEach((n) => { n.textContent = t(n.dataset.t); }); $$("[data-l]").forEach((n) => n.setAttribute("aria-pressed", n.dataset.l === lang)); $("#panel").setAttribute("aria-label", t("panel")); range.setAttribute("aria-label", t("year")); buildRod(); playBtn(); drawYear(); if (model) model.setLang(lang); refreshFlags(); if (S.mode !== "intro") render();
}
function layout() {
  const sm = small(), open = panel.classList.contains("open"), st = $("#stage"); const h = sm ? st.clientHeight : innerHeight;
  if (model) model.resize(innerWidth, h, document.body.classList.contains("intro") ? { r: sm ? 0 : -innerWidth * 0.5, b: sm ? h * 0.36 : 0 } : { r: sm || !open ? 0 : panel.offsetWidth, b: sm ? 0 : 104 }); drawRuler(); flagItems.forEach((f) => { f.w = f.el.offsetWidth; f.h = f.el.offsetHeight; });
}
function noGL() { words(); document.body.classList.add("nogl"); $("#intro").innerHTML = `<h1>${t("title")}</h1><p>${t("noGL")}</p><a class="btn pri" href="../">${t("classic")}</a>`; }

function boot() {
  try {
    model = createModel(canvas, geo, reigns, { events: EV, axis: ISTANBUL, rodAt: ROD, small: small(), reduced, onFrame: placeFlags, onGrab: () => { if (S.mode === "intro") model.setSpin(0); } });
  } catch (err) { console.error(err); return noGL(); }
  model.setNow(yOf(Y1)); model.setRod(false); layout(); model.flyTo(small() ? { target: new Vector3(-0.5, 2, 1), dist: 92, el: 34 * D2, az: 150 * D2 } : { target: new Vector3(-0.5, 3, 1), dist: 74, el: 29 * D2, az: 152 * D2 }, 0); words(); refreshFlags();
  // on wide screens the opening text sits on the left, so the model stands to the right
  model.setSpin(0.05); document.body.classList.add("ready");

  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("button,[data-ev]"); if (!b) return; const d = b.dataset;
    if (d.mode) return setMode(d.mode); if (d.l) { lang = d.l; store.set("lang", lang); hush(); return words(); }
    if (d.ev) { hush(); return select(d.ev); } if (d.tour) return goStep(+d.tour, 0); if (d.step) return goStep(S.tour, +d.step); if (d.dig) return digStart(d.dig); if (d.opt) return digAnswer(d.opt); if (d.dec) return decStart(d.dec);
    if (d.pick) { S.pick = +d.pick; const s = store.get("v2dec", {}); s[S.dec.id] = 1; store.set("v2dec", s); return renderDec(true); }
    const A = {
      close: deselect, more: () => { S.more = !S.more; const x = $(".detail", body); x.hidden = !S.more; b.setAttribute("aria-expanded", S.more); b.textContent = t(S.more ? "less" : "more"); }, tours: () => { hush(); S.tour = null; model.clearThreads(); model.flyTo(top(), 1200); refreshFlags(); renderStory(); hash(""); },
      prev: () => goStep(S.tour, S.step - 1), next: () => goStep(S.tour, S.step + 1), nextTopic: () => goStep(weeks[weeks.indexOf(S.tour) + 1], 0), speak: () => { if (S.speak) hush(); else { S.speak = true; say(L(tourOf(S.tour)[S.step])); } renderStory(); },
      digOn: digAsk, digStop: () => { S.dig.end = true; model.flyTo(digView(byId[S.dig.cur], S.dig), 1300); renderDig(); }, digAgain: () => digStart(S.dig.start), digOther: () => { S.dig = null; model.clearThreads(); model.flyTo(wide(), 1200); refreshFlags(); renderDig(); }, copy: () => { const done = () => { b.textContent = t("copied"); }; navigator.clipboard ? navigator.clipboard.writeText(chainText()).then(done, () => {}) : 0; },
      decs: () => { S.dec = null; refreshFlags(); renderDec(); hash(""); }, start: begin, free: () => setMode("gez")
    };
    if (A[d.act]) A[d.act]();
  });
  $("#play").addEventListener("click", () => { S.play ? stopPlay() : startPlay(); });
  range.addEventListener("input", () => { stopPlay(); if (S.mode !== "gez") { hush(); S.mode = "gez"; S.tour = S.dig = S.dec = null; model.clearThreads(); model.setXray(false); setTabs(); setYear(+range.value); render(); } else if (S.sel) { S.sel = null; model.clearThreads(); model.setXray(false); setYear(+range.value); render(); } else setYear(+range.value); });
  document.addEventListener("keydown", (ev) => { if (ev.target.matches("input[type=range]") || ev.metaKey || ev.ctrlKey || ev.altKey) return; if (ev.key === "Escape" && S.sel) deselect(); else if (S.mode === "hikaye" && S.tour && (ev.key === "ArrowRight" || ev.key === "ArrowLeft")) { const n = S.step + (ev.key === "ArrowRight" ? 1 : -1); if (n >= 0 && n < tourOf(S.tour).length) goStep(S.tour, n); } });
  // hover and tap on land
  let down = null; const showTip = (h, x, y) => { if (!h) { tip.hidden = true; model.setHot(-1); return; } model.setHot(h.i); const p = h.piece; tip.innerHTML = `<b>${esc(p[lang])}</b><span>${p.spans.map((s) => `${s[0]}–${s[1] >= Y1 ? "" : s[1]}`).join(", ")}</span><p>${esc(L(p.note) || (lang === "tr" ? "Baştan sona elde kalan toprak." : "Held from beginning to end."))}</p>`; tip.hidden = false; const w = tip.offsetWidth, hh = tip.offsetHeight; tip.style.transform = `translate(${Math.max(8, Math.min(innerWidth - w - 8, x + 16))}px,${Math.max(8, y - hh - 14 < 60 ? y + 18 : y - hh - 14)}px)`; };
  canvas.addEventListener("pointermove", (ev) => { if (ev.pointerType !== "mouse" || ev.buttons || S.mode === "intro") return; if (S.sel || S.mode === "kazi") return showTip(null); showTip(model.pick(ev.offsetX, ev.offsetY), ev.clientX, ev.clientY); });
  canvas.addEventListener("pointerleave", () => showTip(null)); canvas.addEventListener("pointerdown", (ev) => { down = [ev.clientX, ev.clientY]; showTip(null); });
  canvas.addEventListener("pointerup", (ev) => { if (!down || Math.hypot(ev.clientX - down[0], ev.clientY - down[1]) > 6 || S.mode === "intro") return; if (S.sel) return deselect(); if (ev.pointerType !== "mouse" && S.mode !== "kazi") showTip(model.pick(ev.offsetX, ev.offsetY), ev.clientX, ev.clientY); });
  addEventListener("resize", () => layout()); document.fonts && document.fonts.ready.then(() => { model.setLang(lang); layout(); });
  const route = () => { const m = location.hash.match(/^#\/([ehk])\/([^/]+)(?:\/(\d+))?/); if (!m) return; leaveIntro(); if (m[1] === "e" && byId[m[2]]) select(m[2], { silent: true }); else if (m[1] === "h" && weeks.includes(+m[2])) goStep(+m[2], (+m[3] || 1) - 1); else if (m[1] === "k") decStart(m[2]); };
  addEventListener("hashchange", route); route();
  window.__v2 = { S, model, setYear, select, goStep, digStart, decStart, setMode, EV, byId };
}
boot();
