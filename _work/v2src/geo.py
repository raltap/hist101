# Builds src/geo.json: Ottoman territory pieces (from Natural Earth admin-1, public domain) in an equal-area projection.
# Each piece lists the intervals when it was under Ottoman sovereignty and the kind of rule in each phase:
#   D direct rule, A autonomous or vassal, O occupied or run by others while still Ottoman on paper
import json, math, sys
import shapely
from shapely.geometry import shape, box, Polygon, MultiPolygon, LineString, mapping
from shapely.ops import unary_union, transform
G='geo/adm1.geojson'; NE='D:/VideoProjeler/Ortak/geo/'
F=json.load(open(G,encoding='utf-8'))['features']
X0,X1,Y0,Y1=-30.5,24.5,-27.5,17.5
LAT0,LON0=math.radians(36),math.radians(29); R=63.71   # 1 unit = 100 km
def proj(lon,lat,z=None):
    import numpy as np
    lo=np.radians(lon); la=np.radians(lat)
    k=np.sqrt(2/(1+math.sin(LAT0)*np.sin(la)+math.cos(LAT0)*np.cos(la)*np.cos(lo-LON0)))
    return R*k*np.cos(la)*np.sin(lo-LON0), R*k*(math.cos(LAT0)*np.sin(la)-math.sin(LAT0)*np.cos(la)*np.cos(lo-LON0))
idx=[]
for f in F:
    p=f['properties']
    if f['geometry'] is None: continue
    idx.append((p['admin'],p.get('iso_3166_2') or '',p.get('name') or '',shape(f['geometry'])))
def adm(country,codes=None,names=None,cond=None):
    out=[g for a,i,n,g in idx if a==country and (codes is None or i.split('-')[-1] in codes) and (names is None or n in names) and (cond is None or cond(g))]
    assert out,(country,codes,names)
    return unary_union([g.buffer(0) for g in out])
def ro(*c): return adm('Romania',codes=c)
def tr(*n): return adm('Turkey',names=n)
def clip(g,*poly): return g.intersection(Polygon(poly) if len(poly)!=1 else poly[0])
def B(a,b,c,d): return box(a,b,c,d)
crim=unary_union([adm('Russia',names=['Crimea','Sevastopol']),adm('Ukraine',names=['Kherson','Zaporizhzhya'])]).intersection(B(30,44,37.5,47.3))
ode=adm('Ukraine',names=['Odessa']); budW=Polygon([(27,47),(29.95,46.55),(30.25,46.25),(30.55,46.02),(30.8,45),(27,44.5)])
kra=unary_union([adm('Russia',names=['Krasnodar','Adygey'])]); kub=Polygon([(36,45.35),(37.4,45.25),(38.4,45.15),(39.4,45.05),(40.3,45.25),(41.2,45.35),(42.5,45.4),(42.5,43),(36,43)])
gr=lambda *c: adm('Greece',codes=c)
naeg=adm('Greece',codes=['L']); dode=B(26.2,35,29.8,37.6)
rs=lambda *c: adm('Republic of Serbia',codes=c)
me_v=['10','08','19','05']; me_n=['17','03','13','14','04']
me=lambda c: adm('Montenegro',codes=c)
bg=lambda *c: adm('Bulgaria',codes=c)
ye=lambda *c: adm('Yemen',codes=c)
alg=adm('Algeria',cond=lambda g:g.centroid.y>33.4).intersection(B(-3,32.6,9.5,38))
P=[]
def add(id,tr_,en,geom,spans,gain=None,note=None): P.append(dict(id=id,tr=tr_,en=en,g=geom,spans=spans,note=note))
S=1768; E=1923
def N(tr_,en): return {'tr':tr_,'en':en}
add('kirim','Kırım Hanlığı','Crimean Khanate',crim,[[S,1774,[[S,'A']]]],note=N('Osmanlı’ya bağlı hanlık. 1774’te Küçük Kaynarca ile bağı koptu, 1783’te Rusya ilhak etti.','A khanate under Ottoman suzerainty. The tie was cut at Küçük Kaynarca in 1774; Russia annexed it in 1783.'))
add('kuban','Kuban bozkırı','Kuban steppe',kra.difference(kub),[[S,1774,[[S,'A']]]],note=N('Kırım Hanlığı’nın Kafkas yakasındaki bozkırı. 1774’te hanlıkla birlikte Osmanlı’dan ayrıldı.','The khanate’s steppe on the Caucasus side. Left the Ottomans with it in 1774.'))
add('cerkez','Çerkes kıyısı','Circassian coast',kra.intersection(kub),[[S,1829,[[S,'A']]]],note=N('Anapa çevresinde Osmanlı kaleleri vardı; içerideki Çerkesler büyük ölçüde kendi başınaydı. 1829 Edirne Antlaşması ile Rusya’ya bırakıldı.','There were Ottoman forts around Anapa; the Circassians inland largely ran themselves. Ceded to Russia at Edirne in 1829.'))
add('yedisan','Yedisan (Özi)','Yedisan (Ochakiv)',unary_union([ode.difference(budW).intersection(B(28,45,33,47.9)),adm('Ukraine',names=['Mykolayiv']).intersection(B(28,45,33.2,47.6))]),[[S,1792,[[S,'D']]]],note=N('Özi Kalesi’nin bölgesi. 1792 Yaş Antlaşması ile Rusya’ya geçti.','The land of the fortress of Ochakiv. Passed to Russia at Jassy in 1792.'))
add('bucak','Bucak','Budjak',ode.intersection(budW),[[S,1812,[[S,'D']]]],note=N('1812 Bükreş Antlaşması ile Rusya’ya bırakıldı.','Ceded to Russia at Bucharest in 1812.'))
add('besarabya','Besarabya','Bessarabia',adm('Moldova'),[[S,1812,[[S,'A']]]],note=N('Boğdan Beyliği’nin doğu yarısı. 1812 Bükreş Antlaşması ile Rusya’ya bırakıldı.','The eastern half of the principality of Moldavia. Ceded to Russia at Bucharest in 1812.'))
add('bukovina','Bukovina','Bukovina',unary_union([adm('Ukraine',names=['Chernivtsi']),ro('SV')]),[[S,1775,[[S,'A']]]],note=N('Boğdan’ın kuzeyi. 1775’te Avusturya’ya bırakıldı.','Northern Moldavia. Ceded to Austria in 1775.'))
add('bogdan','Boğdan','Moldavia',ro('BT','IS','VS','GL','NT','BC','VN'),[[S,1878,[[S,'A']]]],note=N('Kendi voyvodası olan, vergi veren beylik. 1859’da Eflak ile birleşti, 1878’de bağımsız Romanya oldu.','A tribute-paying principality with its own prince. United with Wallachia in 1859, independent as Romania in 1878.'))
add('eflak','Eflak','Wallachia',ro('MH','DJ','GJ','VL','OT','AG','TR','GR','IF','B','DB','PH','BZ','BR','IL','CL'),[[S,1878,[[S,'A']]]],note=N('Kendi voyvodası olan, vergi veren beylik. 1859’da Boğdan ile birleşti, 1878’de bağımsız Romanya oldu.','A tribute-paying principality with its own prince. United with Moldavia in 1859, independent as Romania in 1878.'))
add('dobruca','Dobruca','Dobruja',ro('CT','TL'),[[S,1878,[[S,'D']]]],note=N('1878 Berlin Antlaşması ile Romanya’ya verildi.','Given to Romania at Berlin in 1878.'))
add('sirbistan','Sırbistan','Serbia',rs('00','08','09','10','11','12','13','19','17','14','15','16').intersection(B(19,42.8,23,44.95)),[[S,1878,[[S,'D'],[1830,'A']]]],note=N('1804’te isyan, 1830’da özerklik, 1878’de bağımsızlık.','Revolt in 1804, autonomy in 1830, independence in 1878.'))
add('nis','Niş ve Pirot','Niš and Pirot',rs('20','22','21','23','24'),[[S,1878,[[S,'D']]]],note=N('1878 Berlin Antlaşması ile Sırbistan’a verildi.','Given to Serbia at Berlin in 1878.'))
add('yenipazar','Yeni Pazar Sancağı','Sanjak of Novi Pazar',unary_union([rs('18'),me(me_n)]),[[S,1913,[[S,'D']]]],note=N('Sırbistan ile Karadağ arasındaki koridor. Balkan Savaşları’nda kaybedildi.','The corridor between Serbia and Montenegro. Lost in the Balkan Wars.'))
add('karadag','Karadağ','Montenegro',me([c for c in ['21','15','12','01','16','02','20','11','06','18','09','07']]),[[S,1878,[[S,'A']]]],note=N('Dağlık bölge fiilen kendi başınaydı. Bağımsızlığı 1878’de Berlin’de tanındı.','The highlands largely ran themselves. Independence was recognised at Berlin in 1878.'))
add('bosna','Bosna-Hersek','Bosnia-Herzegovina',adm('Bosnia and Herzegovina'),[[S,1908,[[S,'D'],[1878,'O']]]],note=N('1878’den sonra Avusturya-Macaristan yönetti ama kâğıt üzerinde Osmanlı toprağıydı. 1908’de ilhak edildi.','Run by Austria-Hungary after 1878 but still Ottoman on paper. Annexed in 1908.'))
add('kosova','Kosova','Kosovo',adm('Kosovo'),[[S,1913,[[S,'D']]]],note=N('Balkan Savaşları’nda Sırbistan’a geçti.','Went to Serbia in the Balkan Wars.'))
add('makedonya','Makedonya (Üsküp, Manastır)','Macedonia (Skopje, Bitola)',adm('Macedonia'),[[S,1913,[[S,'D']]]],note=N('1908 Devrimi’nin başladığı bölge. Balkan Savaşları’nda kaybedildi.','The region where the 1908 Revolution began. Lost in the Balkan Wars.'))
add('arnavutluk','Arnavutluk','Albania',adm('Albania'),[[S,1912,[[S,'D']]]],note=N('Kasım 1912’de, Birinci Balkan Savaşı sırasında bağımsızlığını ilan etti.','Declared independence in November 1912, during the First Balkan War.'))
add('mora','Mora, Attika ve Kiklad Adaları','Morea, Attica and the Cyclades',unary_union([gr('J','G','A1','H'),naeg.difference(dode)]),[[S,1830,[[S,'D']]]],note=N('1821’de isyan başladı. 1830’da büyük güçler, 1832’de Osmanlı Devleti bağımsız Yunanistan’ı tanıdı.','The revolt began in 1821. The powers recognised independent Greece in 1830, the Ottomans in 1832.'))
add('teselya','Teselya','Thessaly',gr('E'),[[S,1881,[[S,'D']]]],note=N('1881’de Yunanistan’a bırakıldı.','Ceded to Greece in 1881.'))
add('selanik','Selanik, Yanya ve Batı Trakya','Salonica, Ioannina and Western Thrace',gr('C','D','B','A','69'),[[S,1913,[[S,'D']]]],note=N('Balkan Savaşları’nda kaybedildi. Selanik, imparatorluğun en büyük şehirlerinden biriydi.','Lost in the Balkan Wars. Salonica was one of the largest cities of the empire.'))
add('ege','Kuzey Ege Adaları','North Aegean islands',gr('K'),[[S,1913,[[S,'D']]]],note=N('Balkan Savaşları’nda Yunan donanması aldı.','Taken by the Greek navy in the Balkan Wars.'))
add('oniki','On İki Ada','The Dodecanese',naeg.intersection(dode),[[S,1923,[[S,'D'],[1912,'O']]]],note=N('1912’de İtalya işgal etti, 1923’te Lozan’da İtalya’ya bırakıldı.','Occupied by Italy in 1912, given up at Lausanne in 1923.'))
add('girit','Girit','Crete',gr('M'),[[S,1913,[[S,'D'],[1898,'A']]]],note=N('1898’de büyük güçlerin gözetiminde özerk oldu, 1913’te Yunanistan’a katıldı.','Autonomous under the great powers from 1898, joined Greece in 1913.'))
add('bulgar','Bulgaristan Prensliği','Principality of Bulgaria',bg('05','12','06','15','11','07','04','18','17','19','25','27','03','08','23','22','14','10'),[[S,1908,[[S,'D'],[1878,'A']]]],note=N('1878’de özerk prenslik oldu, 1908’de bağımsızlığını ilan etti.','An autonomous principality from 1878, declared independence in 1908.'))
add('drumeli','Doğu Rumeli','Eastern Rumelia',bg('16','13','24','20','28','02','26'),[[S,1908,[[S,'D'],[1878,'A']]]],note=N('1878’de özerk vilayet oldu, 1885’te Bulgaristan ile birleşti; bağ 1908’de resmen bitti.','An autonomous province from 1878, joined with Bulgaria in 1885; the formal tie ended in 1908.'))
add('rodop','Rodoplar ve Pirin','Rhodopes and Pirin',bg('01','21','09'),[[S,1913,[[S,'D']]]],note=N('Balkan Savaşları’nda Bulgaristan’a geçti.','Went to Bulgaria in the Balkan Wars.'))
add('kibris','Kıbrıs','Cyprus',unary_union([adm('Cyprus'),adm('Northern Cyprus')]).buffer(.02).buffer(-.02),[[S,1914,[[S,'D'],[1878,'O']]]],note=N('1878’den sonra İngiltere yönetti ama kâğıt üzerinde Osmanlı toprağıydı. 1914’te ilhak edildi.','Run by Britain after 1878 but still Ottoman on paper. Annexed in 1914.'))
add('gurcu','İmereti ve Megrel kıyısı','Imereti and Mingrelia',adm('Georgia',names=['Abkhazia','Samegrelo-Zemo Svaneti','Imereti']),[[S,1810,[[S,'A']]]],note=N('Osmanlı’ya gevşek bağlarla bağlı küçük beylikler. 19. yüzyılın başında Rusya’ya geçtiler.','Small principalities loosely tied to the Ottomans. They passed to Russia at the start of the 19th century.'))
add('ahiska','Ahıska ve Guria','Akhaltsikhe and Guria',adm('Georgia',names=['Samtskhe-Javakheti','Guria']),[[S,1829,[[S,'D']]]],note=N('1829 Edirne Antlaşması ile Rusya’ya bırakıldı.','Ceded to Russia at Edirne in 1829.'))
add('batum','Batum','Batumi',adm('Georgia',names=['Ajaria']),[[S,1878,[[S,'D']]],[1918,1920,[[1918,'D']]]],note=N('1878’de Rusya’ya bırakıldı, 1918’de kısa süre geri alındı, 1921’de Gürcistan’da kaldı.','Ceded to Russia in 1878, briefly retaken in 1918, left in Georgia in 1921.'))
add('kars','Kars, Ardahan, Artvin','Kars, Ardahan, Artvin',tr('Kars','Ardahan','Artvin'),[[S,1878,[[S,'D']]],[1918,E,[[1918,'D']]]],note=N('1878’de savaş tazminatı yerine Rusya’ya bırakıldı, 40 yıl sonra geri döndü. Sütundaki boşluk bu 40 yıldır.','Ceded to Russia in 1878 in place of a war indemnity and regained 40 years later. The gap in the column is those 40 years.'))
add('igdir','Iğdır','Iğdır',tr('Iğdir'),[[1920,E,[[1920,'D']]]],note=N('1768’de İran’a, 1828’den sonra Rusya’ya bağlıydı. 1920’de Türkiye’ye geçti.','Persian in 1768, Russian after 1828. Passed to Turkey in 1920.'))
add('cezayir','Cezayir','Algiers',alg,[[S,1830,[[S,'A']]]],note=N('Kendi dayısını seçen, uzaktan bağlı bir eyalet. 1830’da Fransa işgal etti.','A distant province that chose its own dey. Occupied by France in 1830.'))
add('tunus','Tunus','Tunis',adm('Tunisia'),[[S,1881,[[S,'A']]]],note=N('Kendi beyler hanedanı vardı. 1881’de Fransız himayesine girdi.','It had its own dynasty of beys. Became a French protectorate in 1881.'))
lib=adm('Libya').intersection(B(9,27.2,26,34))
add('trablus','Trablusgarp ve Bingazi','Tripoli and Benghazi',lib,[[S,1912,[[S,'A'],[1835,'D']]]],note=N('Karamanlı ailesi yönetiyordu; 1835’te İstanbul yönetimi doğrudan ele aldı. 1912’de İtalya’ya bırakıldı.','Ruled by the Karamanli family until Istanbul took direct control in 1835. Ceded to Italy in 1912.'))
add('misir','Mısır','Egypt',adm('Egypt').intersection(B(24.6,22,37,32)),[[S,1914,[[S,'D'],[1805,'A'],[1882,'O']]]],note=N('1805’ten sonra Mehmed Ali ve ailesi yönetti, 1882’de İngiltere işgal etti. Kâğıt üzerinde 1914’e kadar Osmanlı toprağıydı.','Ruled by Mehmed Ali and his family from 1805, occupied by Britain in 1882. Ottoman on paper until 1914.'))
add('hicaz','Hicaz','Hejaz',adm('Saudi Arabia',names=['Makkah','Al Madinah','Tabuk','Al Bahah']),[[S,1918,[[S,'A'],[1840,'D'],[1916,'O']]]],note=N('Mekke şerifleri Osmanlı adına yönetirdi. Haziran 1916’da Şerif Hüseyin isyan etti.','The sharifs of Mecca governed it in the Ottoman name. Sharif Hussein revolted in June 1916.'))
add('yemen','Asir ve Yemen','Asir and Yemen',unary_union([ye('SD','HJ','HU','TA','SN','RA','AM','IB','MW','DH','SA'),adm('Saudi Arabia',names=['`Asir','Jizan'])]),[[1872,1918,[[1872,'D']]]],note=N('Osmanlı 17. yüzyılda çekilmişti; 1872’de San’a’yı alıp geri döndü. İmparatorluk 19. yüzyılda yalnızca küçülmedi.','The Ottomans had left in the 17th century; they came back and took Sana’a in 1872. The empire did not only shrink in the 19th century.'))
add('ahsa','Ahsa (Lahsa)','Al-Hasa',unary_union([adm('Saudi Arabia',names=['Ash Sharqiyah']).intersection(Polygon([(47,29),(50.9,29),(51.2,24.2),(50.0,24.0),(48.6,25.6),(47.4,27.6)])),adm('Qatar')]),[[1871,1913,[[1871,'D']]]],note=N('1871’de Bağdat Valisi Midhat Paşa’nın seferiyle alındı, 1913’te İbn Suud’a geçti.','Taken in 1871 by an expedition of Midhat Pasha, governor of Baghdad; lost to Ibn Saud in 1913.'))
add('kuveyt','Kuveyt','Kuwait',adm('Kuwait'),[[S,1914,[[S,'A'],[1899,'O']]]],note=N('Şeyhleri Osmanlı’ya gevşek bağlıydı; 1899’da İngiltere ile gizli anlaşma yaptılar.','Its sheikhs were loosely tied to the Ottomans; in 1899 they signed a secret agreement with Britain.'))
sam=unary_union([adm('Syria'),adm('Lebanon'),adm('Israel'),adm('Gaza Strip'),adm('Jordan'),tr('Hatay')]+[g for a,i,n,g in idx if a in('West Bank','Palestine')])
add('suriye','Suriye, Lübnan, Filistin','Syria, Lebanon, Palestine',sam.buffer(.01).buffer(-.01),[[S,1918,[[S,'D'],[1832,'O'],[1840,'D']]]],note=N('1832-1840 arasında Mehmed Ali’nin ordusunun elindeydi. 1918’de İngiliz ve Arap kuvvetleri aldı.','Held by Mehmed Ali’s army from 1832 to 1840. Taken by British and Arab forces in 1918.'))
add('irak','Bağdat, Musul, Basra','Baghdad, Mosul, Basra',adm('Iraq'),[[S,1918,[[S,'A'],[1831,'D']]]],note=N('Bağdat’ı uzun süre Memlük paşaları yönetti; 1831’de merkez geri aldı. 1914-1918 arasında İngiltere işgal etti.','Mamluk pashas ran Baghdad for a long time; the centre took it back in 1831. Occupied by Britain between 1914 and 1918.'))
add('istanbul','İstanbul','Istanbul',tr('Istanbul'),[[S,E,[[S,'D'],[1919,'O']]]],note=N('Kasım 1918’den Ekim 1923’e kadar İtilaf kuvvetlerinin denetimindeydi.','Under Allied control from November 1918 to October 1923.'))
add('trakya','Doğu Trakya','Eastern Thrace',tr('Edirne','Kirklareli','Tekirdag'),[[S,E,[[S,'D'],[1920,'O'],[1922,'D']]]],note=N('Edirne 1913’te birkaç ay elden çıktı, geri alındı. 1920-1922 arasında Yunan işgalindeydi.','Edirne was lost for a few months in 1913 and retaken. Under Greek occupation from 1920 to 1922.'))
add('izmir','İzmir ve Batı Anadolu','İzmir and Western Anatolia',tr('Izmir','Manisa','Aydin','Usak','Balikesir','Bursa','Kütahya'),[[S,E,[[S,'D'],[1919,'O'],[1922,'D']]]],note=N('15 Mayıs 1919’da Yunan ordusu İzmir’e çıktı. Eylül 1922’de geri alındı.','The Greek army landed at İzmir on 15 May 1919. Retaken in September 1922.'))
add('cukurova','Çukurova, Antep, Maraş, Urfa','Cilicia, Antep, Maraş, Urfa',tr('Adana','Mersin','Osmaniye','Gaziantep','Kilis','K. Maras','Sanliurfa'),[[S,E,[[S,'D'],[1919,'O'],[1921,'D']]]],note=N('Savaştan sonra İngiliz ve Fransız işgali. Ankara Antlaşması (1921) ile Fransızlar çekildi.','British, then French occupation after the war. The French left under the Ankara Agreement of 1921.'))
add('dogu','Trabzon, Erzurum, Van','Trabzon, Erzurum, Van',tr('Trabzon','Rize','Gümüshane','Bayburt','Erzincan','Erzurum','Agri','Mus','Bitlis','Van'),[[S,E,[[S,'D'],[1916,'O'],[1918,'D']]]],note=N('1916-1918 arasında Rus işgalindeydi.','Under Russian occupation from 1916 to 1918.'))
used={'Istanbul','Edirne','Kirklareli','Tekirdag','Izmir','Manisa','Aydin','Usak','Balikesir','Bursa','Kütahya','Adana','Mersin','Osmaniye','Gaziantep','Kilis','K. Maras','Sanliurfa','Trabzon','Rize','Gümüshane','Bayburt','Erzincan','Erzurum','Agri','Mus','Bitlis','Van','Kars','Ardahan','Artvin','Iğdir','Hatay'}
add('anadolu','Anadolu','Anatolia',unary_union([g for a,i,n,g in idx if a=='Turkey' and n not in used]),[[S,E,[[S,'D']]]],note=N('Baştan sona elde kalan çekirdek. Cumhuriyet bu zeminde kuruldu.','The core that was held from beginning to end. The Republic was founded on this ground.'))
frame=box(X0,Y0,X1,Y1)
def poly(g):
    if g.geom_type=='Polygon': return [g]
    return [x for x in getattr(g,'geoms',[]) if x.geom_type=='Polygon'] if g.geom_type!='GeometryCollection' else [y for x in g.geoms for y in poly(x)]
geoms=[]
for p in P:
    g=transform(proj,p['g'].buffer(0)); g=shapely.make_valid(g).intersection(frame)
    ps=[q for q in poly(g) if q.area>.012]
    geoms.append(MultiPolygon(ps))
# remove overlaps, then simplify as a coverage so shared borders stay shared
for i in range(len(geoms)):
    for j in range(i):
        if geoms[i].intersects(geoms[j]): geoms[i]=MultiPolygon(poly(geoms[i].difference(geoms[j])))
geoms=[shapely.set_precision(g,.001) for g in geoms]
try: simp=list(shapely.coverage_simplify(geoms,.055))
except Exception as ex: print('coverage',ex); simp=[g.simplify(.05) for g in geoms]
out=[]; Q=1000
def ring(r): 
    c=list(r.coords)[:-1]; return [round(v*Q) for xy in c for v in xy]
tot=0
for p,g in zip(P,simp):
    ps=[q for q in poly(shapely.make_valid(g)) if q.area>.012]; ps.sort(key=lambda q:-q.area)
    rp=ps[0].representative_point(); a=sum(q.area for q in ps)
    polys=[[ring(q.exterior)]+[ring(h) for h in q.interiors if Polygon(h).area>.02] for q in ps]
    n=sum(len(r)//2 for pg in polys for r in pg); tot+=n
    out.append(dict(id=p['id'],tr=p['tr'],en=p['en'],note=p['note'],spans=p['spans'],area=round(a,2),c=[round(rp.x,2),round(rp.y,2)],polys=polys))
print('parca',len(out),'nokta',tot)
# context land, coast water-lines, rivers
def load(fn): return [shape(f['geometry']) for f in json.load(open(NE+fn,encoding='utf-8'))['features']]
def P2(g): return shapely.make_valid(transform(proj,shapely.segmentize(shapely.make_valid(g).intersection(box(-22,2,82,64)),1.0)))
land=unary_union([P2(g) for g in load('ne_50m_land.geojson')]).intersection(frame)
lakes=unary_union([P2(g) for g in load('ne_50m_lakes.geojson') if g.area>.3]).intersection(frame)
land=land.difference(lakes)
otto=unary_union([g.buffer(.03) for g in simp]); full=unary_union([land,otto])
lsimp=[q for q in poly(land.simplify(.05)) if q.area>.05]
wl=[]
for d in (.16,.36,.6,.9,1.28):
    b=full.buffer(d,quad_segs=4).simplify(.03+d*.05).boundary.intersection(frame.buffer(-.02))
    for l in (b.geoms if hasattr(b,'geoms') else [b]):
        if l.length>.8: wl.append([round(d*100)]+[round(v*Q) for xy in l.coords for v in xy])
print('kara',sum(len(q.exterior.coords) for q in lsimp),'su cizgisi',sum(len(w)//2 for w in wl))
riv=[]
names={'Danube','Donau','Nile','Tigris','Euphrates','Dnieper','Dniester','Kuban','Al Furat','Dijlah','Dicle','Firat','Fırat','Tuna','Sava','Dnipro','Dunav','Dunărea','Nahr an Nil'}
for f in json.load(open(NE+'ne_50m_rivers_lake_centerlines.geojson',encoding='utf-8'))['features']:
    n=f['properties'].get('name') or f['properties'].get('NAME') or ''
    g=P2(shape(f['geometry'])).intersection(frame)
    if g.is_empty: continue
    if f['properties'].get('scalerank',9)>5: continue
    for l in (g.geoms if hasattr(g,'geoms') else [g]):
        if l.geom_type=='LineString' and l.length>1.2: riv.append([round(v*Q) for xy in l.simplify(.05).coords for v in xy])
json.dump(dict(frame=[X0,Y0,X1,Y1],pieces=out,land=[[ring(q.exterior)]+[ring(h) for h in q.interiors] for q in lsimp],water=wl,rivers=riv),open('src/geo.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
import os; print(os.path.getsize('src/geo.json')//1024,'KB','nehir',len(riv))
print({n:tuple(round(float(v),2) for v in proj(lo,la)) for n,lo,la in [('Istanbul',28.97,41.01),('Cezayir',3.06,36.75),('Sana',44.2,15.35),('Basra',47.8,30.5)]})
