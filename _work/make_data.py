# Builds Site/data/hist101.js from events_all.json + course structure below.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
ev = json.load(open(os.path.join(HERE, "events_all.json"), encoding="utf-8"))

topics = [
 {"week": 1, "from": 1683, "to": 1808,
  "title": {"en": "The Ottoman Empire at the dawn of modernity", "tr": "Modernliğin eşiğinde Osmanlı"},
  "intro": {"en": "Where the story starts. A long century of lost wars, a state that had handed power to local notables (ayan) and Janissaries, and a new European order after 1789. Every later reform answers the question these years raised: how can this empire survive?",
            "tr": "Hikâyenin başladığı yer. Kaybedilen savaşlarla geçen uzun bir yüzyıl, gücü ayana ve yeniçeriye kaptırmış bir devlet ve 1789 sonrası yeni bir Avrupa düzeni. Sonraki bütün reformlar bu yılların sorduğu soruya cevaptır: bu imparatorluk nasıl ayakta kalır?"},
  "reading": "Findley, Introduction (1-22)"},
 {"week": 2, "from": 1789, "to": 1826,
  "title": {"en": "Reform and state centralization", "tr": "Reform ve merkezileşme"},
  "intro": {"en": "Selim III tries to build a new army and loses his throne; the ayan force the Sened-i İttifak on Mahmud II. The lesson of these years is the order of reform: first a loyal army, then the power to remove rivals.",
            "tr": "III. Selim yeni bir ordu kurmaya çalışır ve tahtını kaybeder; ayan II. Mahmud'a Sened-i İttifak'ı imzalatır. Bu yılların dersi reformun sırasıdır: önce sadık bir ordu, sonra rakipleri tasfiye edecek güç."},
  "reading": "Findley, The Return Towards Centralization (23-75) · Sened-i İttifak"},
 {"week": 3, "from": 1826, "to": 1839,
  "title": {"en": "State and society: conscription and public health", "tr": "Devlet ve toplum: askerlik ve halk sağlığı"},
  "intro": {"en": "After 1826 the state needs soldiers, so it must count, register and keep alive its subjects: census, conscription, quarantine, medical school. The army pulls the state into people's daily lives.",
            "tr": "1826'dan sonra devletin askere ihtiyacı var; bu yüzden tebaasını saymak, kaydetmek ve hayatta tutmak zorunda: nüfus sayımı, askerlik, karantina, tıbbiye. Ordu, devleti insanların gündelik hayatına sokar."},
  "reading": "Heinzelmann, Cihaddan Vatan Savunmasına (1-73)"},
 {"week": 4, "from": 1838, "to": 1843,
  "title": {"en": "The path to Tanzimat: religion and politics", "tr": "Tanzimat'a giden yol: din ve siyaset"},
  "intro": {"en": "The Gülhane Edict of 1839 promises security of life, honour and property, fair taxes and regular conscription. It presents these reforms not as copying Europe but as a return to the sharia and the old order: reform framed as religious revival.",
            "tr": "1839 Gülhane Hatt-ı Hümayunu can, mal ve namus güvenliği, adil vergi ve düzenli askerlik vaat eder. Bu reformları Avrupa'yı taklit olarak değil, şeriata ve eski düzene dönüş olarak sunar: dini bir canlanma olarak reform."},
  "reading": "Topal, Political Reforms as Religious Revival · Gülhane 1839"},
 {"week": 5, "from": 1839, "to": 1876,
  "title": {"en": "Tanzimat and its discontents", "tr": "Tanzimat ve hoşnutsuzlukları"},
  "intro": {"en": "A new bureaucracy runs the empire while the Crimean War ties it to Europe. The 1856 Reform Edict promises equality to non-Muslims, which angers many Muslims and does not satisfy the Great Powers. Debts grow until the 1875 default.",
            "tr": "Yeni bir bürokrasi imparatorluğu yönetirken Kırım Savaşı onu Avrupa'ya bağlar. 1856 Islahat Fermanı gayrimüslimlere eşitlik vaat eder; bu birçok Müslümanı kızdırır, Büyük Güçleri de tatmin etmez. Borçlar 1875 iflasına kadar büyür."},
  "reading": "Findley, Tanzimat (76-132) · Sadık Rıfat Paşa"},
 {"week": 6, "from": 1856, "to": 1876,
  "title": {"en": "Ottomanism and the question of equality", "tr": "Osmanlıcılık ve eşitlik meselesi"},
  "intro": {"en": "If all subjects are equal, what holds them together? Ottomanism answers: a shared loyalty to the Ottoman state and homeland. The idea has a history of its own and meant different things to statesmen and to critics like Namık Kemal.",
            "tr": "Bütün tebaa eşitse onları bir arada ne tutar? Osmanlıcılığın cevabı: Osmanlı devletine ve vatanına ortak bağlılık. Fikrin kendi tarihi vardır; devlet adamları ile Namık Kemal gibi eleştirmenler için farklı anlamlar taşır."},
  "reading": "Topal, Ottomanism in History and Historiography · Namık Kemal, Mesele-i Müsavat"},
 {"week": 7, "from": 1865, "to": 1878,
  "title": {"en": "The Young Ottomans and the First Constitution", "tr": "Genç Osmanlılar ve Birinci Meşrutiyet"},
  "intro": {"en": "The Young Ottomans attack the Tanzimat bureaucrats in the name of Islam and consultation (meşveret). In 1876 the sultan is deposed, a constitution is declared and a parliament meets, only to be closed by Abdülhamid II in 1878.",
            "tr": "Genç Osmanlılar Tanzimat bürokratlarına İslam ve meşveret adına saldırır. 1876'da padişah tahttan indirilir, Kanun-ı Esasi ilan edilir ve meclis toplanır; ancak II. Abdülhamid 1878'de meclisi kapatır."},
  "reading": "Topal, Sürgünde Muhalefet (Giriş) · Şiviloğlu, The Turkish Revolution · Usul-i Meşveret"},
 {"week": 9, "from": 1876, "to": 1909,
  "title": {"en": "The reign of Abdülhamid II", "tr": "II. Abdülhamid dönemi"},
  "intro": {"en": "After losing the Balkans in 1878, Abdülhamid rules without parliament. He centralizes, builds schools and railways, uses the caliphate and pan-Islamism, and lives under foreign financial control. His own schools produce his opponents.",
            "tr": "1878'de Balkanları kaybettikten sonra Abdülhamid meclissiz yönetir. Merkezileştirir, okul ve demiryolu yapar, hilafeti ve İslamcılığı kullanır, yabancı mali denetim altında yaşar. Kendi okulları kendi muhaliflerini yetiştirir."},
  "reading": "Findley, The Reign of Abdulhamid (133-192)"},
 {"week": 10, "from": 1908, "to": 1918,
  "title": {"en": "1908 Revolution and the road to collapse", "tr": "1908 Devrimi ve çöküşe giden yol"},
  "intro": {"en": "The Committee of Union and Progress restores the constitution in 1908, then loses Libya and the Balkans, seizes power in 1913 and enters the First World War. Ziya Gökalp gives Turkism its programme.",
            "tr": "İttihat ve Terakki 1908'de anayasayı yeniden yürürlüğe koyar; ardından Trablusgarp'ı ve Balkanları kaybeder, 1913'te iktidarı ele geçirir ve Birinci Dünya Savaşı'na girer. Ziya Gökalp Türkçülüğe programını verir."},
  "reading": "Findley, Imperial Demise, National Struggle (192-246) · Ziya Gökalp"},
 {"week": 11, "from": 1839, "to": 1908,
  "title": {"en": "Westernization: social and legal", "tr": "Batılılaşma: toplum ve hukuk"},
  "intro": {"en": "New schools aim to make an orderly, disciplined Ottoman subject; new Nizamiye courts and codes sit beside sharia courts. Satirical press like Teodor Kasap's Diyojen shows how people argued about these changes.",
            "tr": "Yeni okullar düzenli ve disiplinli bir Osmanlı insanı yetiştirmeyi amaçlar; yeni Nizamiye mahkemeleri ve kanunlar şer'iye mahkemelerinin yanında yer alır. Teodor Kasap'ın Diyojen'i gibi mizah basını bu değişimlerin nasıl tartışıldığını gösterir."},
  "reading": "Wigen, Civilizing Emotions (107-125) · Rubin, Nizamiye Courts (1-62) · Teodor Kasap"},
 {"week": 12, "from": 1860, "to": 1914,
  "title": {"en": "Capitalism and moral-economic thought", "tr": "Kapitalizm ve ahlaki-iktisadi düşünce"},
  "intro": {"en": "As the empire joins the world economy, writers ask why it is poor. One answer blames 'laziness' and calls for work discipline; another builds an Ottoman economics. Both turn economic questions into moral ones.",
            "tr": "İmparatorluk dünya ekonomisine eklemlenirken yazarlar neden fakir olduğunu sorar. Bir cevap 'tembelliği' suçlar ve çalışma disiplini ister; bir diğeri Osmanlı iktisat düşüncesini kurar. İkisi de ekonomik soruları ahlaki sorulara çevirir."},
  "reading": "Hafez, Inventing Laziness (1-34) · Kılınçoğlu, Economics and Capitalism"},
 {"week": 13, "from": 1918, "to": 1924,
  "title": {"en": "Towards the Republic", "tr": "Cumhuriyete doğru"},
  "intro": {"en": "Defeat, occupation and the national struggle end the empire. The sultanate is abolished in 1922 and the Republic declared in 1923. The long Ottoman debate about the sultan's power and its critics explains why this ending was thinkable.",
            "tr": "Yenilgi, işgal ve Milli Mücadele imparatorluğu sona erdirir. Saltanat 1922'de kaldırılır, Cumhuriyet 1923'te ilan edilir. Padişahın gücü ve eleştirmenleri üzerine uzun Osmanlı tartışması bu sonun neden düşünülebilir olduğunu açıklar."},
  "reading": "Topal, Cumhurdan Cumhuriyete"},
]

reigns = [
 ["Abdülhamid I", 1774, 1789, "#6d5a8a"], ["Selim III", 1789, 1807, "#9a3b30"], ["Mustafa IV", 1807, 1808, "#55606e"],
 ["Mahmud II", 1808, 1839, "#b07d2b"], ["Abdülmecid", 1839, 1861, "#3e6488"], ["Abdülaziz", 1861, 1876, "#677336"],
 ["Murad V", 1876, 1876.6, "#8a6a4f"], ["Abdülhamid II", 1876.6, 1909, "#6a3a63"], ["Mehmed V", 1909, 1918, "#2f7a72"],
 ["Mehmed VI", 1918, 1922, "#7a5236"],
]

# Era brackets, modeled on the course's own "19th century timeline" slide. level: 1 = nearest the axis.
eras = [
 {"from": 1774, "to": 1923, "lvl": 4, "c": "#b8652b", "s_tr": "ŞARK MESELESİ", "s_en": "EASTERN QUESTION", "en": "THE EASTERN QUESTION: Ottoman security becomes an international problem", "tr": "ŞARK MESELESİ: Osmanlı'nın güvenliği uluslararası sorun olur"},
 {"from": 1839, "to": 1876, "lvl": 3, "c": "#8b1a1a", "en": "TANZIMAT", "tr": "TANZİMAT"},
 {"from": 1878, "to": 1914, "lvl": 3, "c": "#b8652b", "s_tr": "EMPERYALİZM ÇAĞI", "s_en": "AGE OF IMPERIALISM", "en": "IMPERIALISM AND COLONIALISM ON THE RISE", "tr": "EMPERYALİZM VE SÖMÜRGECİLİK YÜKSELİŞTE"},
 {"from": 1808, "to": 1839, "lvl": 2, "c": "#8b1a1a", "s_tr": "II. Mahmud: merkezileşme", "s_en": "Mahmud II: centralization", "en": "Mahmud II: end of the old regime, centralization", "tr": "II. Mahmud: eski düzenin yıkılışı, merkezileşme"},
 {"from": 1856, "to": 1876, "lvl": 2, "c": "#8b1a1a", "s_tr": "Asıl Tanzimat", "s_en": "Proverbial Tanzimat", "en": "Proverbial Tanzimat", "tr": "Asıl Tanzimat"},
 {"from": 1878, "to": 1908, "lvl": 2, "c": "#8b1a1a", "s_tr": "İstibdat", "s_en": "Absolutism", "en": "Hamidian absolutism", "tr": "Hamid istibdadı"},
 {"from": 1908, "to": 1918, "lvl": 2, "c": "#8b1a1a", "s_tr": "İttihatçılar", "s_en": "CUP", "en": "CUP hegemony", "tr": "İttihatçı hakimiyet"},
 {"from": 1789, "to": 1807, "lvl": 1, "c": "#8b1a1a", "s_tr": "Nizam-ı Cedid", "s_en": "New Order", "en": "Nizam-ı Cedid: New Order", "tr": "Nizam-ı Cedid"},
 {"from": 1812, "to": 1826, "lvl": 1, "c": "#8b1a1a", "s_tr": "Ayan tasfiyesi", "s_en": "De-ayanization", "en": "De-ayanization", "tr": "Ayanın tasfiyesi"},
 {"from": 1821, "to": 1829, "lvl": 2.6, "c": "#2f4fd0", "s_tr": "Yunan isyanı", "s_en": "Greek war", "en": "Greek War of Independence", "tr": "Yunan Bağımsızlık Savaşı"},
 {"from": 1861, "to": 1871, "lvl": 1, "c": "#8b1a1a", "s_tr": "Âli–Fuad", "s_en": "Âli–Fuad", "en": "Âli and Fuad Paşa government", "tr": "Âli ve Fuad Paşa hükümeti"},
 {"from": 1873, "to": 1878, "lvl": 1, "c": "#2f4fd0", "s_tr": "Kriz", "s_en": "Crisis", "en": "Financial crisis and Balkan crisis", "tr": "Mali kriz ve Balkan krizi"},
 {"from": 1908, "to": 1909, "lvl": 1, "c": "#2e8b3e", "s_tr": "Özgürlük", "s_en": "Liberty", "en": "Brief period of liberties", "tr": "Kısa özgürlük dönemi"},
 {"from": 1919, "to": 1923, "lvl": 1, "c": "#d42020", "s_tr": "Milli Mücadele", "s_en": "Natl. struggle", "en": "National struggle", "tr": "Milli Mücadele"},
]
# Brackets under the reign bands (bottom side of the slide).
lows = [
 {"from": 1811, "to": 1841, "c": "#d42020", "s_tr": "Mehmed Ali krizi", "s_en": "Mehmed Ali crisis", "en": "Rise of Mehmed Ali in Egypt and the crisis it unfolds", "tr": "Mısır'da Mehmed Ali'nin yükselişi ve krizi"},
 {"from": 1812, "to": 1819, "c": "#2e8b3e", "s_tr": "Veba", "s_en": "Plague", "en": "Plague epidemic", "tr": "Veba salgını"},
 {"from": 1853, "to": 1856, "c": "#2f4fd0", "s_tr": "Kırım", "s_en": "Crimea", "en": "Crimean War", "tr": "Kırım Savaşı"},
 {"from": 1912, "to": 1918, "c": "#d42020", "s_tr": "Savaşlar", "s_en": "Wars", "en": "Balkan Wars and World War I", "tr": "Balkan Savaşları ve I. Dünya Savaşı"},
]

threads = {
 "army":    {"c": "#c0392b", "dash": "",      "en": "Army first",               "tr": "Önce ordu",            "d_en": "Military reform as survival: the army comes first, and taxes, schools and offices follow to pay and staff it.", "d_tr": "Hayatta kalma yolu olarak askeri reform: önce ordu gelir; vergi, okul ve büro onu beslemek için arkadan gelir."},
 "center":  {"c": "#1f5fa8", "dash": "8 5",   "en": "Centralization",           "tr": "Merkezileşme",         "d_en": "The state against ayan, Janissaries and local power-holders; the rise of bureaucracy.", "d_tr": "Devletin ayana, yeniçeriye ve yerel güçlere karşı mücadelesi; bürokrasinin yükselişi."},
 "faith":   {"c": "#2e8b3e", "dash": "2 4",   "en": "Religion and legitimacy",  "tr": "Din ve meşruiyet",     "d_en": "Reform presented as restoring the sharia and the old order.", "d_tr": "Reformun şeriatı ve eski düzeni yeniden kurmak olarak sunulması."},
 "equal":   {"c": "#d08c00", "dash": "12 4 2 4", "en": "Equality and Ottomanism", "tr": "Eşitlik ve Osmanlıcılık", "d_en": "Non-Muslims, citizenship and Great-Power pressure.", "d_tr": "Gayrimüslimler, vatandaşlık ve Büyük Güç baskısı."},
 "consult": {"c": "#7d3c98", "dash": "1 3",   "en": "Consultation and constitution", "tr": "Meşveret ve anayasa", "d_en": "Opposition, consultation and constitutionalism: limiting the sultan.", "d_tr": "Muhalefet, meşveret ve anayasacılık: padişahın gücünü sınırlamak."},
 "money":   {"c": "#5b5b5b", "dash": "6 3",   "en": "Economy and debt",          "tr": "Ekonomi ve borç",      "d_en": "Trade treaties, loans, default, capitalism and the 'laziness' debate.", "d_tr": "Ticaret antlaşmaları, borçlar, iflas, kapitalizm ve 'tembellik' tartışması."},
 "nation":  {"c": "#b03a7a", "dash": "10 3 3 3", "en": "Nationalism",           "tr": "Milliyetçilik",        "d_en": "Balkan revolts, separation, Turkism and Gökalp.", "d_tr": "Balkan isyanları, ayrılıkçılık, Türkçülük ve Gökalp."},
 "society": {"c": "#0f8a8a", "dash": "4 2",   "en": "Society and law",           "tr": "Toplum ve hukuk",      "d_en": "Schools, courts, codes, manners and the press.", "d_tr": "Okullar, mahkemeler, kanunlar, adap ve basın."},
}

# merge narrative "Genel" texts if present
import glob
overview = None
byid = {e["id"]: e for e in ev}
tbyw = {str(tp["week"]): tp for tp in topics}
for gp in sorted(glob.glob(os.path.join(HERE, "genel_*.json"))):
    g = json.load(open(gp, encoding="utf-8"))
    for w, v in (g.get("topics") or {}).items():
        if w in tbyw:
            for k in ("story", "context"):
                if v.get(k): tbyw[w][k] = v[k]
    for i, v in (g.get("events") or {}).items():
        if i in byid and v.get("detail"): byid[i]["detail"] = v["detail"]
    if g.get("overview"): overview = g["overview"]

course = {"id": "hist101", "code": "HIST 101", "endMark": 1923,
          "title": {"en": "History of Modern Turkey I", "tr": "Modern Türkiye Tarihi I"},
          "span": [1768, 1925], "topics": topics, "reigns": reigns, "eras": eras, "lows": lows,
          "threads": threads, "events": ev, "overview": overview}
import sys; sys.path.insert(0, HERE)
from apply_audit import apply as _apply_audit
print("audit fields applied:", _apply_audit(course))
import apply_lectures as _lec
print("lecture fields applied:", _lec.apply(course))
print("v2 (tours, decisions):", _lec.write_v2(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data", "v2.js")))
out = os.path.join(HERE, "..", "data", "hist101.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("/* Generated by _work/make_data.py. Edit events_all.json or make_data.py, then rerun. */\n")
    f.write("window.COURSES = window.COURSES || {};\nwindow.COURSES.hist101 = ")
    json.dump(course, f, ensure_ascii=False)
    f.write(";\n")
print("events", len(ev), "->", os.path.normpath(out), os.path.getsize(out) // 1024, "KB")
