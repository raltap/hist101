# -*- coding: utf-8 -*-
"""Bitmiş mp3'leri yazıya döker (faster-whisper, yerel) ve her paragrafı okunması gereken metinle karşılaştırır.
Böylece eksik/fazla okunan cümle, yanlış yerden kesilen paragraf ve kaymış zaman işareti birlikte yakalanır.
Şüpheli paragraf, kendi kaydından daha dikkatli ayarla ikinci kez dinlenir; yalnız yine tutmayan "BAK" diye yazılır.

  python -X utf8 _work/anlatim/ses_denetle.py konu | anlatim   [01 02 ...]
"""
import difflib, json, re, sys, time
from ses_uret import DEPO, SITE, harfler, sayi
from faster_whisper import BatchedInferencePipeline, WhisperModel

tur, sec = sys.argv[1], sys.argv[2:]; t0 = time.time(); kotu = n = ikinci = 0
M = WhisperModel('small', device='cuda', compute_type='int8_float16'); T = BatchedInferencePipeline(M)


def olc(metin, W):
    """Yazıya dökücü sayıyı rakamla yazar: ikisini de harfe çevirip karşılaştırır -> benzerlik, en uzun eksik, en uzun fazla"""
    H = harfler(''.join(re.sub(r'\d+(?:\.\d{3})*', lambda x: sayi(x[0].replace('.', '')), w) for w in W)); s = difflib.SequenceMatcher(None, harfler(metin), H, autojunk=False)
    F = [((i2 - i1), (j2 - j1)) for o, i1, i2, j1, j2 in s.get_opcodes() if o != 'equal']
    return s.ratio(), max([a - b for a, b in F if a - b > 8] or [0]), max([b - a for a, b in F if b - a > 8] or [0])


for j in sorted(DEPO.glob(f'{tur}-??.json')):
    if sec and j.stem[-2:] not in sec: continue
    I = json.loads(j.read_text(encoding='utf-8')); t = time.time(); en = []
    W = [w for g in T.transcribe(str(SITE / 'ses' / f'{j.stem}.mp3'), language='tr', beam_size=1, batch_size=8, word_timestamps=True)[0] for w in g.words]
    for (im, bas, son), (_, a, m) in zip(I['p'], I['okunan']):
        D = [w.word for w in W if bas - .15 <= (w.start + w.end) / 2 <= son + .15]; n += 1
        kabul = lambda o: o[0] >= .75 if im == 't0' else o[0] >= .9 and max(o[1:]) <= 14
        o = olc(m, D)
        if not kabul(o):
            ikinci += 1; D = [w.word for g in M.transcribe(str(DEPO / f'{a}.wav'), language='tr', beam_size=5, word_timestamps=True, condition_on_previous_text=False)[0] for w in g.words]; o = olc(m, D)
        en.append(o[0])
        if not kabul(o): kotu += 1; print('BAK', j.stem, im, a, f'benzerlik {o[0]:.2f} eksik {o[1]} fazla {o[2]}\n   metin  :', m, '\n   duyulan:', ' '.join(x.strip() for x in D), flush=True)
    print(j.stem, f"{I['sure'] / 60:.1f} dk, {len(en)} paragraf, en düşük {min(en):.2f}, ortalama {sum(en) / len(en):.3f}, {time.time() - t:.0f} sn", flush=True)
print(f'{n} paragraf, ikinci kez dinlenen {ikinci}, bakılacak {kotu}, {time.time() - t0:.0f} sn')
