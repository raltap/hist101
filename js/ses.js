/* Sesli anlatım: alttaki oynatıcı, sayfalardaki "dinle" düğmeleri ve #/anlatim sayfası.
   Metin ve zaman işaretleri data/anlatim.js içinde (window.LECTURE), sesler ses/ klasöründe.
   app.js bunu window.HistAudio ile kurar; bu dosya ya da veri yüklenmezse site sessiz hâliyle çalışır. */
(function () {
  "use strict";
  var TX = {
    tr: {
      nav: "Sesli anlatım", title: "Baştan sona konu anlatımı",
      lede: "Bütün dönem tek bir hikâye olarak: ne oldu, nerede oldu, neden o zaman oldu, neye yol açtı? İster dinle, ister oku.",
      parts: "bölüm", ch: "{n}. bölüm", min: "dk", fast: "1,5 hızda", start: "Baştan dinle", resume: "Kaldığın yerden devam et", restart: "Baştan başla",
      tip: "Okunan paragraf sarıya boyanır. Ses açıkken bir paragrafa tıklarsan oradan devam eder.",
      ai: "Metin bu sitenin konu ve olay sayfalarından yazıldı, ses yapay zekâ ile üretildi.",
      chapters: "Bölümler", L: "Bu bölümü dinle", T: "Konuyu dinle", T0: "Bu sayfayı dinle", pause: "Duraklat", cont: "Devam et",
      when: "Ne zaman, ne oldu, nerede", done: "Dinlendi", home: "Bütün dönemi baştan sona dinle", week: "Hafta",
      player: "Ses oynatıcı", play: "Oynat", back: "10 saniye geri", fwd: "10 saniye ileri", speed: "Hız", close: "Oynatıcıyı kapat", seek: "Konum",
      load: "Yükleniyor…", err: "Ses yüklenemedi. Bağlantını kontrol edip yeniden dene."
    },
    en: {
      nav: "Audio lecture", title: "The whole term, start to finish",
      lede: "The whole period told as one story: what happened, where, why then, and what it led to. The lecture is in Turkish; the lists beside it give the English names used in the exam.",
      parts: "chapters", ch: "chapter {n}", min: "min", fast: "at 1.5×", start: "Listen from the start", resume: "Continue where you left off", restart: "Start over",
      tip: "The paragraph being read is highlighted. While the audio is on, click any paragraph to jump there.",
      ai: "The text was written from this site's topic and event pages; the voice is AI-generated.",
      chapters: "Chapters", L: "Listen to this chapter", T: "Listen in Turkish", T0: "Listen in Turkish", pause: "Pause", cont: "Continue",
      when: "When, what, where", done: "Finished", home: "Listen to the whole term in Turkish", week: "Week",
      player: "Audio player", play: "Play", back: "Back 10 seconds", fwd: "Forward 10 seconds", speed: "Speed", close: "Close the player", seek: "Position",
      load: "Loading…", err: "The audio could not be loaded. Check your connection and try again."
    }
  };
  var svg = function (d) { return '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + d + "</svg>"; };
  var IC = {
    play: svg('<path class="f" d="M7 4.5v15l12-7.5z"/>'), pause: svg('<path d="M8 5v14M16 5v14"/>'), close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    back: svg('<path d="M11 6l-6 6 6 6M19 6l-6 6 6 6"/>'), fwd: svg('<path d="M13 6l6 6-6 6M5 6l6 6-6 6"/>'),
    pin: svg('<path d="M12 21c-4-5-6-8-6-11a6 6 0 0112 0c0 3-2 6-6 11z"/><circle cx="12" cy="10" r="1.6"/>'), ok: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>')
  };
  var RATES = [1, 1.25, 1.5, 1.75, 2, 0.85];
  var MONTHS = { Ocak: "January", "Şubat": "February", Mart: "March", Nisan: "April", "Mayıs": "May", Haziran: "June", Temmuz: "July", "Ağustos": "August", "Eylül": "September", Ekim: "October", "Kasım": "November", "Aralık": "December" };

  window.HistAudio = function (X) {
    var D = X.D, S = X.S, C = X.C, esc = X.esc, view = X.view, store = X.store;
    var aud = new Audio(), cur = null, par = null, want = 0, follow = false, jump = false, busy = false, failed = false, scrub = false, lastSave = 0, lastZ = "", left = null, shown = "", byLink = false;
    var pos = store.get("sesYer", {}), fin = store.get("sesBitti", {}), rate = store.get("sesHiz", 1);
    var calm = window.matchMedia("(prefers-reduced-motion:reduce)");
    aud.preload = "metadata";

    function s(k) { return TX[S.lang][k] || TX.tr[k] || k; }
    function mins(d) { return Math.max(1, Math.round(d / 60)) + " " + s("min"); }
    function clock(x) { x = Math.max(0, Math.floor(x || 0)); return Math.floor(x / 60) + ":" + ("0" + x % 60).slice(-2); }
    function rateText() { return String(rate).replace(".", S.lang === "tr" ? "," : ".") + "×"; }
    function total() { return D.chapters.reduce(function (a, c) { return a + c.audio.d; }, 0); }

    /* anahtar: L0..L13 anlatım bölümü, T1..T13 konu sayfası, T0 genel bakış */
    function track(k) {
      var n = +k.slice(1), c, a, tp;
      if (k.charAt(0) === "L") { c = D.chapters[n]; return c ? { k: k, n: n, f: c.audio.f, d: c.audio.d, m: c.audio.m, title: n + ". " + c.title, sub: s("title"), href: "#/anlatim/" + n } : null; }
      a = D.topics[n]; if (!a) return null;
      if (!n) return { k: k, n: n, f: a.f, d: a.d, m: a.m, title: X.L(C.overview.title), sub: s("nav"), href: "#/overview" };
      tp = X.topicOf(n); return tp ? { k: k, n: n, f: a.f, d: a.d, m: a.m, title: X.L(tp.title), sub: s("week") + " " + n, href: "#/t/" + n } : null;
    }
    function isLec(k) { return !!k && k.charAt(0) === "L"; }
    function lastLec() { var k = store.get("sesSon", null); return k && track(k) ? k : "L0"; }
    function hasLec() { var k = lastLec(); return k !== "L0" || (pos.L0 || 0) > 0; }

    /* ---------- oynatıcı ---------- */
    var bar = document.createElement("div"); bar.className = "ses"; bar.hidden = true; bar.setAttribute("role", "region");
    bar.innerHTML = '<div class="ses-in"><div class="ses-b"><button class="tool" type="button" data-ses-do="back">' + IC.back + '</button><button class="tool go" type="button" data-ses-do="play"></button><button class="tool" type="button" data-ses-do="fwd">' + IC.fwd + '</button></div>' +
      '<a class="ses-t"><b></b><span></span></a><input class="ses-r" type="range" min="0" max="1" step="1" value="0"><span class="ses-z"></span>' +
      '<button class="tool ses-h" type="button" data-ses-do="rate"></button><button class="tool ses-k" type="button" data-ses-do="close">' + IC.close + "</button></div>";
    document.body.appendChild(bar);
    var q = function (x) { return bar.querySelector(x); }, range = q(".ses-r"), title = q(".ses-t");
    function doBtn(n) { return q('[data-ses-do="' + n + '"]'); }
    function name(n, x) { n.setAttribute("aria-label", x); n.title = x; }

    function now() { return want || aud.currentTime || 0; }
    function savePos() {
      if (!cur) return;
      var x = now(); pos[cur.k] = x > 4 && x < cur.d - (isLec(cur.k) ? 0.5 : 6) ? Math.round(x * 10) / 10 : 0;
      if (!pos[cur.k]) delete pos[cur.k];
      store.set("sesYer", pos); lastSave = Date.now();
    }
    function load(k, at) {
      var T = track(k); if (!T) return false;
      savePos(); cur = T; par = null; failed = false; busy = false; want = at || 0;
      aud.src = T.f; aud.defaultPlaybackRate = aud.playbackRate = rate; range.max = Math.floor(T.d); lastZ = "";
      if (isLec(k)) store.set("sesSon", k);
      bar.hidden = false; document.body.classList.add("ses-acik"); document.documentElement.style.scrollPaddingBottom = (bar.offsetHeight + 14) + "px";
      if ("mediaSession" in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new window.MediaMetadata({ title: T.title, artist: C.code, album: T.sub });
      return true;
    }
    function go() {
      if (failed) { var x = now(); failed = false; aud.src = cur.f; want = x; aud.defaultPlaybackRate = aud.playbackRate = rate; }
      var p = aud.play(); if (p && p.catch) p.catch(function () { sync(); });
      sync();
    }
    function toggle(k) {
      if (k === "L*") k = cur && isLec(cur.k) && !aud.paused ? cur.k : lastLec();
      if (cur && cur.k === k) { if (aud.paused) { follow = true; go(); light(par, true); } else aud.pause(); return; }
      if (load(k, pos[k] || 0)) { follow = true; go(); tick(); }
    }
    function seek(x) {
      if (!cur) return;
      x = Math.max(0, Math.min(cur.d - 0.3, x));
      if (aud.readyState > 0) { want = 0; aud.currentTime = x; } else want = x;
      tick(); say(); if (aud.paused) { savePos(); sync(); } else place();
    }
    function close() {
      var k = cur && cur.k, held = bar.contains(document.activeElement);
      savePos(); aud.pause(); aud.removeAttribute("src"); aud.load(); cur = null; par = null; want = 0;
      bar.hidden = true; document.body.classList.remove("ses-acik"); document.documentElement.style.scrollPaddingBottom = ""; unlight(); sync();
      if (held) (view.querySelector('[data-play="' + k + '"]') || view).focus({ preventScroll: true });
    }

    /* ---------- okunan paragrafı izleme ---------- */
    function box() { if (!cur) return null; return view.getAttribute("data-ses") === cur.k ? view : view.querySelector('[data-ses="' + cur.k + '"]'); }
    function node(im) { var b = box(); return b && im ? b.querySelector('[data-m="' + im + '"]') : null; }
    function unlight() { view.querySelectorAll(".ses-on").forEach(function (n) { n.classList.remove("ses-on"); }); }
    function limits() { return [70, window.innerHeight - (bar.hidden ? 0 : bar.offsetHeight) - 14]; }
    function seen(n) { var r = n.getBoundingClientRect(), l = limits(); return r.bottom > l[0] && r.top < l[1]; }
    function bring(n, fast) {
      var r = n.getBoundingClientRect(), l = limits(); if (r.top >= l[0] && r.bottom <= l[1]) return;
      window.scrollTo({ top: Math.max(0, window.pageYOffset + r.top - l[0] - Math.max(8, Math.min(90, (l[1] - l[0] - r.height) / 3))), behavior: fast || calm.matches || document.hidden ? "auto" : "smooth" });
    }
    function light(im, again) {
      if (im === par && !again) return;
      var old = view.querySelector(".ses-on"), n = node(im), near = follow || (old && seen(old));
      unlight(); par = im; if (!n) return;
      n.classList.add("ses-on"); if (near && !aud.paused) { follow = false; bring(n); }
    }
    function markAt(x) { var m = cur.m, i = m.length - 1; while (i > 0 && m[i][1] > x + 0.06) i--; return m[i][0]; }

    function tick() {
      if (!cur) return;
      var x = now(); light(markAt(x));
      if (!scrub) fill(x);
      if (Date.now() - lastSave > 5000 && !aud.paused) savePos();
    }
    function fill(x) {
      var z = clock(x) + " / " + clock(cur.d); if (z === lastZ) return;
      lastZ = z; if (!scrub) range.value = x;
      range.style.setProperty("--p", (100 * Math.min(1, x / cur.d)).toFixed(2) + "%"); q(".ses-z").textContent = z;
    }
    /* ekran okuyucu konumu yalnız çubuğa gelince ya da konum elle değişince okur */
    function say() { if (cur) range.setAttribute("aria-valuetext", clock(+range.value) + " / " + clock(cur.d)); }
    function put(n, h) { if (n._h !== h) { n._h = h; n.innerHTML = h; } }

    /* düğmeler ve yazılar tek yerden güncellenir */
    function label(k) {
      var on = cur && (cur.k === k || (k === "L*" && isLec(cur.k))), x;
      if (on && !aud.paused) return s("pause");
      if (k === "L*") { if (!hasLec()) return s("start") + " · " + mins(total()); k = lastLec(); return s("resume") + " · " + s("ch").replace("{n}", k.slice(1)) + ", " + clock(cur && cur.k === k ? now() : pos[k]); }
      x = on ? now() : pos[k]; if (x >= 1) return s("cont") + " · " + clock(x);
      return (s(k) !== k ? s(k) : s(k.charAt(0))) + " · " + mins(track(k).d);
    }
    function sync() {
      var play = cur && !aud.paused;
      view.querySelectorAll("[data-play]").forEach(function (b) {
        var k = b.getAttribute("data-play"), on = play && (cur.k === k || (k === "L*" && isLec(cur.k)));
        put(b, (on ? IC.pause : IC.play) + "<span>" + esc(label(k)) + "</span>");
      });
      view.querySelectorAll("[data-lecgo]").forEach(function (b) { b.hidden = !hasLec(); b.style.display = b.hidden ? "none" : ""; });
      view.classList.toggle("ses-live", !!(box() || cur && isLec(cur.k) && view.querySelector(".lec-ch")));
      document.querySelectorAll("#lecList a").forEach(function (a) { a.classList.toggle("on", !!cur && cur.k === "L" + a.getAttribute("data-lec")); });
      if (!cur) return;
      title.href = cur.href; title.querySelector("b").textContent = cur.title;
      title.querySelector("span").textContent = failed ? s("err") : busy && play ? s("load") : cur.sub; bar.classList.toggle("bad", failed);
      put(doBtn("play"), play ? IC.pause : IC.play); name(doBtn("play"), play ? s("pause") : s("play"));
      doBtn("rate").textContent = rateText(); name(doBtn("rate"), s("speed") + ": " + rateText());
      if ("mediaSession" in navigator) navigator.mediaSession.playbackState = play ? "playing" : "paused";
      place();
    }
    /* kilit ekranındaki ilerleme çubuğu */
    function place() { try { navigator.mediaSession.setPositionState({ duration: cur.d, playbackRate: rate, position: Math.min(cur.d, now()) }); } catch (e) {} }

    aud.addEventListener("loadedmetadata", function () { if (want) { aud.currentTime = want; want = 0; } aud.playbackRate = rate; tick(); });
    aud.addEventListener("timeupdate", tick);
    aud.addEventListener("play", sync);
    aud.addEventListener("pause", function () { if (cur) savePos(); sync(); });
    aud.addEventListener("waiting", function () { busy = true; sync(); });
    ["playing", "canplay"].forEach(function (e) { aud.addEventListener(e, function () { if (busy || failed) { busy = failed = false; sync(); } }); });
    aud.addEventListener("error", function () { if (!cur || !aud.getAttribute("src")) return; want = now(); failed = true; busy = false; aud.pause(); sync(); });
    aud.addEventListener("ended", function () {
      var k = cur.k, next = isLec(k) ? track("L" + (cur.n + 1)) : null, box0 = view.querySelector(".ses-on");
      delete pos[k]; fin[k] = 1; store.set("sesYer", pos); store.set("sesBitti", fin);
      view.querySelectorAll('[data-fin="' + k + '"]').forEach(function (n) { n.hidden = false; });
      if (next) { var near = box0 && seen(box0); cur = null; load(next.k, 0); follow = !!near; go(); tick(); }
      else { if (isLec(k)) store.set("sesSon", null); aud.currentTime = 0; sync(); }
    });
    function rest() { if (cur) savePos(); }
    window.addEventListener("pagehide", rest); document.addEventListener("visibilitychange", rest);

    range.addEventListener("input", function () { scrub = true; fill(+range.value); say(); });
    range.addEventListener("change", function () { scrub = false; follow = true; seek(+range.value); });
    range.addEventListener("focus", say);
    /* sürükleme aynı yerde biterse tarayıcı "change" göndermeyebilir: çubuk donmasın */
    ["pointerup", "pointercancel", "blur"].forEach(function (e) { range.addEventListener(e, function () { setTimeout(function () { if (scrub) { scrub = false; lastZ = ""; tick(); } }, 400); }); });
    bar.addEventListener("click", function (ev) {
      var a = ev.target.closest("[data-ses-do]"), w = a && a.getAttribute("data-ses-do");
      if (w === "play") toggle(cur.k); else if (w === "back") seek(now() - 10); else if (w === "fwd") seek(now() + 10); else if (w === "close") close();
      else if (w === "rate") { rate = RATES[(RATES.indexOf(rate) + 1) % RATES.length]; store.set("sesHiz", rate); aud.defaultPlaybackRate = aud.playbackRate = rate; sync(); }
      else if (ev.target.closest(".ses-t")) { var n = node(par); if (box()) { ev.preventDefault(); bring(n || view.querySelector("h1")); } else jump = true; }
    });
    function media(a, f) { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) {} }
    if ("mediaSession" in navigator) {
      media("play", function () { if (cur) go(); }); media("pause", function () { aud.pause(); });
      media("seekbackward", function () { seek(now() - 10); }); media("seekforward", function () { seek(now() + 10); });
      media("seekto", function (d) { seek(d.seekTime); });
      media("previoustrack", function () { step(-1); }); media("nexttrack", function () { step(1); });
    }
    function step(d) { if (!cur) return; if (d < 0 && now() > 5 || !isLec(cur.k) || !track("L" + (cur.n + d))) { if (d < 0) seek(0); return; } load("L" + (cur.n + d), 0); go(); tick(); }

    /* ---------- sayfa içi tıklamalar ---------- */
    view.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-play]"); if (b) { toggle(b.getAttribute("data-play")); return; }
      if (ev.target.closest("[data-lecgo]")) { D.chapters.forEach(function (c, i) { delete pos["L" + i]; delete fin["L" + i]; }); store.set("sesBitti", fin); view.querySelectorAll("[data-fin]").forEach(function (n) { n.hidden = true; }); cur = null; load("L0", 0); follow = true; go(); tick(); return; }
      if (!cur || ev.target.closest("a,abbr,button,input") || String(window.getSelection())) return;
      var n = ev.target.closest("[data-m]"), w = n && n.closest("[data-ses]"), k = w && w.getAttribute("data-ses"); if (!k) return;
      if (k !== cur.k) { if (!isLec(k) || !isLec(cur.k)) return; load(k, 0); }
      var m = cur.m.filter(function (x) { return x[0] === n.getAttribute("data-m"); })[0]; if (!m) return;
      seek(m[1]); if (aud.paused) go(); sync();
    });
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href^="#/"]'); if (!a || ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
      if (location.hash !== a.getAttribute("href")) { byLink = true; return; }
      if (a.hasAttribute("data-lec")) { ev.preventDefault(); toChapter(a.getAttribute("data-lec")); X.closeRail(); }
    });
    function toChapter(i) { var n = document.getElementById("lec-" + i); if (n) n.scrollIntoView(); }

    /* ---------- #/anlatim ---------- */
    function dateText(y) {
      if (S.lang === "tr") return y;
      return y.replace(/^(.*?) sonrası$/, "after $1").replace(/'lar$/, "s").replace(/[A-ZŞ][a-zığüşöç]+/g, function (m) { return MONTHS[m] || m; });
    }
    function lecture() {
      var d = total(), tr = S.lang === "tr";
      X.crumb("<b>" + esc(s("title")) + "</b>");
      var rows = D.chapters.map(function (c, i) {
        return "<tr><td>" + i + '</td><td><a href="#/anlatim/' + i + '" data-lec="' + i + '" lang="tr">' + esc(c.title) + '</a><span class="lec-ok" data-fin="L' + i + '" title="' + esc(s("done")) + '"' + (fin["L" + i] ? "" : " hidden") + ">" + IC.ok + "</span></td><td>" + esc(c.span) + " · " + mins(c.audio.d) + "</td></tr>";
      }).join("");
      var parts = D.chapters.map(function (c, i) {
        var tp = c.week && X.topicOf(c.week), terms = tp ? [].concat.apply([], C.events.filter(function (e) { return e.week === c.week; }).map(function (e) { return e.terms || []; })) : [];
        return '<section class="lec-ch" id="lec-' + i + '" data-ses="L' + i + '"><h2 lang="tr" data-m="t0"><span class="n">' + i + "</span>" + esc(c.title) + '</h2><p class="meta"><b>' + esc(c.span) + "</b>" + (tp ? '<a href="#/t/' + tp.week + '">' + esc(s("week")) + " " + tp.week + ": " + esc(X.L(tp.title)) + "</a>" : "") + "</p>" + btn("L" + i) +
          '<div class="lec-b' + (c.when.length ? "" : " solo") + '"><div class="prose" lang="tr">' + X.markTerms(X.paras(c.p.join("\n"), "p"), terms, {}) + "</div>" +
          (c.when.length ? '<aside class="lec-when"><h3>' + esc(s("when")) + "</h3><ol>" + c.when.map(function (w) {
            var a = '<span lang="tr">' + esc(w[1]) + "</span>", b = '<span lang="en">' + esc(w[4]) + "</span>";
            return '<li><a href="#/e/' + w[3] + '"><b class="y">' + esc(dateText(w[0])) + '</b><span class="t">' + (tr ? a : b) + "</span><small>" + (tr ? b : a) + '</small><span class="w" lang="tr">' + IC.pin + esc(w[2]) + "</span></a></li>";
          }).join("") + "</ol></aside>" : "") + "</div></section>";
      }).join("");
      view.innerHTML = '<div class="lec-top"><div><h1>' + esc(s("title")) + '</h1><p class="lede">' + esc(s("lede")) + '</p><p class="meta"><b>' + D.chapters.length + " " + esc(s("parts")) + "</b><span>" + mins(d) + "</span><span>" + esc(s("fast")) + " " + mins(d / 1.5) + '</span></p><p class="lec-go" aria-live="off"><button class="btn cta" type="button" data-play="L*"></button><button class="btn" type="button" data-lecgo="0">' + esc(s("restart")) + '</button></p><p class="note">' + esc(s("tip")) + " " + esc(s("ai")) + '</p></div><div><h2>' + esc(s("chapters")) + '</h2><table class="topic-table"><tbody>' + rows + "</tbody></table></div></div>" + parts;
    }
    function btn(k) { return track(k) ? '<p class="ses-p" aria-live="off"><button class="btn" type="button" data-play="' + k + '">' + IC.play + "<span>" + esc(label(k)) + "</span></button></p>" : ""; }

    function rail(r) {
      var b = document.getElementById("lecNav"); if (!b) return;
      b.hidden = false; b.querySelector("h2").textContent = s("nav");
      b.querySelector("ul").innerHTML = '<li><a href="#/anlatim" data-route="lecture"' + (r.name === "lecture" ? ' aria-current="page"' : "") + "><span>" + esc(s("title")) + '</span><span class="cnt">' + mins(total()) + "</span></a></li>";
      document.getElementById("lecList").innerHTML = r.name === "lecture" ? D.chapters.map(function (c, i) { return '<li><a href="#/anlatim/' + i + '" data-lec="' + i + '" lang="tr"><span>' + i + "</span><span>" + esc(c.title) + "</span></a></li>"; }).join("") : "";
    }
    /* sayfa yeniden çizilmeden önce: uzun anlatım sayfasından çıkılıyorsa yeri sakla, geri tuşu oraya döner */
    function before() {
      if (!view.querySelector(".lec-ch")) return;
      var n = view.querySelector(".ses-on"); left = { h: shown, y: window.pageYOffset, near: !!n && seen(n) };
    }
    /* her sayfa çiziminden sonra: işareti geri koy, gerekirse bölüme kaydır */
    function after(r, nav) {
      var k = r.name === "topic" ? "T" + r.arg : r.name === "overview" ? "T0" : null, link = byLink, n; byLink = false; shown = location.hash;
      if (k && track(k)) view.setAttribute("data-ses", k); else view.removeAttribute("data-ses");
      if (cur) { cur = track(cur.k); light(par, true); }
      sync();
      if (jump) { jump = false; n = node(par); if (n) { bring(n, true); return; } }
      if (!nav || r.name !== "lecture") return;
      if (!link && left && left.h === location.hash) { n = left.near && node(par); if (n) bring(n, true); else window.scrollTo(0, left.y); }
      else if (r.arg) toChapter(r.arg);
    }
    function i18n() {
      bar.setAttribute("aria-label", s("player")); range.setAttribute("aria-label", s("seek"));
      name(doBtn("back"), s("back")); name(doBtn("fwd"), s("fwd")); name(doBtn("close"), s("close"));
    }
    return {
      lecture: lecture, btn: btn, rail: rail, before: before, after: after, i18n: i18n,
      home: function () { return ' <a class="btn" href="#/anlatim">' + IC.play + "<span>" + esc(s("home")) + " · " + mins(total()) + "</span></a>"; }
    };
  };
})();
