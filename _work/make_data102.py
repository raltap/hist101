# Builds Site/data/hist102.js from events_*.json / topics_*.json / overview_A.json in the HIST 102 _work folder.
import json, os, glob
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "hist102")
SRC = os.path.normpath(SRC)

def T(tr, en): return {"tr": tr, "en": en}
topics = [
 {"week": 1, "from": 1900, "to": 2002, "title": T("İmparatorluktan cumhuriyete: genel bakış", "From empire to republic: an overview")},
 {"week": 2, "from": 1908, "to": 1914, "title": T("Hürriyet mi imparatorluk mu? Osmanlıcılıktan Türkçülüğe", "Liberty or empire? From Ottomanism to Turkism")},
 {"week": 3, "from": 1912, "to": 1918, "title": T("On Yıl Savaşı ve Birinci Dünya Savaşı", "The Ten Years' War and World War I")},
 {"week": 4, "from": 1915, "to": 1922, "title": T("Çanakkale'den Milli Mücadele'ye", "From Gallipoli to the National Struggle")},
 {"week": 5, "from": 1919, "to": 1924, "title": T("Erken ve hızlı: Milli Mücadele ve Cumhuriyet", "Early and quick: the National Struggle and the Republic")},
 {"week": 6, "from": 1924, "to": 1938, "title": T("1925–27 krizi ve tek parti devleti", "The 1925–27 crisis and the One Party state")},
 {"week": 7, "from": 1928, "to": 1938, "title": T("Resmî ideoloji ve kültür devrimi", "Official ideology and the cultural revolution")},
 {"week": 8, "from": 1929, "to": 1939, "title": T("1930'larda toplum ve dünyadaki Türkiye", "Society in the 1930s; Turkey in the world")},
 {"week": 9, "from": 1939, "to": 1945, "title": T("İkinci Dünya Savaşı: tarafsızlık ve gündelik hayat", "World War II: neutrality and everyday life")},
 {"week": 10, "from": 1945, "to": 1960, "title": T("Çok partiye geçiş ve Demokrat Parti", "Multi-party transition and the Democrat Party")},
 {"week": 11, "from": 1947, "to": 1960, "title": T("Amerikan varlığı: 1950'lerde dış politika ve kültür", "The American presence in the 1950s")},
 {"week": 12, "from": 1960, "to": 1997, "title": T("Darbeler ve askerî vesayet", "Coups and military tutelage")},
 {"week": 13, "from": 1960, "to": 1983, "title": T("Sol, sağ ve sokak: 1960–80", "Left, right and the street: 1960–80")},
 {"week": 14, "from": 1983, "to": 2002, "title": T("Merkez sağ, siyasal İslam ve Avrupa", "The centre-right, political Islam and Europe")},
]
reading = {1: "Zürcher, TAMH Introduction", 2: "Zürcher ch. 5, 7, 8; Findley ch. 2–3", 3: "Findley ch. 4", 4: "Zürcher ch. 9; Findley ch. 4",
           5: "Zürcher ch. 9; Findley ch. 4", 6: "Zürcher ch. 10–11", 7: "Zürcher ch. 11; Findley ch. 5", 8: "Zürcher ch. 11", 9: "Zürcher ch. 11–12",
           10: "Zürcher ch. 12–13", 11: "Zürcher ch. 13", 12: "Zürcher ch. 14–15", 13: "Zürcher ch. 14–15", 14: "Zürcher ch. 15–16; Findley ch. 6–7"}
for tp in topics: tp["reading"] = reading[tp["week"]]

# Heads of state (bands under the axis)
reigns = [
 ["Abdülhamid II", 1900, 1909, "#6a3a63"], ["Mehmed V", 1909, 1918, "#2f7a72"], ["Mehmed VI", 1918, 1922.9, "#7a5236"],
 ["Atatürk", 1923, 1938.9, "#9a3b30"], ["İnönü", 1938.9, 1950.4, "#3e6488"], ["Bayar", 1950.4, 1960.4, "#b07d2b"],
 ["Gürsel", 1960.4, 1966.2, "#55606e"], ["Sunay", 1966.2, 1973.3, "#677336"], ["Korutürk", 1973.3, 1980.3, "#8a6a4f"],
 ["Çağlayangil (v.)", 1980.3, 1980.7, "#999188"], ["Evren", 1980.7, 1989.9, "#6d5a8a"], ["Özal", 1989.9, 1993.3, "#2f7a72"],
 ["Demirel", 1993.4, 2000.4, "#b8652b"], ["Sezer", 2000.4, 2003, "#3e6488"],
]
eras = [
 {"from": 1912, "to": 1922, "lvl": 4, "c": "#b8652b", "s_tr": "ON YIL SAVAŞI", "s_en": "TEN YEARS' WAR", "en": "THE TEN YEARS' WAR: Balkan Wars, World War I, National Struggle", "tr": "ON YIL SAVAŞI: Balkan Savaşları, I. Dünya Savaşı, Milli Mücadele"},
 {"from": 1947, "to": 1991, "lvl": 4, "c": "#2f4fd0", "s_tr": "SOĞUK SAVAŞ", "s_en": "COLD WAR", "en": "THE COLD WAR", "tr": "SOĞUK SAVAŞ"},
 {"from": 1908, "to": 1918, "lvl": 3, "c": "#8b1a1a", "s_tr": "II. Meşrutiyet", "s_en": "Second Constitution", "en": "Second Constitutional Period", "tr": "İkinci Meşrutiyet"},
 {"from": 1923, "to": 1946, "lvl": 3, "c": "#8b1a1a", "s_tr": "TEK PARTİ", "s_en": "ONE PARTY", "en": "THE ONE PARTY REGIME", "tr": "TEK PARTİ DÖNEMİ"},
 {"from": 1946, "to": 2002, "lvl": 3, "c": "#8b1a1a", "s_tr": "ÇOK PARTİLİ DÖNEM", "s_en": "MULTI-PARTY ERA", "en": "THE MULTI-PARTY ERA (with army interventions)", "tr": "ÇOK PARTİLİ DÖNEM (askerî müdahalelerle)"},
 {"from": 1913, "to": 1918, "lvl": 2, "c": "#8b1a1a", "s_tr": "İttihatçı diktatörlük", "s_en": "CUP dictatorship", "en": "CUP dictatorship", "tr": "İttihatçı diktatörlük"},
 {"from": 1924, "to": 1938, "lvl": 2, "c": "#d42020", "s_tr": "Kemalist inkılaplar", "s_en": "Kemalist reforms", "en": "Kemalist reforms from above", "tr": "Yukarıdan Kemalist inkılaplar"},
 {"from": 1950, "to": 1960, "lvl": 2, "c": "#2e8b3e", "s_tr": "DP iktidarı", "s_en": "DP rule", "en": "Democrat Party in power", "tr": "Demokrat Parti iktidarı"},
 {"from": 1960, "to": 1997, "lvl": 2, "c": "#b8652b", "s_tr": "Askerî vesayet", "s_en": "Military tutelage", "en": "Military tutelage: 1960, 1971, 1980, 1997", "tr": "Askerî vesayet: 1960, 1971, 1980, 1997"},
 {"from": 1919, "to": 1922, "lvl": 1, "c": "#d42020", "s_tr": "Milli Mücadele", "s_en": "Natl. struggle", "en": "National Struggle", "tr": "Milli Mücadele"},
 {"from": 1925, "to": 1927, "lvl": 1, "c": "#2f4fd0", "s_tr": "Kriz", "s_en": "Crisis", "en": "The 1925–27 crisis", "tr": "1925–27 krizi"},
 {"from": 1983, "to": 1993, "lvl": 1, "c": "#2e8b3e", "s_tr": "Özal yılları", "s_en": "Özal years", "en": "The Özal years", "tr": "Özal yılları"},
]
lows = [
 {"from": 1914, "to": 1918, "c": "#d42020", "s_tr": "I. Dünya Savaşı", "s_en": "World War I", "en": "World War I", "tr": "I. Dünya Savaşı"},
 {"from": 1929, "to": 1933, "c": "#2f4fd0", "s_tr": "Buhran", "s_en": "Depression", "en": "The Great Depression", "tr": "Büyük Buhran"},
 {"from": 1939, "to": 1945, "c": "#d42020", "s_tr": "II. Dünya Savaşı", "s_en": "World War II", "en": "World War II", "tr": "II. Dünya Savaşı"},
 {"from": 1968, "to": 1980, "c": "#2e8b3e", "s_tr": "Sokak şiddeti", "s_en": "Street violence", "en": "Left–right street violence", "tr": "Sol–sağ sokak şiddeti"},
]
threads = {
 "army":    {"c": "#c0392b", "dash": "",         "en": "Army and politics",       "tr": "Ordu ve siyaset",       "d_en": "The officer corps as a political actor: from the CUP to coups and tutelage.", "d_tr": "Siyasi bir aktör olarak subaylar: İttihatçılardan darbelere ve vesayete."},
 "nation":  {"c": "#b03a7a", "dash": "10 3 3 3", "en": "Nation and identity",     "tr": "Ulus ve kimlik",        "d_en": "Ottomanism → Turkism → Turkish nationalism; minorities and the Kurdish question.", "d_tr": "Osmanlıcılık → Türkçülük → Türk milliyetçiliği; azınlıklar ve Kürt meselesi."},
 "secular": {"c": "#2e8b3e", "dash": "2 4",      "en": "Religion and secularism", "tr": "Din ve laiklik",        "d_en": "Caliphate, laiklik, reforms, and the return of religion to politics.", "d_tr": "Hilafet, laiklik, inkılaplar ve dinin siyasete dönüşü."},
 "democ":   {"c": "#7d3c98", "dash": "1 3",      "en": "Democracy and opposition", "tr": "Demokrasi ve muhalefet", "d_en": "Parliaments, parties, elections; the single party and multi-party politics.", "d_tr": "Meclisler, partiler, seçimler; tek parti ve çok partili siyaset."},
 "econ":    {"c": "#5b5b5b", "dash": "6 3",      "en": "Economy",                 "tr": "Ekonomi",               "d_en": "Statism, crises, planning and liberalization.", "d_tr": "Devletçilik, krizler, planlama ve liberalleşme."},
 "world":   {"c": "#1f5fa8", "dash": "8 5",      "en": "Foreign policy and war",  "tr": "Dış politika ve savaş", "d_en": "Great Powers, wars, neutrality, NATO, Cyprus and the EU.", "d_tr": "Büyük Güçler, savaşlar, tarafsızlık, NATO, Kıbrıs ve AB."},
 "culture": {"c": "#d08c00", "dash": "12 4 2 4", "en": "Culture from above",      "tr": "Yukarıdan kültür",      "d_en": "History thesis, language and alphabet, People's Houses, Village Institutes.", "d_tr": "Tarih tezi, dil ve alfabe, Halkevleri, Köy Enstitüleri."},
 "daily":   {"c": "#0f8a8a", "dash": "4 2",      "en": "Society and daily life",  "tr": "Toplum ve gündelik hayat", "d_en": "Women, villages, cities, migration and street violence.", "d_tr": "Kadınlar, köyler, şehirler, göç ve sokak şiddeti."},
}
ui = {
 "tr": {"courseTitle": "Modern Türkiye Tarihi II", "homeTitle": "1900'den 2002'ye: imparatorluktan cumhuriyete, tek partiden çok partiye",
        "homeLede": "Yukarıdaki şerit 2. dönemin bütün kronolojisi. Her olay bir öncekinin cevabı, bir sonrakinin sebebi: neden o zaman oldu, neye bağlıydı, neye yol açtı?",
        "sultans": "Devlet başkanları", "sultansTitle": "Padişahlar ve cumhurbaşkanları", "sultansLede": "Her şerit bir devlet başkanının dönemi. Çizgiler o dönemdeki olaylar; üzerine gel ya da tıkla.",
        "reignOf": "Devlet başkanı", "overviewNav": "1900: dünya ve Osmanlı", "overviewCta": "Önce bunu oku: 1900'de dünya ve Osmanlı"},
 "en": {"courseTitle": "History of Modern Turkey II", "homeTitle": "1900 to 2002: from empire to republic, from one party to many",
        "homeLede": "The strip above is the whole chronology of the second term. Each event answers the one before and causes the one after: why then, what did it depend on, what did it lead to?",
        "sultans": "Heads of state", "sultansTitle": "Sultans and presidents", "sultansLede": "Each bar is one head of state's term. The pins are events in that term; hover or click them.",
        "reignOf": "Head of state", "overviewNav": "1900: the world and the empire", "overviewCta": "Start here: the world and the Ottoman Empire in 1900"},
}

ALIAS = {"1945-soviet-demands-straits": "1945-soviet-demands"}
ev, seen = [], set()
for p in sorted(glob.glob(os.path.join(SRC, "events_*.json"))):
    for e in json.load(open(p, encoding="utf-8")):
        e["id"] = ALIAS.get(e["id"], e["id"])
        for k in ("caused_by", "led_to"): e[k] = [ALIAS.get(i, i) for i in e.get(k, [])]
        e["link_notes"] = {ALIAS.get(k, k): v for k, v in (e.get("link_notes") or {}).items()}
        if e["id"] in seen: continue
        seen.add(e["id"]); ev.append(e)
ids = {e["id"] for e in ev}
for e in ev:
    e["caused_by"] = [i for i in e.get("caused_by", []) if i in ids and i != e["id"]]
    e["led_to"] = [i for i in e.get("led_to", []) if i in ids and i != e["id"]]
    e["link_notes"] = {k: v for k, v in (e.get("link_notes") or {}).items() if k in ids}
    if e["id"].startswith("concept-"): e["concept"] = True
ev.sort(key=lambda e: (e["year"], e["id"]))
tw = {str(tp["week"]): tp for tp in topics}
for p in sorted(glob.glob(os.path.join(SRC, "topics_*.json"))):
    for w, v in json.load(open(p, encoding="utf-8")).items():
        if w in tw:
            for k in ("context", "story", "intro"):
                if v.get(k): tw[w][k] = v[k]
for tp in topics: tp.setdefault("intro", T("", ""))
overview = None
op = os.path.join(SRC, "overview_A.json")
if os.path.exists(op): overview = json.load(open(op, encoding="utf-8")); overview["year"] = 1900

course = {"id": "hist102", "code": "HIST 102", "title": T("Modern Türkiye Tarihi II", "History of Modern Turkey II"),
          "span": [1898, 2004], "topics": topics, "reigns": reigns, "eras": eras, "lows": lows, "threads": threads,
          "events": ev, "overview": overview, "ui": ui}
import sys; sys.path.insert(0, HERE)
from apply_audit import apply as _apply_audit
print("audit fields applied:", _apply_audit(course))
out = os.path.join(HERE, "..", "data", "hist102.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("/* Generated by _work/make_data102.py. */\nwindow.COURSES = window.COURSES || {};\nwindow.COURSES.hist102 = ")
    json.dump(course, f, ensure_ascii=False); f.write(";\n")
print("events", len(ev), "->", os.path.normpath(out), os.path.getsize(out) // 1024, "KB")
