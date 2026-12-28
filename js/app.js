/* HIST 101 chronology site. Plain JS, no build step; works from file:// and GitHub Pages. */
(function () {
  "use strict";
  // course: ?c= in the URL, else the last one opened, else HIST 101
  var CID = (function () {
    var q = (location.search.match(/[?&]c=([\w-]+)/) || [])[1];
    var last = null; try { last = JSON.parse(localStorage.getItem("hist.course")); } catch (e) {}
    var id = q || last || "hist101";
    return window.COURSES[id] ? id : Object.keys(window.COURSES)[0];
  })();
  try { localStorage.setItem("hist.course", JSON.stringify(CID)); } catch (e) {}
  var C = window.COURSES[CID];
  var SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- UI strings ---------- */
  var UI = {
    tr: {
      courseTitle: "Modern Türkiye Tarihi I", searchPh: "Olay, kişi, kavram ara…", topics: "Konular (haftalar)", views: "Görünümler",
      chronology: "Kronoloji ve giriş", sultans: "Padişahlar", threads: "Temalar (izler)", allEvents: "Tüm olaylar", glossary: "Kavram sözlüğü", glossaryLede: "Derslerde geçen bütün terimler ve süreçler tek yerde. Bir terime tıkla, geçtiği olaylara git.", glossaryConcepts: "Süreçler ve kavramlar", glossaryTerms: "Terimler A–Z", glossaryFilter: "Terim süz…", seenIn: "Geçtiği yer",
      railFoot: "Syllabus'a göre hazırlanmış çalışma sitesi. Ders kaydı yoktur; açıklamalar genel anlatımdır.",
      depthCourse: "Ders kapsamı", arcIn: "nedenleri", arcOut: "yol açtıkları", depthCourseShort: "Ders", depthGeneral: "Genel", zoomIn: "Yakınlaştır", zoomOut: "Uzaklaştır", fitAll: "Tümü",
      hideStrip: "Şeridi gizle", showStrip: "Şeridi göster", stripAria: "Kronoloji şeridi; kaydırmak için sürükleyin",
      stripHint: "Sürükleyerek kaydır · Ctrl + tekerlek ile yakınlaştır · olaya tıkla, okları takip et",
      week: "Hafta", why: "Neden o zaman?", consequence: "Sonucu", exam: "Sınavda nasıl çıkar?", terms: "Kavramlar",
      myth: "Yaygın yanılgı", see3d: "3B'de gör", story3d: "Bu konuyu 3B hikâye olarak izle", v2: "v2: 3B harita", v2short: "v2", v2note: "1. dönem için üç boyutlu harita: toprak, zaman ve sebepler tek modelde", v2home: "Yeni: imparatorluğu 3B gez", people: "Kişiler", causes: "Neden oldu? (öncesi)", results: "Neye yol açtı? (sonrası)", sources: "Kaynak",
      prev: "Önceki olay", next: "Sonraki olay", markRead: "Okudum olarak işaretle", isRead: "Okundu",
      readingList: "Okumalar", eventsIn: "Bu konudaki olaylar", conceptsIn: "Bu konudaki kavramlar ve süreçler",
      noResults: "Sonuç yok.", results_n: "sonuç", homeTitle: "1768'den 1923'e: imparatorluk nasıl ayakta kalmaya çalıştı?",
      homeLede: "Yukarıdaki şerit dersin bütün kronolojisi. Her olay bir öncekinin cevabı, bir sonrakinin sebebi. Bu sitenin amacı ezber değil, bu bağları kurmak: neden o zaman oldu, neye bağlıydı, neye yol açtı?",
      howTitle: "Nasıl kullanılır", how1: "Soldan bir konu seç: şerit o döneme yakınlaşır, aşağıda konunun özeti ve olayları çıkar.",
      how2: "Şeritte bir olaya tıkla: kırmızı oklar onu doğuranları, turuncu oklar onun yol açtıklarını gösterir.",
      how3: "Her olayda önce \"Neden o zaman?\" kutusunu oku. Sınavda beklenen çıkarım oradadır.",
      how4: "\"Ders kapsamı\" sınav için gerekenleri, \"Genel\" bağlam olaylarını ve ayrıntıları da gösterir.",
      how5: "Okuduğun olayları işaretle; soldaki sayılar ilerlemeni gösterir (bu tarayıcıda saklanır).",
      topicsTitle: "Konular", sultansTitle: "Padişahlar ve dönemleri", sultansLede: "Her şerit bir saltanat. Çizgiler o dönemdeki olaylar; üzerine gel ya da tıkla.",
      threadsTitle: "Temalar: olayları birbirine bağlayan izler", threadsLede: "Her tema bir hat; duraklar o temaya ait olaylar. Bir olay birden fazla hatta olabilir: oralar bağlantı noktalarıdır.",
      allTitle: "Tüm olaylar", allLede: "Kronolojik liste. Soldaki arama kutusu bu listeyi süzer.",
      generalNote: "Genel görünüm: ders kapsamı dışındaki bağlam olayları ve ayrıntılar da gösteriliyor.",
      courseNote: "Ders kapsamı: sınav için temel olaylar gösteriliyor. Daha fazlası için \"Genel\".",
      notFound: "Bu sayfa bulunamadı.", term1: "1. Dönem", term2: "2. Dönem", overviewNav: "1768: Osmanlı nasıldı?", overviewCta: "Önce bunu oku: 1768'de Osmanlı nasıldı?", periodContext: "Dönemin manzarası", periodStory: "Dönemin hikâyesi", detailTitle: "Ayrıntılı anlatım", genelOnly: "Bu anlatım Genel modunda. Kısa sürümü görmek için üstten Ders kapsamı'nı seç.", reignOf: "Saltanat", concept: "Süreç / kavram", searchFor: "Arama:"
    },
    en: {
      courseTitle: "History of Modern Turkey I", searchPh: "Search events, people, ideas…", topics: "Topics (weeks)", views: "Views",
      chronology: "Chronology and intro", sultans: "Sultans", threads: "Threads", allEvents: "All events", glossary: "Glossary", glossaryLede: "Every term and process from the course in one place. Click an entry to open the events where it appears.", glossaryConcepts: "Processes and ideas", glossaryTerms: "Terms A–Z", glossaryFilter: "Filter terms…", seenIn: "Appears in",
      railFoot: "A study site built on the syllabus. There are no lecture recordings; the explanations are general.",
      depthCourse: "Course scope", arcIn: "its causes", arcOut: "what it led to", depthCourseShort: "Course", depthGeneral: "General", zoomIn: "Zoom in", zoomOut: "Zoom out", fitAll: "All",
      hideStrip: "Hide timeline", showStrip: "Show timeline", stripAria: "Timeline; drag to scroll",
      stripHint: "Drag to scroll · Ctrl + wheel to zoom · click an event and follow the arrows",
      week: "Week", why: "Why then?", consequence: "What it changed", exam: "How it can appear in the exam", terms: "Key terms",
      myth: "Common misreading", see3d: "See it in 3D", story3d: "Follow this topic as a 3D story", v2: "v2: 3D map", v2short: "v2", v2note: "A 3D map for term 1: land, time and causes in one model", v2home: "New: explore the empire in 3D", people: "People", causes: "What led to it", results: "What it led to", sources: "Source",
      prev: "Previous event", next: "Next event", markRead: "Mark as read", isRead: "Read",
      readingList: "Readings", eventsIn: "Events in this topic", conceptsIn: "Ideas and processes in this topic",
      noResults: "No results.", results_n: "results", homeTitle: "1768 to 1923: how the empire tried to survive",
      homeLede: "The strip above is the whole chronology of the course. Each event answers the one before and causes the one after. The aim here is not memorising but making these links: why did it happen then, what did it depend on, what did it lead to?",
      howTitle: "How to use it", how1: "Pick a topic on the left: the strip zooms to that period and the topic's summary and events appear below.",
      how2: "Click an event on the strip: red arrows show what led to it, orange arrows what it led to.",
      how3: "On every event, read the \"Why then?\" box first. That is the inference the exam expects.",
      how4: "\"Course scope\" shows what you need for the exam; \"General\" adds context events and details.",
      how5: "Mark the events you have read; the numbers on the left show your progress (saved in this browser).",
      topicsTitle: "Topics", sultansTitle: "Sultans and their reigns", sultansLede: "Each bar is a reign. The pins are events in that reign; hover or click them.",
      threadsTitle: "Threads: the lines that connect events", threadsLede: "Each theme is a line and its stops are the events on it. An event can sit on several lines: those are the connection points.",
      allTitle: "All events", allLede: "Chronological list. The search box on the left filters it.",
      generalNote: "General view: context events and details beyond the course scope are shown.",
      courseNote: "Course scope: the core events for the exam. Switch to \"General\" for more.",
      notFound: "Page not found.", term1: "Term 1", term2: "Term 2", overviewNav: "1768: the empire at the start", overviewCta: "Start here: what was the Ottoman Empire like in 1768?", periodContext: "The world at that moment", periodStory: "The story of the period", detailTitle: "The full story", genelOnly: "This narrative belongs to the General depth. Choose Course scope at the top for the short version.", reignOf: "Reign", concept: "Process / idea", searchFor: "Search:"
    }
  };

  /* ---------- state ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("hist101." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("hist101." + k, JSON.stringify(v)); } catch (e) {} }
  };
  var S = {
    lang: store.get("lang", "tr"),
    depth: store.get("depth2", "genel"),
    read: store.get("read", {}),
    closed: store.get("closed", false),
    thread: null,
    sel: null,
    week: null,
    ppy: 8,
    q: ""
  };

  var byId = {};
  C.events.forEach(function (e) { byId[e.id] = e; e.concept = e.id.indexOf("concept-") === 0 || e.year < C.span[0]; });
  var chrono = C.events.slice().sort(function (a, b) { return a.year - b.year || (a.concept - b.concept) || a.id.localeCompare(b.id); });

  function t(k) { var o = C.ui && C.ui[S.lang]; return (o && o[k]) || UI[S.lang][k] || k; }
  function L(o) { return o ? (o[S.lang] || o.en || o.tr || "") : ""; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function inScope(e) { return S.depth === "genel" || e.importance >= 3; }
  function visible() { return chrono.filter(inScope); }
  function topicOf(w) { return C.topics.filter(function (x) { return x.week === w; })[0]; }
  function reignAt(y) { for (var i = C.reigns.length - 1; i >= 0; i--) { if (y >= C.reigns[i][1]) return C.reigns[i]; } return null; }
  function yearLabel(e) { return e.end && e.end !== e.year ? e.year + "–" + e.end : String(e.year); }
  function shortTitle(e) { var s = L(e.title); return s.replace(/\s*\(.*?\)\s*/g, " ").trim(); }
  function stripTitle(e) { var s = shortTitle(e).split(/[:;]/)[0].trim(); return s.length > 30 ? s.slice(0, 28).replace(/[\s,.'-]+\S*$/, "") + "…" : s; }
  function $(id) { return document.getElementById(id); }
  function el(tag, attrs) { var n = document.createElementNS(SVGNS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }

  /* ---------- timeline geometry ---------- */
  var GEO = { eraBase: 120, eraGap: 22, axis: 262, H: 482, pad: 40 };
  var scroller = $("stripScroll"), svg = $("tl");
  var measure = document.createElement("canvas").getContext("2d");
  function textW(s, font) { measure.font = font; return measure.measureText(s).width; }
  function X(y) { return GEO.pad + (y - C.span[0]) * S.ppy; }
  function totalW() { return GEO.pad * 2 + (C.span[1] - C.span[0]) * S.ppy; }
  function fitPPY(a, b) { var w = scroller.clientWidth || 1000; return Math.max(4, Math.min(120, (w - GEO.pad * 2) / (b - a))); }

  function renderTimeline() {
    var W = totalW(), H = GEO.H, ax = GEO.axis;
    svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var defs = el("defs", {});
    [["ahIn", "#8b1a1a"], ["ahOut", "#b8652b"]].forEach(function (m) {
      var mk = el("marker", { id: m[0], viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
      mk.appendChild(el("path", { d: "M0 0L10 5L0 10z", fill: m[1] })); defs.appendChild(mk);
    });
    svg.appendChild(defs);

    // topic band
    if (S.week) {
      var tp = topicOf(S.week);
      if (tp) svg.appendChild(el("rect", { "class": "wk-band", x: X(tp.from), y: 0, width: Math.max(4, X(tp.to) - X(tp.from)), height: H }));
    }

    // decade labels
    var step = S.ppy >= 30 ? 5 : S.ppy >= 10 ? 10 : 25;
    for (var y = Math.ceil(C.span[0] / step) * step; y <= C.span[1]; y += step) {
      var dl = el("text", { "class": "dec", x: X(y), y: ax + 46, "text-anchor": "middle" }); dl.textContent = y; svg.appendChild(dl);
      svg.appendChild(el("line", { x1: X(y), x2: X(y), y1: ax + 26, y2: ax + 34, stroke: "#9a958c", "stroke-width": 1 }));
    }

    // eras (brackets above): rows assigned by measured extent so nothing collides
    var ff = getComputedStyle(document.body).fontFamily, efont = "700 12px " + ff;
    function fitLabel(full, short, room) {
      if (textW(full, efont) <= room) return full;
      if (short && textW(short, efont) <= room) return short;
      return null;
    }
    function rowFree(list, a, b) { for (var i = 0; i < list.length; i++) if (a < list[i][1] + 8 && b > list[i][0] - 8) return false; return true; }
    var eraRows = [[], [], [], [], [], []];
    C.eras.slice().sort(function (p, q) { return p.lvl - q.lvl || (p.to - p.from) - (q.to - q.from); }).forEach(function (er) {
      var xa = X(er.from), xb = X(er.to), lab = L(er), sh = S.lang === "tr" ? er.s_tr : er.s_en;
      var txt = fitLabel(lab, sh, Math.max(xb - xa - 6, 0) + 0);
      if (!txt) return;
      var cx = (xa + xb) / 2, tw = textW(txt, efont), a = Math.min(xa, cx - tw / 2), b = Math.max(xb, cx + tw / 2);
      for (var r = Math.max(1, Math.round(er.lvl)); r <= 5; r++) {
        if (rowFree(eraRows[r], a, b)) {
          eraRows[r].push([a, b]);
          var yy = GEO.eraBase - (r - 1) * GEO.eraGap, g = el("g", { "class": "era" });
          g.appendChild(el("path", { d: "M" + xa + " " + (yy + 9) + "V" + yy + "H" + xb + "V" + (yy + 9), stroke: er.c }));
          var tx = el("text", { x: cx, y: yy - 5, "text-anchor": "middle", fill: er.c }); tx.textContent = txt; g.appendChild(tx);
          var tt = el("title", {}); tt.textContent = lab + " (" + er.from + "–" + er.to + ")"; g.appendChild(tt);
          svg.appendChild(g); break;
        }
      }
    });

    // axis, collapse mark, reign bands
    svg.appendChild(el("line", { "class": "ax", x1: 14, x2: X(C.endMark || C.span[1]), y1: ax, y2: ax }));
    if (C.endMark) svg.appendChild(el("circle", { cx: X(C.endMark), cy: ax, r: 8, fill: "#151515" }));
    C.reigns.forEach(function (r) {
      var g = el("g", { "class": "reign" }), xa = X(r[1]), xb = X(r[2]);
      g.appendChild(el("rect", { x: xa, y: ax + 4, width: Math.max(1, xb - xa - 1), height: 20, fill: r[3] }));
      if (textW(r[0], "700 11.5px " + ff) + 10 < xb - xa) { var tx = el("text", { x: xa + 5, y: ax + 18 }); tx.textContent = r[0]; g.appendChild(tx); }
      var tt = el("title", {}); tt.textContent = r[0] + " " + Math.floor(r[1]) + "–" + Math.floor(r[2]); g.appendChild(tt);
      svg.appendChild(g);
    });
    // brackets under everything: two rows, hidden when no label fits
    var lowRows = [[], []];
    C.lows.forEach(function (lo) {
      var xa = X(lo.from), xb = X(lo.to), lab = L(lo), sh = S.lang === "tr" ? lo.s_tr : lo.s_en;
      var txt = fitLabel(lab, sh, xb - xa); if (!txt) return;
      var cx = (xa + xb) / 2, tw = textW(txt, efont), a = Math.min(xa, cx - tw / 2), b = Math.max(xb, cx + tw / 2);
      for (var r = 0; r < 2; r++) {
        if (rowFree(lowRows[r], a, b)) {
          lowRows[r].push([a, b]);
          var yy = H - 50 + r * 26, g = el("g", { "class": "era" });
          g.appendChild(el("path", { d: "M" + xa + " " + (yy - 8) + "V" + yy + "H" + xb + "V" + (yy - 8), stroke: lo.c }));
          var tx = el("text", { x: cx, y: yy + 14, "text-anchor": "middle", fill: lo.c }); tx.textContent = txt; g.appendChild(tx);
          var tt = el("title", {}); tt.textContent = lab + " (" + lo.from + "–" + lo.to + ")"; g.appendChild(tt);
          svg.appendChild(g); break;
        }
      }
    });

    // events: lane packing, above and below
    var evs = visible().filter(function (e) { return !e.concept; });
    var LANE = 36, placed = {};
    var rel = {};
    if (S.sel && byId[S.sel]) { var se = byId[S.sel]; rel[se.id] = 1; (se.caused_by || []).forEach(function (i) { rel[i] = 1; }); (se.led_to || []).forEach(function (i) { rel[i] = 1; }); }
    // stable layout: labels never move when something is selected or filtered
    var order = evs.slice().sort(function (a, b) { return (b.importance >= 3) - (a.importance >= 3) || a.year - b.year || (a.id < b.id ? -1 : 1); });
    var occ = { up: [[], [], []], dn: [[], [], []] };
    order.forEach(function (e) {
      var x = X(e.year), ttl = L(e.strip) || stripTitle(e), yr = yearLabel(e), nsq = Math.min(3, (e.threads || []).length);
      var yw = textW(yr, "800 13px " + ff) + nsq * 8 + (nsq ? 4 : 0);
      var w = Math.max(textW(ttl, "12px " + ff), yw) + 12;
      var a = x - w / 2, b = x + w / 2;
      var prefer = (Math.round((e.year - C.span[0]) / 3) % 2) ? ["up", "dn"] : ["dn", "up"];
      var spot = null;
      for (var lane = 0; lane < 3 && !spot; lane++) for (var p = 0; p < 2 && !spot; p++) { var side = prefer[p]; if (rowFree(occ[side][lane], a, b)) spot = [side, lane]; }
      if (spot) occ[spot[0]][spot[1]].push([a, b]);
      placed[e.id] = { x: x, w: w, spot: spot, ttl: ttl, yr: yr, yw: yw, nsq: nsq };
    });
    var boxes = [];
    var tickLayer = el("g", {}), arcLayer = el("g", {}), capLayer = el("g", {});
    svg.appendChild(tickLayer); svg.appendChild(arcLayer);
    evs.forEach(function (e) {
      var P = placed[e.id], x = P.x;
      var cls = "ev" + (S.sel === e.id ? " sel" : "") + (S.sel && rel[e.id] && S.sel !== e.id ? " rel" : "");
      var fade = (S.thread && (e.threads || []).indexOf(S.thread) < 0) || (S.sel && !rel[e.id]) || (S.week && !S.sel && e.week !== S.week);
      if (fade) cls += " faded";
      var tcls = "tick" + (e.importance >= 3 ? " major" : "") + (fade ? " faded" : "");
      var g = el("g", { "class": cls, tabindex: "0", role: "button", "aria-label": yearLabel(e) + " " + L(e.title), "data-id": e.id });
      if (e.end && e.end - e.year >= 1) tickLayer.appendChild(el("line", { "class": "span" + (fade ? " faded" : ""), x1: x, x2: X(e.end), y1: ax - 6, y2: ax - 6, stroke: (C.threads[(e.threads || [])[0]] || {}).c || "#151515" }));
      if (P.spot) {
        var up = P.spot[0] === "up", lane = P.spot[1];
        var ty = up ? ax - 28 - lane * LANE : ax + 74 + lane * LANE;
        tickLayer.appendChild(el("line", { "class": tcls, x1: x, x2: x, y1: up ? ax : ax + 24, y2: up ? ty + 6 : ty - 32 }));
        g.appendChild(el("rect", { "class": "hit", x: x - P.w / 2, y: ty - 30, width: P.w, height: 36, rx: 3 }));
        boxes.push([x - P.w / 2, x + P.w / 2, ty - 32, ty + 8]);
        var yx = x + (P.nsq ? (P.nsq * 8 + 4) / 2 : 0);
        var a1 = el("text", { "class": "yr", x: yx, y: ty - 15, "text-anchor": "middle" }); a1.textContent = P.yr; g.appendChild(a1);
        var a2 = el("text", { "class": "ti", x: x, y: ty, "text-anchor": "middle" }); a2.textContent = P.ttl; g.appendChild(a2);
        var sx = x - P.yw / 2;
        (e.threads || []).slice(0, 3).forEach(function (th, i) { var c = (C.threads[th] || {}).c; if (c) g.appendChild(el("rect", { x: sx + i * 8, y: ty - 25, width: 6, height: 6, fill: c })); });
      } else {
        tickLayer.appendChild(el("line", { "class": tcls, x1: x, x2: x, y1: ax - 10, y2: ax }));
        tickLayer.appendChild(el("circle", { "class": "dot" + (fade ? " faded" : ""), cx: x, cy: ax - 14, r: 3.2 }));
        g.appendChild(el("rect", { "class": "hit", x: x - 7, y: ax - 22, width: 14, height: 22, style: "fill:transparent" }));
        var tt = el("title", {}); tt.textContent = yearLabel(e) + " · " + L(e.title); g.appendChild(tt);
      }
      svg.appendChild(g);
    });
    svg.appendChild(capLayer);
    // arcs for the selection: under the labels, arrowheads land on the axis; one caption per direction
    if (S.sel && byId[S.sel] && placed[S.sel]) {
      var s0 = byId[S.sel], caps = [];
      function note(a, b) { var n = (byId[a].link_notes || {})[b] || (byId[b].link_notes || {})[a]; if (!n) return ""; var s = L(n).split(/[.;:—]|, (?=[a-zçğıöşü])/i)[0].trim(); return s.length <= 44 ? s : ""; }
      function arc(from, to, cls, marker, wantCap) {
        var p1 = placed[from], p2 = placed[to]; if (!p1 || !p2) return;
        var x1 = p1.x, x2 = p2.x, d = Math.abs(x2 - x1), h = Math.min(130, 24 + d * 0.32);
        var y0 = ax - 3, mid = (x1 + x2) / 2, path = "M" + x1 + " " + y0 + " Q" + mid + " " + (y0 - h * 1.6) + " " + x2 + " " + y0;
        var tt = el("title", {}); tt.textContent = L((byId[from].link_notes || {})[to] || (byId[to].link_notes || {})[from] || {});
        arcLayer.appendChild(el("path", { "class": "arc-halo", d: path }));
        var pth = el("path", { "class": "arc " + cls, d: path, "marker-end": "url(#" + marker + ")" }); pth.appendChild(tt); arcLayer.appendChild(pth);
        if (wantCap) {
          var c = note(from, to) || (cls === "in" ? t("arcIn") : t("arcOut"));
          if (d < 60) return false;
          var cw = textW(c, "italic 600 12px " + ff) + 8, base = y0 - h * 0.8 - 6;
          function hits(cy) {
            var bx = [mid - cw / 2, mid + cw / 2, cy - 13, cy + 4], all = boxes.concat(caps);
            if (cy - 13 < GEO.eraBase + 12 || cy + 4 > ax - 6) return true;
            for (var i = 0; i < all.length; i++) { var q = all[i]; if (bx[0] < q[1] && bx[1] > q[0] && bx[2] < q[3] && bx[3] > q[2]) return true; }
            return false;
          }
          var cy = null;
          for (var k = 0; k <= 12 && cy == null; k++) { var dy = Math.ceil(k / 2) * 9 * (k % 2 ? -1 : 1); if (!hits(base + dy)) cy = base + dy; }
          if (cy == null) return false;
          caps.push([mid - cw / 2, mid + cw / 2, cy - 13, cy + 4]);
          var tx = el("text", { "class": "arc-cap " + cls, x: mid, y: cy, "text-anchor": "middle" }); tx.textContent = c; capLayer.appendChild(tx);
          return true;
        }
      }
      var capIn = false, capOut = false;
      (s0.caused_by || []).forEach(function (i) { if (byId[i] && inScope(byId[i]) && !byId[i].concept) { var r = arc(i, s0.id, "in", "ahIn", !capIn); capIn = capIn || r === true; } });
      (s0.led_to || []).forEach(function (i) { if (byId[i] && inScope(byId[i]) && !byId[i].concept) { var r = arc(s0.id, i, "out", "ahOut", !capOut); capOut = capOut || r === true; } });
    }
  }

  function zoomTo(ppy, anchorX) {
    var old = S.ppy; ppy = Math.max(3, Math.min(140, ppy));
    var ax = anchorX == null ? scroller.clientWidth / 2 : anchorX;
    var yearAt = C.span[0] + (scroller.scrollLeft + ax - GEO.pad) / old;
    S.ppy = ppy; renderTimeline();
    scroller.scrollLeft = X(yearAt) - ax;
  }
  function showSpan(a, b, smooth) {
    S.ppy = fitPPY(a, b); renderTimeline();
    scroller.scrollLeft = X(a) - GEO.pad;
  }
  function revealYear(y) {
    var x = X(y), l = scroller.scrollLeft, w = scroller.clientWidth;
    if (x < l + 60 || x > l + w - 60) scroller.scrollTo({ left: x - w / 2, behavior: "smooth" });
  }

  /* timeline interaction */
  // clicking in the strip never moves the page; empty space, Esc or "fit all" clears the focus
  var keepScroll = false;
  function clearFocus() { if (!S.sel && !S.week) return; S.sel = null; S.week = null; renderTimeline(); }
  scroller.addEventListener("click", function (ev) {
    if (dragMoved) return;
    var g = ev.target.closest(".ev");
    if (g) { keepScroll = true; location.hash = "#/e/" + g.getAttribute("data-id"); }
    else clearFocus();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape") return;
    if ($("rail").classList.contains("open")) { closeRail(); return; }
    if (ev.target.tagName === "INPUT") return;
    clearFocus();
  });
  svg.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" || ev.key === " ") { var g = ev.target.closest(".ev"); if (g) { ev.preventDefault(); location.hash = "#/e/" + g.getAttribute("data-id"); } }
  });
  var drag = null, dragMoved = false;
  scroller.addEventListener("pointerdown", function (ev) {
    if (ev.pointerType !== "mouse" || ev.button !== 0) return;
    drag = { x: ev.clientX, l: scroller.scrollLeft }; dragMoved = false;
  });
  window.addEventListener("pointermove", function (ev) {
    if (!drag) return; var dx = ev.clientX - drag.x;
    if (Math.abs(dx) > 4) { dragMoved = true; scroller.classList.add("dragging"); }
    if (dragMoved) scroller.scrollLeft = drag.l - dx;
  });
  window.addEventListener("pointerup", function () { if (drag) { drag = null; scroller.classList.remove("dragging"); setTimeout(function () { dragMoved = false; }, 0); } });
  scroller.addEventListener("wheel", function (ev) {
    if (ev.ctrlKey || ev.metaKey) { ev.preventDefault(); var r = scroller.getBoundingClientRect(); zoomTo(S.ppy * (ev.deltaY < 0 ? 1.18 : 1 / 1.18), ev.clientX - r.left); }
    else if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX) && ev.shiftKey === false && scroller.scrollWidth > scroller.clientWidth) { /* let page scroll vertically */ }
  }, { passive: false });
  scroller.addEventListener("keydown", function (ev) {
    if (ev.target !== scroller) return;
    if (ev.key === "+" || ev.key === "=") zoomTo(S.ppy * 1.4);
    if (ev.key === "-") zoomTo(S.ppy / 1.4);
  });
  $("zoomIn").onclick = function () { zoomTo(S.ppy * 1.4); };
  $("zoomOut").onclick = function () { zoomTo(S.ppy / 1.4); };
  $("zoomFit").onclick = function () { S.sel = null; S.week = null; showSpan(C.span[0], C.span[1], true); };
  $("collapse").onclick = function () { S.closed = !S.closed; store.set("closed", S.closed); applyCollapse(); };
  function applyCollapse() {
    $("strip").classList.toggle("closed", S.closed);
    document.body.classList.toggle("strip-off", S.closed);
    $("collapse").setAttribute("aria-expanded", String(!S.closed));
    $("collapse").querySelector("span").textContent = S.closed ? t("showStrip") : t("hideStrip");
  }

  /* thread keys */
  function renderThreadKeys() {
    var box = $("threadKeys"); box.innerHTML = "";
    Object.keys(C.threads).forEach(function (k) {
      var th = C.threads[k], b = document.createElement("button");
      b.type = "button"; b.className = "tkey" + (S.thread && S.thread !== k ? " dim" : ""); b.setAttribute("aria-pressed", String(S.thread === k));
      b.innerHTML = '<svg viewBox="0 0 26 8"><line x1="1" y1="4" x2="25" y2="4" stroke="' + th.c + '" stroke-width="4" stroke-dasharray="' + th.dash + '"/></svg>' + esc(L(th));
      b.title = S.lang === "tr" ? th.d_tr : th.d_en; b.setAttribute("aria-label", L(th));
      b.onclick = function () { S.thread = S.thread === k ? null : k; renderThreadKeys(); renderTimeline(); };
      box.appendChild(b);
    });
  }

  /* ---------- rail ---------- */
  function renderRail(route) {
    var ol = $("topicList"); ol.innerHTML = "";
    C.topics.forEach(function (tp) {
      var evs = chrono.filter(function (e) { return e.week === tp.week && inScope(e); });
      var done = evs.filter(function (e) { return S.read[e.id]; }).length;
      var li = document.createElement("li"); if (evs.length && done === evs.length) li.className = "done";
      var cur = route.name === "topic" && route.arg === String(tp.week) || (route.name === "event" && byId[route.arg] && byId[route.arg].week === tp.week);
      li.innerHTML = '<a href="#/t/' + tp.week + '"' + (cur ? ' aria-current="page"' : "") + '><span class="wk">' + tp.week + '</span><span>' + esc(L(tp.title)) + '</span><span class="cnt">' + done + "/" + evs.length + "</span></a>";
      ol.appendChild(li);
    });
    if (AU) AU.rail(route);
    document.querySelectorAll(".view-list a").forEach(function (a) {
      if (a.getAttribute("data-route") === route.name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  /* ---------- views ---------- */
  var view = $("view");
  var AU = null; // sesli anlatım (js/ses.js); boot bölümünde kurulur, dosyası yüklenmezse null kalır
  function threadChips(e) {
    return '<div class="chips">' + (e.threads || []).map(function (k) { var th = C.threads[k]; if (!th) return ""; return '<a class="chip" href="#/threads" style="color:' + th.c + '"><i></i><span style="color:var(--ink)">' + esc(L(th)) + "</span></a>"; }).join("") + "</div>";
  }
  function sq(e) { return '<span class="sq">' + (e.threads || []).map(function (k) { return '<i style="background:' + (C.threads[k] || {}).c + '"></i>'; }).join("") + "</span>"; }
  function evRow(e) {
    return '<li class="' + (S.read[e.id] ? "is-read " : "") + (e.concept ? "concept" : "") + '"><a href="#/e/' + e.id + '"><span class="y">' + esc(yearLabel(e)) + '</span><span><span class="t">' + esc(L(e.title)) + '</span><span class="s">' + esc(firstSentence(L(e.summary))) + "</span></span>" + sq(e) + "</a></li>";
  }
  function firstSentence(s) { var m = s.match(/^.*?[.!?](\s|$)/); return m ? m[0].trim() : s; }
  /* m: sesli anlatımın paragraf işareti (data-m="c0", "c1"…); yoksa düz paragraf */
  function paras(s, m) { return String(s || "").split(/\n+/).map(function (p, i) { return (m ? '<p data-m="' + m + i + '">' : "<p>") + esc(p) + "</p>"; }).join(""); }
  /* key terms: bold the first mention of each term on a page, with its definition as a tooltip */
  function termKey(s) { return String(s).replace(/\s*\([^)]*\)\s*/g, " ").trim(); }
  function defOf(k) { return S.lang === "tr" ? (k.tr || k.en) : (k.en || k.tr); }
  var GLOSS = (function () {
    var m = {};
    C.events.forEach(function (e) {
      (e.terms || []).forEach(function (k) {
        var key = termKey(k.term).toLocaleLowerCase("tr"); if (!key) return;
        var g = m[key] || (m[key] = { term: termKey(k.term), full: k.term, defs: k, evs: [] });
        if (g.evs.indexOf(e) < 0) g.evs.push(e);
      });
    });
    return Object.keys(m).map(function (k) { return m[k]; });
  })();
  function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function markTerms(html, terms, seen) {
    if (!terms || !terms.length) return html;
    var list = terms.filter(function (k) { return termKey(k.term).length >= 4; }).sort(function (a, b) { return termKey(b.term).length - termKey(a.term).length; });
    list.forEach(function (k) {
      var key = termKey(k.term), lk = key.toLocaleLowerCase("tr"); if (seen[lk]) return;
      var re; try { re = new RegExp("(^|[^\\p{L}\\p{N}>])(" + reEsc(esc(key)) + ")", "iu"); } catch (x) { return; }
      var done = false;
      html = html.replace(/(<[^>]+>)|([^<]+)/g, function (all, tag, txt) {
        if (tag || done) return all;
        return txt.replace(re, function (m0, pre, w) { done = true; return pre + '<abbr class="kw" data-term="' + esc(key) + '" title="' + esc(defOf(k)) + '">' + w + "</abbr>"; });
      });
      if (done) seen[lk] = 1;
    });
    return html;
  }
  /* the 3D version (v2/) covers term 1 */
  var HAS3D = false, /* v2 is hidden for now; to show its links again: C.span[0] === 1768 */ CUBE = '<svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/></svg>';
  /* turn raw source notes ("transcript 2024.10.08", "slides 12b", "general") into readable labels */
  function srcLabels(list) {
    var tr = S.lang === "tr", MON = tr ? ["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"] : ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var wk = function (n) { return tr ? n + ". hafta" : "week " + n; }, out = [];
    (list || []).forEach(function (raw) {
      var x = String(raw).trim(), m, lab;
      if (/^general$/i.test(x)) lab = tr ? "Genel tarih kaynakları" : "Standard reference works";
      else if (/^notes$/i.test(x)) lab = tr ? "Öğrenci ders notları" : "Student course notes";
      else if ((m = x.match(/^transcript\s+(\d{4})\.(\d{2})\.(\d{2})/i))) lab = (tr ? "Ders kaydı, " : "Lecture, ") + (+m[3]) + " " + MON[+m[2] - 1] + " " + m[1];
      else if ((m = x.match(/^lecture\s+(\d{4})-(\d{2})-(\d{2})/i))) lab = (tr ? "Ders anlatımı, " : "Class lecture, ") + (+m[3]) + " " + MON[+m[2] - 1] + " " + m[1];
      else if ((m = x.match(/^transcript\s+0*(\d+)/i))) lab = (tr ? "Ders kaydı, " : "Lecture, ") + wk(+m[1]);
      else if ((m = x.match(/^slides:?\s+0*(\d+)(?:st|nd|rd|th|[a-c]|\.\d)/i))) lab = (tr ? "Ders sunumu, " : "Lecture slides, ") + wk(+m[1]);
      else if (/^slides/i.test(x)) lab = tr ? "Ders sunumu" : "Lecture slides";
      else if ((m = x.match(/^syllabus\s+week\s+(\d+)/i))) lab = (tr ? "Ders izlencesi, " : "Syllabus, ") + wk(+m[1]);
      else if ((m = x.match(/^reading:\s*(.+)$/i))) lab = (tr ? "Okuma: " : "Reading: ") + m[1];
      else lab = x;
      if (out.indexOf(lab) < 0) out.push(lab);
    });
    return out;
  }
  function crumb(html) { $("crumb").innerHTML = html; }
  var ICON = {
    left: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', right: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

  function vHome() {
    crumb("<b>" + esc(C.code) + "</b> · " + esc(t("chronology")));
    var rows = C.topics.map(function (tp) {
      var n = chrono.filter(function (e) { return e.week === tp.week && inScope(e); }).length;
      return '<tr><td>' + tp.week + '</td><td><a href="#/t/' + tp.week + '">' + esc(L(tp.title)) + '</a></td><td>' + tp.from + "–" + tp.to + " · " + n + "</td></tr>";
    }).join("");
    view.innerHTML = '<div class="home-grid"><div><h1>' + esc(t("homeTitle")) + '</h1><p class="lede">' + esc(t("homeLede")) + '</p>' + (C.overview ? '<p><a class="btn cta" href="#/overview">' + esc(t("overviewCta")) + ' ' + ICON.right + '</a>' + (HAS3D ? ' <a class="btn" href="v2/">' + CUBE + '<span>' + esc(t("v2home")) + '</span></a>' : '') + (AU ? AU.home() : '') + '</p>' : '') + '<h2>' + esc(t("howTitle")) + '</h2><ol class="how"><li>' + esc(t("how1")) + "</li><li>" + esc(t("how2")) + "</li><li>" + esc(t("how3")) + "</li><li>" + esc(t("how4")) + "</li><li>" + esc(t("how5")) + '</li></ol></div><div><h2 style="margin-top:6px">' + esc(t("topicsTitle")) + '</h2><table class="topic-table"><tbody>' + rows + '</tbody></table><p class="note" style="margin-top:14px">' + esc(S.depth === "genel" ? t("generalNote") : t("courseNote")) + "</p></div></div>";
  }

  function vTopic(w) {
    var tp = topicOf(+w); if (!tp) return vMissing();
    crumb("<b>" + esc(t("week")) + " " + tp.week + "</b> · " + esc(L(tp.title)));
    var evs = chrono.filter(function (e) { return e.week === tp.week && inScope(e); });
    var dated = evs.filter(function (e) { return !e.concept; }), concepts = evs.filter(function (e) { return e.concept; });
    view.innerHTML = '<div class="topic-head"><div><h1>' + esc(L(tp.title)) + '</h1><p class="meta"><b>' + esc(t("week")) + " " + tp.week + "</b><span>" + tp.from + "–" + tp.to + '</span></p><p class="lede" data-m="i0">' + esc(L(tp.intro)) + '</p>' + (AU ? AU.btn("T" + tp.week) : "") + (HAS3D ? '<p><a class="btn" href="v2/#/h/' + tp.week + '/1">' + CUBE + "<span>" + esc(t("story3d")) + "</span></a></p>" : "") + '</div><div class="reading"><h3>' + esc(t("readingList")) + "</h3><p>" + esc(tp.reading) + "</p></div></div>" +
      (S.depth === "genel" && (tp.context || tp.story) ? '<div class="story">' + (tp.context ? '<div class="context"><h3>' + esc(t("periodContext")) + '</h3>' + paras(L(tp.context), "c") + '</div>' : '') + (tp.story ? '<h2>' + esc(t("periodStory")) + '</h2><div class="prose">' + markTerms(paras(L(tp.story), "s"), [].concat.apply([], evs.map(function (e) { return e.terms || []; })), {}) + '</div>' : '') + '</div>' : '') +
      "<h2>" + esc(t("eventsIn")) + '</h2><ul class="ev-list">' + (dated.map(evRow).join("") || '<li class="empty">' + esc(t("noResults")) + "</li>") + "</ul>" +
      (concepts.length ? "<h2>" + esc(t("conceptsIn")) + '</h2><ul class="ev-list">' + concepts.map(evRow).join("") + "</ul>" : "");
  }

  function linkItems(ids, e, dir) {
    var items = (ids || []).map(function (i) { return byId[i]; }).filter(Boolean).filter(function (x) { return S.depth === "genel" || inScope(x) || true; });
    if (!items.length) return '<p class="empty">—</p>';
    return "<ul>" + items.map(function (x) {
      var note = dir === "in" ? (x.link_notes || {})[e.id] || (e.link_notes || {})[x.id] : (e.link_notes || {})[x.id] || (x.link_notes || {})[e.id];
      return '<li class="' + dir + '"><a href="#/e/' + x.id + '"><span class="ly">' + (dir === "in" ? "← " : "→ ") + esc(yearLabel(x)) + '</span><span class="lt">' + esc(L(x.title)) + "</span>" + (note ? '<span class="ln">' + esc(L(note)) + "</span>" : "") + "</a></li>";
    }).join("") + "</ul>";
  }

  function vEvent(id) {
    var e = byId[id]; if (!e) return vMissing();
    var tp = topicOf(e.week), rg = reignAt(e.year);
    crumb((tp ? '<a href="#/t/' + tp.week + '">' + esc(t("week")) + " " + tp.week + "</a> · " : "") + "<b>" + esc(shortTitle(e)) + "</b>");
    var list = visible(), i = list.indexOf(e); if (i < 0) { list = chrono; i = list.indexOf(e); }
    var prev = list[i - 1], next = list[i + 1];
    var gen = S.depth === "genel";
    var terms = (e.terms || []).length ? "<h3>" + esc(t("terms")) + '</h3><dl class="terms">' + e.terms.map(function (k) { return "<dt>" + esc(k.term) + "</dt><dd>" + esc(S.lang === "tr" ? (k.tr || k.en) : (k.en || k.tr)) + "</dd>"; }).join("") + "</dl>" : "";
    view.innerHTML = '<div class="ev-layout"><div class="ev-head"><h1>' + esc(L(e.title)) + '</h1><p class="date">' + esc(L(e.date_label) || yearLabel(e)) + (e.concept ? " · " + esc(t("concept")) : "") + "</p>" +
      (rg ? '<div class="reign-chip" style="background:' + rg[3] + '">' + esc(t("reignOf")) + ": " + esc(rg[0]) + "</div>" : "") +
      '<p class="meta">' + (tp ? '<a href="#/t/' + tp.week + '"><b>' + esc(t("week")) + " " + tp.week + "</b> · " + esc(L(tp.title)) + "</a>" : "") + "</p>" + threadChips(e) +
      '<button class="btn read" type="button" id="readBtn" aria-pressed="' + !!S.read[e.id] + '">' + ICON.check + "<span>" + esc(S.read[e.id] ? t("isRead") : t("markRead")) + "</span></button>" + (HAS3D ? ' <a class="btn" href="v2/#/e/' + e.id + '">' + CUBE + "<span>" + esc(t("see3d")) + "</span></a>" : "") + "</div>" +
      '<div class="prose">' + markTerms((gen && e.detail ? paras(L(e.detail)) : '<p>' + esc(L(e.summary)) + '</p>') + '<div class="why"><h3>' + esc(t("why")) + "</h3>" + paras(L(e.why)) + "</div>", e.terms, {}) +
      (e.myth ? '<div class="myth"><h3>' + esc(t("myth")) + '</h3><p class="claim">' + esc(L(e.myth.claim)) + "</p><p>" + esc(L(e.myth.answer)) + "</p></div>" : "") +
      (L(e.consequence) ? "<h3>" + esc(t("consequence")) + "</h3>" + paras(L(e.consequence)) : "") +
      (L(e.exam_angle) ? '<div class="exam"><h3>' + esc(t("exam")) + "</h3>" + esc(L(e.exam_angle)) + "</div>" : "") +
      (gen ? terms + ((e.people || []).length ? "<h3>" + esc(t("people")) + "</h3><p>" + esc(e.people.join(", ")) + "</p>" : "") + ((e.sources || []).length ? '<p class="src">' + esc(t("sources")) + ": " + esc(srcLabels(e.sources).join(" · ")) + "</p>" : "") : terms) +
      '<div class="pager">' + (prev ? '<a class="btn" href="#/e/' + prev.id + '">' + ICON.left + "<span>" + esc(prev.year) + " " + esc(shortTitle(prev)) + "</span></a>" : "") + (next ? '<a class="btn" href="#/e/' + next.id + '"><span>' + esc(next.year) + " " + esc(shortTitle(next)) + "</span>" + ICON.right + "</a>" : "") + "</div></div>" +
      '<div class="links"><h3>' + esc(t("causes")) + "</h3>" + linkItems(e.caused_by, e, "in") + "<h3>" + esc(t("results")) + "</h3>" + linkItems(e.led_to, e, "out") + "</div></div>";
    $("readBtn").onclick = function () {
      if (S.read[e.id]) delete S.read[e.id]; else S.read[e.id] = 1; store.set("read", S.read);
      this.setAttribute("aria-pressed", String(!!S.read[e.id])); this.querySelector("span").textContent = S.read[e.id] ? t("isRead") : t("markRead");
      renderRail(parse());
    };
  }

  function vSultans() {
    crumb("<b>" + esc(t("sultansTitle")) + "</b>");
    var a = Math.floor(C.reigns[0][1]), b = Math.max(Math.ceil(C.reigns[C.reigns.length - 1][2]), C.endMark || 0), lastEnd = C.reigns[C.reigns.length - 1][2], pct = function (y) { return ((y - a) / (b - a) * 100).toFixed(3) + "%"; };
    var scale = '<div class="scale"><div></div><div>' + (function () { var o = [], st = (b - a) > 90 ? 20 : 10; for (var y = Math.ceil(a / st) * st; y <= b; y += st) o.push(y); return o; })().map(function (y) { return '<span style="left:' + pct(y) + '">' + y + "</span>"; }).join("") + "</div></div>";
    var rows = C.reigns.map(function (r) {
      var evs = visible().filter(function (e) { return !e.concept && e.year >= r[1] && e.year < (r[2] === lastEnd ? r[2] + 3 : r[2]); });
      var pins = evs.map(function (e) { return '<a class="pin" href="#/e/' + e.id + '" style="left:' + pct(e.year) + '" title="' + esc(yearLabel(e) + " · " + L(e.title)) + '" aria-label="' + esc(yearLabel(e) + " " + L(e.title)) + '"></a>'; }).join("");
      var top = evs.filter(function (e) { return e.importance >= 3; }).slice(0, 8).map(function (e) { return '<a href="#/e/' + e.id + '"><b>' + e.year + "</b> " + esc(shortTitle(e)) + "</a>"; }).join("");
      return '<div class="reign-row"><div class="nm">' + esc(r[0]) + "<small>" + Math.floor(r[1]) + "–" + Math.floor(r[2]) + '</small></div><div class="reign-track"><div class="bar-r" style="left:' + pct(r[1]) + ";width:calc(" + pct(r[2]) + " - " + pct(r[1]) + ");background:" + r[3] + '"></div>' + pins + "</div>" + (top ? '<div class="reign-ev">' + top + "</div>" : "") + "</div>";
    }).join("");
    view.innerHTML = '<div class="sultans"><h1>' + esc(t("sultansTitle")) + '</h1><p class="lede">' + esc(t("sultansLede")) + "</p>" + scale + rows + "</div>";
  }

  function vThreads() {
    crumb("<b>" + esc(t("threadsTitle")) + "</b>");
    var a = C.span[0], b = C.span[1], pct = function (y) { return ((y - a) / (b - a) * 100).toFixed(3) + "%"; };
    var html = '<h1>' + esc(t("threadsTitle")) + '</h1><p class="lede">' + esc(t("threadsLede")) + "</p>";
    Object.keys(C.threads).forEach(function (k) {
      var th = C.threads[k];
      var evs = visible().filter(function (e) { return !e.concept && (e.threads || []).indexOf(k) >= 0; });
      var lastX = -99;
      var stops = evs.map(function (e) {
        var x = (e.year - a) / (b - a) * 100, minor = (x - lastX) < 4.2; if (!minor) lastX = x;
        return '<a class="' + (minor ? "minor" : "") + '" href="#/e/' + e.id + '" style="left:' + x.toFixed(3) + '%;border-color:' + th.c + '" title="' + esc(yearLabel(e) + " · " + L(e.title)) + '" aria-label="' + esc(yearLabel(e) + " " + L(e.title)) + '"><span>' + e.year + "</span></a>";
      }).join("");
      html += '<section class="thread-block"><h2><svg viewBox="0 0 44 10"><line x1="1" y1="5" x2="43" y2="5" stroke="' + th.c + '" stroke-width="5" stroke-dasharray="' + th.dash + '"/></svg>' + esc(L(th)) + ' <small style="font-weight:400;color:var(--muted);font-size:14px">' + evs.length + "</small></h2><p>" + esc(S.lang === "tr" ? th.d_tr : th.d_en) + '</p><div class="line-map"><div class="rule" style="border-color:' + th.c + '"></div>' + stops + "</div></section>";
    });
    view.innerHTML = html;
  }

  function vAll() {
    crumb("<b>" + esc(t("allTitle")) + "</b>");
    var q = S.q.trim().toLocaleLowerCase(S.lang === "tr" ? "tr" : "en");
    var list = visible();
    if (q) list = chrono.filter(function (e) {
      var hay = [e.title.en, e.title.tr, e.summary.en, e.summary.tr, (e.people || []).join(" "), (e.terms || []).map(function (k) { return k.term; }).join(" "), String(e.year)].join(" ").toLocaleLowerCase("tr");
      return hay.indexOf(q) >= 0;
    });
    view.innerHTML = "<h1>" + esc(t("allTitle")) + '</h1><p class="lede">' + (q ? esc(t("searchFor")) + " “" + esc(S.q) + "” · " + list.length + " " + esc(t("results_n")) : esc(t("allLede"))) + '</p><ul class="ev-list">' + (list.map(evRow).join("") || '<li class="empty">' + esc(t("noResults")) + "</li>") + "</ul>";
  }

  function vGlossary() {
    crumb("<b>" + esc(t("glossary")) + "</b>");
    var loc = S.lang === "tr" ? "tr" : "en";
    var concepts = chrono.filter(function (e) { return e.concept && e.id.indexOf("concept-") === 0; });
    var items = GLOSS.slice().sort(function (a, b) { return a.term.localeCompare(b.term, loc, { sensitivity: "base" }); });
    var letters = [], body = "", cur = "";
    items.forEach(function (g) {
      var L0 = g.term.charAt(0).toLocaleUpperCase(loc);
      if (L0 !== cur) { cur = L0; letters.push(L0); body += (body ? "</dl>" : "") + '<h3 class="gl-letter" id="gl-' + encodeURIComponent(L0) + '">' + esc(L0) + '</h3><dl class="gl">'; }
      body += '<div class="gl-item" data-q="' + esc((g.full + " " + g.defs.tr + " " + g.defs.en).toLocaleLowerCase("tr")) + '"><dt>' + esc(g.full) + "</dt><dd>" + esc(defOf(g.defs)) + '<span class="gl-ev">' + esc(t("seenIn")) + ": " + g.evs.map(function (e) { return '<a href="#/e/' + e.id + '">' + esc(e.year) + " " + esc(shortTitle(e)) + "</a>"; }).join(", ") + "</span></dd></div>";
    });
    body += "</dl>";
    view.innerHTML = '<h1>' + esc(t("glossary")) + '</h1><p class="lede">' + esc(t("glossaryLede")) + '</p>' +
      (concepts.length ? '<h2>' + esc(t("glossaryConcepts")) + '</h2><ul class="ev-list">' + concepts.map(evRow).join("") + '</ul>' : '') +
      '<h2>' + esc(t("glossaryTerms")) + ' <small class="gl-n">' + items.length + '</small></h2><div class="gl-tools"><input type="search" id="glFilter" placeholder="' + esc(t("glossaryFilter")) + '" autocomplete="off"><nav class="gl-az">' + letters.map(function (l) { return '<a href="#gl-' + encodeURIComponent(l) + '" data-l="' + esc(l) + '">' + esc(l) + "</a>"; }).join("") + '</nav></div><div id="glBody">' + body + "</div>";
    view.querySelectorAll(".gl-az a").forEach(function (a) { a.onclick = function (ev) { ev.preventDefault(); var n = document.getElementById("gl-" + encodeURIComponent(a.getAttribute("data-l"))); if (n) n.scrollIntoView({ behavior: "smooth", block: "start" }); }; });
    $("glFilter").oninput = function () {
      var q = this.value.trim().toLocaleLowerCase("tr");
      view.querySelectorAll(".gl-item").forEach(function (n) { n.hidden = !!q && n.getAttribute("data-q").indexOf(q) < 0; });
      view.querySelectorAll(".gl-letter").forEach(function (h) { var dl = h.nextElementSibling, any = dl && dl.querySelector(".gl-item:not([hidden])"); h.hidden = !any; if (dl) dl.hidden = !any; });
    };
    if (glPrefill) { $("glFilter").value = glPrefill; glPrefill = null; $("glFilter").oninput(); keepScroll = true; setTimeout(function () { var h = $("glFilter").parentNode.previousElementSibling; window.scrollTo({ top: window.scrollY + h.getBoundingClientRect().top - 12 }); }, 30); }
  }

  var glPrefill = null;
  view.addEventListener("click", function (ev) {
    var k = ev.target.closest && ev.target.closest("abbr.kw"); if (!k) return;
    glPrefill = k.getAttribute("data-term"); location.hash = "#/glossary";
  });

  function vOverview() {
    var o = C.overview; if (!o) return vMissing();
    crumb("<b>" + esc(L(o.title)) + "</b>");
    view.innerHTML = '<article class="overview"><h1>' + esc(L(o.title)) + '</h1><p class="meta"><span>' + (o.year || C.span[0]) + '</span></p>' + (AU ? AU.btn("T0") : "") + '<div class="prose">' + paras(L(o.story), "s") + '</div><p><a class="btn" href="#/t/1"><span>' + esc(t("week")) + ' 1 · ' + esc(L(C.topics[0].title)) + '</span>' + ICON.right + '</a></p></article>';
  }
  function vMissing() { crumb(""); view.innerHTML = "<h1>" + esc(t("notFound")) + '</h1><p><a class="btn" href="#/">' + esc(t("chronology")) + "</a></p>"; }

  /* ---------- router ---------- */
  function parse() {
    var h = location.hash.replace(/^#\/?/, ""), p = h.split("/");
    if (!h) return { name: "home" };
    if (p[0] === "t") return { name: "topic", arg: p[1] };
    if (p[0] === "e") return { name: "event", arg: decodeURIComponent(p[1] || "") };
    if (AU && p[0] === "anlatim") return { name: "lecture", arg: p[1] };
    if (p[0] === "sultans" || p[0] === "threads" || p[0] === "all" || p[0] === "overview" || p[0] === "glossary") return { name: p[0] };
    return { name: "missing" };
  }
  var lastRoute = null;
  function route(fromNav) {
    if (AU) AU.before();
    var r = parse(), prevSel = S.sel, prevWeek = S.week;
    S.sel = r.name === "event" ? r.arg : null;
    view.className = "view w-" + r.name;
    S.week = r.name === "topic" ? +r.arg : (r.name === "event" && byId[r.arg] ? null : null);
    if (r.name === "home") vHome(); else if (r.name === "topic") vTopic(r.arg); else if (r.name === "event") vEvent(r.arg);
    else if (r.name === "sultans") vSultans(); else if (r.name === "threads") vThreads(); else if (r.name === "all") vAll(); else if (r.name === "overview") vOverview(); else if (r.name === "glossary") vGlossary(); else if (r.name === "lecture") AU.lecture(); else vMissing();
    renderRail(r);
    if (r.name === "topic" && topicOf(+r.arg)) { var tp = topicOf(+r.arg); showSpan(tp.from - 2, tp.to + 2, true); }
    else { renderTimeline(); if (S.sel && byId[S.sel]) revealYear(byId[S.sel].year); }
    if (fromNav && lastRoute && !keepScroll) { window.scrollTo({ top: 0 }); view.focus({ preventScroll: true }); }
    keepScroll = false;
    if (AU) AU.after(r, fromNav || !lastRoute);
    lastRoute = r; closeRail();
  }

  /* ---------- global controls ---------- */
  function applyI18n() {
    document.documentElement.lang = S.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (n) { n.placeholder = t(n.getAttribute("data-i18n-ph")); });
    document.querySelectorAll("[data-i18n-title]").forEach(function (n) { n.title = t(n.getAttribute("data-i18n-title")); n.setAttribute("aria-label", n.title); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria"))); });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === S.lang)); });
    $("brandCode").textContent = C.code;
  document.title = C.code + " · " + L(C.title) + " · Kronoloji";
  document.querySelectorAll("[data-course]").forEach(function (b) {
    var id = b.getAttribute("data-course");
    if ((window.HIST_COURSES || []).indexOf(id) < 0) { b.disabled = true; }
    b.setAttribute("aria-pressed", String(id === CID));
    b.onclick = function () { if (id !== CID) location.href = location.pathname + "?c=" + id + "#/"; };
  });
  document.querySelectorAll("[data-depth]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-depth") === S.depth)); });
    applyCollapse();
    if (AU) AU.i18n();
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) { b.onclick = function () { S.lang = b.getAttribute("data-lang"); store.set("lang", S.lang); applyI18n(); renderThreadKeys(); route(false); }; });
  document.querySelectorAll("[data-depth]").forEach(function (b) { b.onclick = function () { S.depth = b.getAttribute("data-depth"); store.set("depth2", S.depth); applyI18n(); route(false); }; });
  var searchT;
  $("search").addEventListener("input", function () {
    var v = this.value; clearTimeout(searchT);
    searchT = setTimeout(function () { S.q = v; if (parse().name !== "all") location.hash = "#/all"; else vAll(); }, 160);
  });
  function openRail() { $("rail").classList.add("open"); $("scrim").classList.add("on"); }
  function closeRail() { $("rail").classList.remove("open"); $("scrim").classList.remove("on"); }
  var mobile = window.matchMedia("(max-width:900px)");
  function setRailOff(v) { document.body.classList.toggle("rail-off", v); store.set("railOff", v); if (S.ppy && typeof renderTimeline === "function") renderTimeline(); }
  setRailOff(store.get("railOff", false));
  $("menuBtn").onclick = function () { if (mobile.matches) openRail(); else setRailOff(false); };
  $("railClose").onclick = function () { if (mobile.matches) closeRail(); else setRailOff(true); };
  $("scrim").onclick = closeRail;
  $("menuBtn2").onclick = function () {
    if (mobile.matches) openRail(); else setRailOff(!document.body.classList.contains("rail-off"));
  };
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeRail(); });
  var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(renderTimeline, 120); });
  window.addEventListener("hashchange", function () { route(true); });

  /* ---------- boot ---------- */
  try {
    if (window.HistAudio && window.LECTURE && window.LECTURE[CID]) AU = window.HistAudio({ D: window.LECTURE[CID], S: S, C: C, L: L, esc: esc, store: store, view: view, crumb: crumb, topicOf: topicOf, paras: paras, markTerms: markTerms, closeRail: closeRail });
  } catch (e) { AU = null; }
  applyI18n(); renderThreadKeys();
  S.ppy = fitPPY(C.span[0], C.span[1]);
  route(false);
})();
