# HIST 101 · History of Modern Turkey I: chronology study site

A study site for the HIST 101 syllabus, covering 1768 to 1923.

- **Timeline:** the home page is a timeline that you can zoom and hide. Click an event and arrows show what led to it and what it led to.
- **Event pages:** each event explains "Why then?", what it changed, and how it can come up in the exam.
- **Topics:** the left-hand menu lists the syllabus topics (weeks). It also links to the Sultans and Threads infographics and a page with all events.
- **3D version (`v2/`):** the same content as a space-time model of the empire. The map lies flat and time rises; each territory is as tall as the years it stayed Ottoman. Four modes: explore, story, dig (find the causes) and decide.
- **Languages:** TR/EN switch.
- **Scope switch:** *Course scope* shows only the core events for the exam. *General* adds context events and extra detail.

## Running it

- **Locally:** double-click `index.html`. No server is needed.
- **Publishing:** push this folder to a GitHub repository. Then turn on **Settings → Pages → Deploy from branch**, branch `main`, folder `/root`.

## How it works

| File | What it is |
|---|---|
| `index.html`, `css/style.css`, `js/app.js` | The site itself (plain HTML/CSS/JS, no build step) |
| `data/hist101.js` | Generated data: events, topics, sultans, eras, threads |
| `_work/events_all.json` | Event content (TR/EN), the main source of truth |
| `_work/make_data.py` | Generates `data/hist101.js` from `events_all.json`, with topic intros, eras and sultans |

To change content, edit `_work/events_all.json` or `_work/make_data.py`, then run:

```
python _work/make_data.py
```

The 3D version is built from `_work/v2src/` (three.js, bundled with esbuild):

```
cd _work/v2src
npm install
npm run build
```

Its territories come from Natural Earth provinces (public domain) and are approximate; `geo.py` lists which province belonged to which territory and when.

To add a new course (for example HIST 102), create `data/hist102.js` in the same format (`window.COURSES.hist102 = {...}`).

## Sources and notes

- **Course materials:** the syllabus, the course slides and the "19th century timeline" slide, which the timeline's era brackets are based on.
- **Lectures:** the texts were compared with the 2025 lectures of the course and revised where the framing differed. They are rewritten as general explanation, with no quotations; `_work/lectures/` holds the revised texts. Some older entries also used lecture transcripts from a previous year.
- **General knowledge:** some events are written from general historical knowledge. These are marked `general` in `sources` (visible in General mode).
- **Copyright:** the site contains no copyrighted readings or slides, only summaries and explanations.
- **Progress:** "read" marks are stored only in the user's own browser.

## HIST 102 (2. dönem)
- Veri: `_work/hist102/events_*.json`, `topics_*.json`, `overview_A.json` → `python _work/make_data102.py` → `data/hist102.js`.
- Dönem seçimi: sol menüdeki "1. Dönem / 2. Dönem" düğmeleri ya da `?c=hist102` adres parametresi. Sayfa sadece seçili dönemin verisini yükler.
- Yeni bir ders eklemek: `data/<id>.js` üret, `index.html` içindeki `HIST_COURSES` listesine ve sol menüdeki dönem düğmelerine ekle.
