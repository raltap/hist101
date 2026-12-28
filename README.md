# HIST 101 · History of Modern Turkey I: chronology study site

A study site for the HIST 101 syllabus, covering 1768 to 1923.

- **Timeline:** the home page is a timeline that you can zoom and hide. Click an event and arrows show what led to it and what it led to.
- **Event pages:** each event explains "Why then?", what it changed, and how it can come up in the exam.
- **Topics:** the left-hand menu lists the syllabus topics (weeks). It also links to the Sultans and Threads infographics and a page with all events.
- **Audio lecture (Turkish):** *Baştan sona konu anlatımı* in the left-hand menu tells the whole term as one story in 14 chapters. Listen or read along; each chapter lists when, what and where, with the English names. Topic pages and the 1768 overview have a listen button too.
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
| `js/ses.js`, `css/anlatim.css` | Audio player, listen buttons and the `#/anlatim` page. If they do not load, the site works without audio |
| `data/anlatim.js`, `ses/*.mp3` | Generated: lecture text, paragraph time marks and the recordings |
| `_work/anlatim/anlatim.txt` | Lecture text, the source for the two rows above |
| `_work/events_all.json` | Event content (TR/EN), the main source of truth |
| `_work/make_data.py` | Generates `data/hist101.js` from `events_all.json`, with topic intros, eras and sultans |

To change content, edit `_work/events_all.json` or `_work/make_data.py`, then run:

```
python _work/make_data.py
```

The audio is made with Gemini text-to-speech. It needs `GEMINI_API_KEY` in the Windows user environment (the key is never written to a file), ffmpeg, numpy and faster-whisper:

```
python -X utf8 _work/anlatim/ses_uret.py konu --yalniz 01,02,03,04,05,06,07,09,10,11,12
python -X utf8 _work/anlatim/ses_uret.py konu --yalniz 00,13 --lite   # overview and week 13
python -X utf8 _work/anlatim/ses_uret.py anlatim --lite               # the 14 lecture chapters
python -X utf8 _work/anlatim/ses_uret.py veri                         # writes data/anlatim.js; then bump ?v= in index.html
python -X utf8 _work/anlatim/ses_denetle.py anlatim                   # transcribes the mp3s locally, compares them with the text
```

Paragraphs are cached outside the repository, so only changed paragraphs are recorded again. Each TTS model allows 100 requests a day; `--lite` switches from `gemini-3.8-flash-tts` to `gemini-3.8-flash-lite-tts`. Keep the split above, because the cache is per model.

The 3D version (`v2/`) is kept in the repository but not linked from the site for now (`HAS3D` in `js/app.js`). It is built from `_work/v2src/` (three.js, bundled with esbuild):

```
cd _work/v2src
npm install
npm run build
```

Its territories come from Natural Earth provinces (public domain) and are approximate; `geo.py` lists which province belonged to which territory and when.

## Sources and notes

- **Course materials:** the syllabus, the course slides and the "19th century timeline" slide, which the timeline's era brackets are based on.
- **Lectures:** the texts were compared with the 2025 lectures of the course and revised where the framing differed. They are rewritten as general explanation, with no quotations; `_work/lectures/` holds the revised texts. Some older entries also used lecture transcripts from a previous year.
- **Audio lecture:** the text was written from the topic and event pages of this site, and the voice is AI-generated. It is not a recording of the course.
- **General knowledge:** some events are written from general historical knowledge. These are marked `general` in `sources` (visible in General mode).
- **Copyright:** the site contains no copyrighted readings or slides, only summaries and explanations.
- **Progress:** "read" marks are stored only in the user's own browser.
