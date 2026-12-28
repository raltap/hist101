# -*- coding: utf-8 -*-
"""Konu sayfalarını ve baştan sona anlatımı Gemini ile Türkçe seslendirir.

  python -X utf8 _work/anlatim/ses_uret.py konu            genel bakış + 12 konu -> ses/konu-00.mp3 ...
  python -X utf8 _work/anlatim/ses_uret.py anlatim         anlatim.txt -> ses/anlatim-00.mp3 ...
  python -X utf8 _work/anlatim/ses_uret.py veri            zaman işaretleri + metin -> data/anlatim.js
  ek: --yalniz 01,05   --goster (ses üretmeden okunuşu yazar)   --yeniden <önbellek adı,...>
      --lite (gemini-3.8-flash-lite-tts: ayrı günlük kota)   --eksik (hazır mp3'ü olanı atla)

Anahtar: Windows kullanıcı değişkeni GEMINI_API_KEY (dosyaya ve depoya yazılmaz).
Ses modelleri günde 100 istekle sınırlı (Tier 1): eksik paragraflar üçerli dörderli okutulur, kelime
zamanlarına bakılarak (faster-whisper) ayrılır ve depo dışındaki _ses_onbellek/ klasöründe paragraf
paragraf saklanır; metin değişirse yalnız değişen paragraf yeniden okunur.
"""
import base64, difflib, hashlib, io, json, pathlib, re, subprocess, sys, threading, time, urllib.error, urllib.request, wave
from concurrent.futures import ThreadPoolExecutor
import numpy as np

BURASI = pathlib.Path(__file__).resolve().parent
SITE = BURASI.parent.parent
DEPO = SITE.parent / '_ses_onbellek'
SR = 24000; N = SR // 100; OBEK = 1550; WM = None
MODEL, SES = 'gemini-3.8-flash-tts', 'Sadaltager'
STIL = ('Warm, calm Turkish documentary storyteller who sparks curiosity. Unhurried, natural pace with short pauses '
        'between sentences, gentle emphasis on key words, never theatrical. Flawless standard Istanbul Turkish pronunciation.')

# ---------------------------------------------------------------- okunuş
BIR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz']
ON = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan']
SIRA_EK = {'bir': 'birinci', 'iki': 'ikinci', 'üç': 'üçüncü', 'dört': 'dördüncü', 'beş': 'beşinci', 'altı': 'altıncı', 'yedi': 'yedinci',
           'sekiz': 'sekizinci', 'dokuz': 'dokuzuncu', 'on': 'onuncu', 'yirmi': 'yirminci', 'otuz': 'otuzuncu', 'kırk': 'kırkıncı', 'elli': 'ellinci',
           'altmış': 'altmışıncı', 'yetmiş': 'yetmişinci', 'seksen': 'sekseninci', 'doksan': 'doksanıncı', 'yüz': 'yüzüncü', 'bin': 'bininci'}
ROMA = {'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6, 'VII': 7, 'VIII': 8, 'IX': 9, 'X': 10}


def sayi(n):
    n = int(n)
    if n == 0: return 'sıfır'
    o = []
    for b, ad in ((10**9, 'milyar'), (10**6, 'milyon'), (1000, 'bin')):
        if n >= b:
            k, n = divmod(n, b)
            if not (ad == 'bin' and k == 1): o.append(sayi(k))
            o.append(ad)
    if n >= 100:
        k, n = divmod(n, 100)
        if k > 1: o.append(BIR[k])
        o.append('yüz')
    if n >= 10: o.append(ON[n // 10]); n %= 10
    if n: o.append(BIR[n])
    return ' '.join(o)


def sira(n):
    w = sayi(n).split(); w[-1] = SIRA_EK[w[-1]]
    return ' '.join(w)


def buyut(s):
    return ({'i': 'İ', 'ı': 'I'}.get(s[0], s[0].upper()) + s[1:]) if s else s


# yazıda ayraç ya da aralıkla duran yerlerin söylenişi (kaynakta aynen bulunmalı)
ELLE = {
    '1768-1774 Rus savaşı': "1768 ile 1774 arasındaki Rus savaşı",
    'taşranın güçlü aileleri (ayan), ulema': 'ayan denen güçlü taşra aileleri, ulema',
    'tecdid (yenilenme) olarak': 'tecdid, yani yenilenme olarak',
    'kanun derlemeleri (Düstur)': 'Düstur adlı kanun derlemeleri',
    'Kırım Savaşı (1853-56) bu düzeni': "1853'te başlayıp 1856'da biten Kırım Savaşı bu düzeni",
    "1875-76'da": "1875 ve 1876'da",
    'Fuad (1869) ve Âli Paşa (1871) ölünce': "1869'da Fuad Paşa, 1871'de Âli Paşa ölünce",
    "1873-75'te": "1873 ile 1875 arasında",
    '1894-96 arasında': '1894 ile 1896 arasında',
    "Rusya'da (1905), İran'da (1906) ve Yunanistan'da (1909)": "1905'te Rusya'da, 1906'da İran'da ve 1909'da Yunanistan'da",
    'VI. Mehmed (Vahdettin) vardı': 'VI. Mehmed, yani Vahdettin vardı',
    'VI. Mehmed (Vahdettin) saltanatı': 'VI. Mehmed, yani Vahdettin, saltanatı',
    "1921-1922'de": "1921 ve 1922'de",
    # genel bakış sayfası
    '17. ve 18. yüzyıllarda': 'on yedinci ve on sekizinci yüzyıllarda',
    'askerî (kul), vergi': 'askerî ya da kul, vergi',
    'ulema (din ve hukuk bilginleri) ve başlarında şeyhülislam': 'ulema, yani din ve hukuk bilginleri ile onların başındaki şeyhülislam',
    'cizye (baş vergisi) öderdi': 'cizye, yani baş vergisi öderdi',
    '1768-1923 dönemi, içerideki': '1768 ile 1923 arasındaki dönem, içerideki',
}


def oku(s):
    """Yazılı metni seslendirme motorunun yanılmayacağı biçime çevirir."""
    s = s.replace('\u2019', "'").replace('\u2018', "'").replace('\u201c', '"').replace('\u201d', '"')
    s = re.sub(r'\[\[[^\]|]+\|([^\]]+)\]\]', r'\1', s); s = re.sub(r'\*+', '', s)
    for a, b in ELLE.items(): s = s.replace(a, b)
    s = re.sub(r"(?<![\w'])'([^'\n]{2,60})'(?=[\s.,;:!?)]|$)", r'\1', s).replace('"', '')
    s = re.sub(r'\b([IVX]{1,4})\.\s(?=[A-ZÇĞİÖŞÜ])', lambda m: buyut(sira(ROMA[m[1]])) + ' ' if m[1] in ROMA else m[0], s)

    def cumle_basi(m): return m.string[:m.start()].rstrip()[-1:] in ('', '.', '!', '?')
    s = re.sub(r"(?<![\d.,])(\d+)\.\s(?=(?:yüzyıl|madde|kitap|bölüm))", lambda m: (buyut(sira(m[1])) if cumle_basi(m) else sira(m[1])) + ' ', s)

    def cevir(m):
        w = sayi(m[1].replace('.', ''))
        return (buyut(w) if cumle_basi(m) else w) + (m[2] or '')
    s = re.sub(r"(\d{1,3}(?:\.\d{3})+|\d+)(?:'(\w+))?", cevir, s)
    s = re.sub(r'\s+', ' ', s).strip()
    kalan = re.findall(r'[\d()\[\]/–—%*_#]+|\b[IVX]{2,}\b', s)
    if kalan: raise SystemExit(f'okunuşu belirsiz yer kaldı {kalan}: {s[:160]}')
    return s if s[-1] in '.!?…' else s + '.'


# ---------------------------------------------------------------- üretim
def anahtar():
    import winreg
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, 'Environment') as k:
        return winreg.QueryValueEx(k, 'GEMINI_API_KEY')[0].strip()


def sesi_bul(o):
    if isinstance(o, dict):
        if o.get('type') == 'audio' and o.get('data'): return o['data']
        o = list(o.values())
    if isinstance(o, list):
        for x in o:
            r = sesi_bul(x)
            if r: return r


_kilit, _sonraki = threading.Lock(), [0.0]


def istek(metin):
    g = {'model': MODEL, 'input': [{'type': 'user_input', 'content': [{'type': 'text', 'text': metin, 'annotations': [{'type': 'speech_metadata', 'style': STIL}]}]}],
         'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': [{'voice': SES}]}}
    for d in range(6):
        with _kilit: bekle = max(0, _sonraki[0] - time.time()); _sonraki[0] = time.time() + bekle + 6.5   # dakikada 10 isteğin altında kal
        time.sleep(bekle)
        r = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions', data=json.dumps(g).encode('utf-8'),
                                   headers={'Content-Type': 'application/json', 'x-goog-api-key': ANAHTAR})
        try:
            with urllib.request.urlopen(r, timeout=240) as y: b = sesi_bul(json.loads(y.read()))
            if b: return base64.b64decode(b)
            h = 'yanıtta ses yok'
        except urllib.error.HTTPError as e:
            h = f'HTTP {e.code}: ' + e.read().decode('utf-8', 'replace')[:200]
            if e.code not in (408, 429, 500, 502, 503, 504) or 'per day' in h: raise RuntimeError(h)   # günlük sınır dolduysa bekleme
        except Exception as e: h = str(e)[:120]
        time.sleep(15 if '429' in h else 2 + 2 * d)
    raise RuntimeError(h)


def ad(metin): return hashlib.md5(f'{MODEL}|{SES}|{STIL}|{metin}'.encode('utf-8')).hexdigest()[:16]


def oku_wav(b):
    with wave.open(io.BytesIO(b)) as w:
        assert (w.getframerate(), w.getnchannels(), w.getsampwidth()) == (SR, 1, 2), 'beklenmeyen ses biçimi'
        return np.frombuffer(w.readframes(w.getnframes()), np.int16)


def yaz_wav(f, a):
    t = f.with_suffix('.tmp')
    with wave.open(str(t), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(a.astype(np.int16).tobytes())
    t.replace(f)


def zarf(a):
    n = len(a) // N
    return np.sqrt((a[:n * N].astype(np.float32).reshape(n, N) ** 2).mean(1))


def susmalar(e, esik):
    """Sessiz aralıklar: [(baş, son)] (10 ms'lik dilimler)"""
    z = np.concatenate([[0], (e <= esik).astype(np.int8), [0]]); d = np.diff(z)
    return list(zip(np.flatnonzero(d == 1), np.flatnonzero(d == -1)))


def harfler(t): return re.sub(r'[^a-zçğıöşü]', '', t.replace('İ', 'i').replace('I', 'ı').lower())


def bol(a, P):
    """Tek seste okunan P paragraflarının sınırlarını kelime zamanlarından bulur, sessizliğin ortasından keser."""
    global WM
    if not WM:
        from faster_whisper import WhisperModel
        try: WM = WhisperModel('small', device='cuda', compute_type='int8_float16')
        except Exception: WM = WhisperModel('small', device='cpu', compute_type='int8')
    x = np.interp(np.arange(0, len(a), SR / 16000), np.arange(len(a)), a.astype(np.float32) / 32768).astype(np.float32)
    H, Z = [], []
    for g in WM.transcribe(x, language='tr', beam_size=1, word_timestamps=True)[0]:
        for w in g.words:
            k = harfler(re.sub(r'\d+', lambda m: sayi(m[0]), w.word))
            H.append(k); Z += [w.start + (w.end - w.start) * i / max(1, len(k)) for i in range(len(k))]
    H = ''.join(H); R = [harfler(p) for p in P]; B = difflib.SequenceMatcher(None, ''.join(R), H, autojunk=False).get_matching_blocks()
    e = zarf(a); S = susmalar(e, np.sort(e)[int(len(e) * .95)] * .03); kes = [0]; n = 0
    for r in R[:-1]:
        n += len(r)
        once = [(b.a + b.size, b.b + b.size) for b in B if b.size > 3 and b.a < n]; sonra = [(b.a, b.b) for b in B if b.size > 3 and b.a + b.size > n]
        i, j = once[-1]; t0 = Z[min(len(Z) - 1, max(0, j - max(0, i - n) - 1))]
        i, j = sonra[0]; t1 = Z[min(len(Z) - 1, j + max(0, n - i))]
        aday = [(min(q, t1 * 100 + 90) - max(p, t0 * 100 - 60), p, q) for p, q in S if q > t0 * 100 - 60 and p < t1 * 100 + 90 and q - p >= 25]
        if not aday: raise RuntimeError(f'paragraf sınırı bulunamadı ({t0:.1f}-{t1:.1f} sn)')
        _, p, q = max(aday); kes.append(int((p + q) / 2) * N)
    kes.append(len(a))
    if any(y - x < SR for x, y in zip(kes, kes[1:])): raise RuntimeError('paragraf çok kısa kesildi')
    return [a[x:y] for x, y in zip(kes, kes[1:])]


def hazirla(IS):
    """Eksik paragrafları öbekler hâlinde okutur (istek sayısı günlük sınırlı), her paragrafı ayrı dosyaya yazar."""
    O = []
    for k, _, L in IS:
        o = []
        for im, m in L:
            if (DEPO / f'{ad(m)}.wav').exists():
                if o: O.append((k, o)); o = []
                continue
            if o and sum(map(len, o)) + len(m) > OBEK: O.append((k, o)); o = []
            o.append(m)
        if o: O.append((k, o))
    if not O: return 0
    print(f'{sum(len(o) for _, o in O)} paragraf, {len(O)} istek ({MODEL})', flush=True)

    def uret(x):
        k, o = x; f = DEPO / f'obek-{ad(chr(10).join(o))}.wav'
        try:
            if not f.exists(): yaz_wav(f, oku_wav(istek('\n\n'.join(o))))
            return k, o, f, None
        except Exception as e: return k, o, f, str(e)[:240]
    hata = 0
    with ThreadPoolExecutor(6) as h:
        for k, o, f, e in h.map(uret, O):
            try:
                if e: raise RuntimeError(e)
                a = oku_wav(f.read_bytes())
                for m, p in zip(o, bol(a, o) if len(o) > 1 else [a]): yaz_wav(DEPO / f'{ad(m)}.wav', p)
                print(k, len(o), 'paragraf', f'{len(a) / SR:.0f} sn', flush=True)
            except Exception as e: hata += 1; print('OLMADI', k, str(e)[:240], flush=True)
    return hata


def duzelt(a):
    """Baştaki/sondaki sessizliği kırpar, konuşma düzeyini paragraflar arasında eşitler."""
    e = zarf(a); tepe = np.sort(e)[int(len(e) * .95)]; dolu = np.flatnonzero(e > tepe * .03)
    bas, son = max(0, dolu[0] - 5), min(len(e), dolu[-1] + 14); kon = e[e > tepe * .15]
    a = a[bas * N:son * N].astype(np.float32); a *= min(2600 / np.sqrt((kon ** 2).mean()), 30000 / max(1, np.abs(a).max()))
    n = min(len(a) // 2, SR // 100); r = np.linspace(0, 1, n, endpoint=False); a[:n] *= r; a[-n:] *= r[::-1]
    return a.astype(np.int16), max([q - p for p, q in susmalar(e[bas:son], tepe * .03)] or [0]) / 100


def birlestir(kimlik, baslik, L):
    """L: [(işaret, okunacak metin)] -> ses/<kimlik>.mp3 + zaman işaretleri"""
    sus = lambda sn: np.zeros(int(SR * sn), np.int16); ham = [sus(.3)]; boy = len(ham[0]); isaret = []; uyari = []
    for i, (im, m) in enumerate(L):
        a, en = duzelt(oku_wav((DEPO / f'{ad(m)}.wav').read_bytes())); t = boy / SR; boy += len(a); u = boy / SR
        isaret.append([im, round(t, 2), round(u, 2)]); hiz = len(m) / (u - t)
        if im != 't0' and not 10.5 < hiz < 18 or en > 1.5: uyari.append(f'{im} {ad(m)} hız {hiz:.1f} harf/sn, en uzun sessizlik {en:.2f}')
        blok = i + 1 < len(L) and L[i + 1][0][0] != im[0]; ara = sus(.8 if im == 't0' else 1.0 if blok else .6); ham += [a, ara]; boy += len(ara)
    sure = boy / SR
    (SITE / 'ses').mkdir(exist_ok=True); mf = SITE / 'ses' / f'{kimlik}.mp3'
    p = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-',
                        '-af', 'highpass=f=60,loudnorm=I=-17:TP=-1.5:LRA=9', '-ar', str(SR), '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '48k',
                        '-metadata', f'title={baslik}', '-metadata', 'album=HIST 101 anlatım', str(mf)], input=np.concatenate(ham).tobytes(), capture_output=True)
    if p.returncode: raise RuntimeError(p.stderr.decode('utf8', 'replace')[:300])
    (DEPO / f'{kimlik}.json').write_text(json.dumps({'sure': round(sure, 2), 'p': isaret, 'okunan': [[im, ad(m), m] for im, m in L]}, ensure_ascii=False), encoding='utf-8')
    print(kimlik, f'{sure / 60:.1f} dk', mf.stat().st_size // 1024, 'KB', '| ' + ' ; '.join(uyari) if uyari else '', flush=True)
    return sure


# ---------------------------------------------------------------- kaynaklar
def veri():
    t = (SITE / 'data/hist101.js').read_text(encoding='utf-8')
    return json.JSONDecoder().raw_decode(t[t.index('{', t.index('COURSES.hist101')):])[0]


def konular():
    V = veri(); o = V['overview']; P = [p.strip() for p in re.split(r'\n+', o['story']['tr']) if p.strip()]
    yield 'konu-00', o['title']['tr'], [('t0', o['title']['tr'])] + [(f's{n}', p) for n, p in enumerate(P)]
    for T in V['topics']:
        L = [('t0', T['title']['tr'])]
        for k in ('intro', 'context', 'story'):
            L += [(f'{k[0]}{n}', p.strip()) for n, p in enumerate(x for x in re.split(r'\n+', T.get(k, {}).get('tr', '')) if x.strip())]
        yield f"konu-{T['week']:02d}", T['title']['tr'], L


def bolumler():
    for b in re.split(r'(?m)^# ', (BURASI / 'anlatim.txt').read_text(encoding='utf-8'))[1:]:
        bas, _, g = b.partition('\n'); kid, yil, hafta, baslik = [x.strip() for x in bas.split('|')]
        P = [x.strip() for x in re.split(r'\n\s*\n|\n(?=@)', g) if x.strip()]
        yield {'id': kid, 'span': yil, 'week': int(hafta) if hafta else None, 'title': baslik, 'p': [x for x in P if x[0] != '@'],
               'when': [[y.strip() for y in x[1:].split('|')] for x in P if x[0] == '@']}


def anlatim():
    B = list(bolumler())
    for n, b in enumerate(B):
        ilk = b['title'] if n in (0, len(B) - 1) else f"{buyut(sira(n))} bölüm. {b['title']}"
        yield 'anlatim-' + b['id'][1:], b['title'], [('t0', ilk)] + [(f'p{i}', p) for i, p in enumerate(b['p'])]


def ses_js():
    I = lambda k: json.loads((DEPO / f'{k}.json').read_text(encoding='utf-8'))
    surum = lambda k: hashlib.md5((SITE / 'ses' / f'{k}.mp3').read_bytes()).hexdigest()[:6]   # ses değişince tarayıcı eskisini çalmasın
    kisalt = lambda k: {'f': f'ses/{k}.mp3?v={surum(k)}', 'd': I(k)['sure'], 'm': [[a, t] for a, t, _ in I(k)['p']]}
    o = {'chapters': [dict(b, audio=kisalt('anlatim-' + b['id'][1:])) for b in bolumler()], 'topics': {int(k[5:]): kisalt(k) for k, _, _ in konular()}}
    j = json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    (SITE / 'data/anlatim.js').write_text('/* üretilen dosya: python _work/anlatim/ses_uret.py veri */\nwindow.LECTURE = window.LECTURE || {};\nwindow.LECTURE.hist101 = ' + j + ';\n', encoding='utf-8', newline='\n')
    s = lambda L: sum(x['d'] for x in L) / 60
    print(f"data/anlatim.js: {len(o['chapters'])} bölüm {s([b['audio'] for b in o['chapters']]):.1f} dk, {len(o['topics'])} konu {s(o['topics'].values()):.1f} dk, {len(j) // 1024} KB")


if __name__ == '__main__':
    A = sys.argv[1:]; ne = A[0]
    if '--lite' in A: MODEL = 'gemini-3.8-flash-lite-tts'
    sec = lambda k: A[A.index(k) + 1].split(',') if k in A else []
    if ne == 'veri': ses_js(); raise SystemExit
    IS = [(k, b, [(im, oku(m)) for im, m in L]) for k, b, L in (konular() if ne == 'konu' else anlatim()) if not sec('--yalniz') or k[-2:] in sec('--yalniz')]
    if '--goster' in A:
        for k, b, L in IS:
            for im, m in L: print(k, im, m)
        raise SystemExit
    DEPO.mkdir(exist_ok=True); ANAHTAR = anahtar(); t0 = time.time(); top = 0
    if '--eksik' in A: IS = [x for x in IS if not (SITE / 'ses' / f'{x[0]}.mp3').exists()]
    for y in sec('--yeniden'): (DEPO / f'{y}.wav').unlink(missing_ok=True)
    hata = hazirla(IS)
    for k, b, L in IS:
        try: top += birlestir(k, b, L)
        except Exception as e: hata += 1; print('OLMADI', k, str(e)[:240], flush=True)
    print(f'bitti: {top / 60:.1f} dk ses, {time.time() - t0:.0f} sn sürdü, hata {hata}'); sys.exit(1 if hata else 0)
