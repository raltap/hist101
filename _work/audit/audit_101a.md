# Audit log 101a (hist101: weeks 1-3 events, topics 1-3, overview)

Scope: 34 events (week 1/2/3), topics 1-3, overview. 64 fields changed (see patch_101a.json). Topic keys in the patch are week numbers ("1","2","3").

## Changes (id | field | what was wrong -> fix)

### Overview / topics
- overview | story (tr, en) | "Hungary" given away at Karlowitz and "first time territory lost" overstated -> "most of Hungary", "first major loss"; "Bu siteyi oluşturan dönem" -> "Bu sitenin ele aldığı dönem".
- topic 1 | story (tr, en) | TR "kıtlık" (famine) -> "nakit sıkıntısı"; meaningless "savaşa yardım teşvik" -> "savaşa girmeye teşvik"; Russian "right to speak for Orthodox subjects" presented as plain fact -> "right to make representations, which Russia later read broadly" (as in the event detail).
- topic 2 | intro (tr, en) | "ayan force Sened on Mahmud II" is a disputed reading -> neutral wording (Alemdar and the ayan sign a settlement with the centre).
- topic 2 | story (tr, en) | Selim asked for layihas "before" accession, contradicting the event detail (after accession) -> fixed; Mahmud "last surviving prince" while Mustafa IV was alive -> "only prince besides Mustafa IV".
- topic 2 | context (tr, en) | Selim acceded in April 1789, before the Revolution began -> "the Revolution, which began that year".
- topic 3 | story (tr, en) | "Vaka-i Hayriyye" -> "Vaka-i Hayriye"; TR "yeniliğe öykünme" did not match EN "imitating the infidels" and was clumsy -> "gâvura öykünme"; Gülhane (3 Nov 1839) "Hemen ardından" -> "Aynı yılın sonunda" / "Later that year".
- topic 3 | context (tr) | "parayı kırdırıyordu" -> "madeni paranın ayarını düşürüyordu".

### Events
- concept-ayan-decentralization | detail (tr, en) | Alemdar marched "to rescue the sultan" (ambiguous) -> "to restore Selim III"; TR "yerel güçlü" -> "yerel hâkim". | why (en) | "took a deal", "two reasons for the crisis" -> "made a deal", "Two things follow" (matches TR).
- 1770-cesme | detail (tr) | ungrammatical last sentence rewritten.
- 1774-kucuk-kaynarca | why (tr, en) | indemnity "about half a year's revenue" unsupported and inconsistent with detail -> "a large part".
- concept-eastern-question | detail (tr, en) | 1840 intervention omitted Russia (London Convention) -> added; "answers shown to Europe" -> "aimed at Europe". | why (tr) | "Eşitlik ipliği" (literal "thread") -> "Eşitlik ve Osmanlıcılık çizgisi".
- 1789-french-revolution | detail (tr, en) | "Serbian and Greek revolts appeared" as a result of national ideas -> "took on an increasingly national character" (the Serbian revolt began as an anti-dahi revolt).
- 1789-selim-iii | summary (tr, en) | "before and after" taking power asked for layihas -> after (as in detail). | why (tr, en) | unnatural phrasing ("Yeniçerilerle birlikte iktidara geldi").
- concept-ottoman-social-legal-order | why (tr) | "Müslim-gayrimüslim" -> "Müslüman-gayrimüslim"; "görmek lazım" -> "gerekir"; "dini" -> "dinî".
- 1793-nizam-i-cedid | link_notes | Kabakçı note said "tax payers destroyed it" -> "Janissaries, yamaks and part of the ulema" (matches the 1807 event).
- 1793-permanent-embassies | why (tr, en) | the Dar al-Islam/Dar al-Harb explanation stated as fact -> hedged ("not an easy step for a tradition that...").
- concept-tecdid-reform-language | why (tr, en) | "Topal's key idea... Gülhane is an Islamic revival" presented as settled -> attributed (Topal 2021) and marked as a debated reading.
- 1798-napoleon-egypt | why (tr, en) | "threw Napoleon out" (he left in 1799; the army left in 1801) -> "the French army".
- 1804-serbian-revolt | consequence, detail (tr, en) | "first autonomous Balkan Christian state" (Wallachia and Moldavia were already autonomous Christian principalities) -> "first Balkan Christian community to win autonomy by revolt"; TR grammar "başladığından".
- 1807-kabakci-revolt | why (tr, en) | second-person "kaldıramazdın / you cannot abolish" -> impersonal.
- 1808-mahmud-ii-accession | summary, why, detail (tr, en) | Mahmud called "last prince" although Mustafa IV was alive until Nov 1808 -> "only prince besides Mustafa IV"; detail logic fixed. | exam_angle (tr) | "reform girişmedi" -> "reforma girişmedi".
- 1808-sened-i-ittifak | why (tr, en) | confusing/contradictory reading of the "Magna Carta" point (TR said the deed limited the ayan's interest) -> "limited the sultan's power for the benefit of the ayan, not of the people". | consequence (tr) | "zirvelerini" -> "zirvesini".
- 1811-mehmed-ali-egypt | year | 1811 vs date_label "1805-1840" and summary (governor 1805) -> year 1805. | why, detail (tr, en) | Mahmudiye canal was built 1817-20, not "opened 1817" -> fixed; "Albanian officers destroyed (1815)" -> mutiny put down. | terms | "Hidivlik" given as 19th-century-early status; title khedive dates from 1867 -> noted.
- 1812-plague | detail (tr, en) | "Ottoman public health policy was born from this epidemic" -> "shaped partly by" it and later outbreaks.
- 1821-greek-revolt | detail (tr) | "millîyetçilik" -> "milliyetçilik".
- 1821-translation-chamber | summary (tr) | "Odaya" -> "Odada". | why (tr, en) | Mustafa Reşid listed as Chamber graduate (not established; detail itself says "in or around it") -> Âli and Fuad as graduates, Reşid as associated.
- 1824-primary-education-decree | detail (tr) | tense/register ("pahalı bir iş" + "gerektirir").
- 1826-auspicious-incident | why (tr) | "sadık topçu (topçu)" redundant gloss.
- 1826-evkaf-ministry | terms | "tekke: tarikat yapısı" -> "tarikat merkezi (dergâh)". | title, why, consequence (en) | "ulama" -> "ulema" (also in 1824 why, 1826 incident detail/link_notes, 1836 why; site uses "ulema").
- 1826-new-army-conscription | why, detail (tr, en) | the 160,000 / 1,600 figure stated as fact -> "by one estimate"; TR word order for Hüsrev Paşa.
- 1827-medical-school | why (tr) | "yatırımı boşa harcar" -> "boşa çıkarır".
- 1827-navarino | detail (tr) | "Filhelenizm" -> "Filhellenizm".
- 1829-dress-code | detail (tr, en) | fez "came from Morocco" -> "of North African origin" (Ottoman fezzes largely came via Tunisia).
- 1829-edirne-treaty | consequence, detail (tr, en) | Greek independence "confirmed 1830" -> recognized by the powers 1830, by the Ottomans 1832. | detail (tr) | "risk bedelini çıkarmıştı" (idiom means "paid off", opposite of intended) -> "ağır bir bedele dönüşmüştü".
- 1831-census | detail (tr, en) | the plague "influenced the decision" stated as fact -> "is thought to have".
- 1831-mehmed-ali-crisis | why, detail (tr, en) | 1840 powers listed without Russia and "to stop Russia and Egypt" (wrong: Russia took part) -> corrected; "Hidivlik" given as 1841 status -> hereditary governorship (1841), later called Khedivate. | terms | same anachronism.
- 1836-bureaucratic-reform | year | 1836 vs date_label "1831-1838" and summary (gazette 1831) -> year 1831.
- 1838-balta-limani | why, detail (tr) | "tekeller yasalsa" -> "yasaksa"; "para kırdırma" -> "sikke ayarının düşürülmesi". | link_notes | same wording.
- 1838-quarantine | detail (tr, en) | quarantine tied only to the 1812-19 plague; the direct trigger was the 1836-37 outbreak -> added.

## Uncertain (not changed)
1. 1770-cesme why: "Ottoman ships big and heavy, Russian ships smaller" and the flight from Izmir stated as fact; Ottoman fleet in fact outnumbered the Russian one. Expert should check.
2. 1773-military-schools / 1770-cesme: role of Cezayirli Gazi Hasan Pasha as kaptan-ı derya in 1773 and the exact part of de Tott in founding the Mühendishane.
3. 1774-kucuk-kaynarca summary/why: the "voice for Orthodox Christians" (Arts. 7 and 14) is a much-debated reading (it was later stretched into a "protectorate"); the detail already hedges, summary and week 1 story only partly.
4. 1774 indemnity "7.5 million kuruş" and its share of state revenue (left as "a large part").
5. concept-war-economy: "trade shifting from Silk Road/Mediterranean to the Atlantic" is the traditional thesis, contested by revisionists. Also "Karlowitz first treaty with territorial loss" (earlier minor losses exist).
6. 1789-french-revolution: that unemployed French officers came to Istanbul and were hired by Selim III (the French role was more engineers/technical help before 1798); and the weight of the Revolution on Serbian/Greek nationalism.
7. 1789-selim-iii: timing of the layiha requests (c. 1791-92 after accession vs earlier); "more than twenty texts".
8. 1793-nizam-i-cedid: troop numbers ("a few thousand, later over ten thousand"); revenues listed for Irad-ı Cedid (tobacco, silk).
9. concept-tecdid: whether education decrees (1824) accused imams/ulema or parents; the "girls' schools" example is Tanzimat-era, not Mahmud II.
10. 1808-sened-i-ittifak: whether Mahmud II himself signed or only approved; the "Ottoman Magna Carta" label; Sened-i İttifak "led_to" 1831 Egyptian crisis is a weak link.
11. 1811-mehmed-ali-egypt: link to 1821-greek-revolt ("Mahmud had to call on him") runs the wrong way (the revolt led to his intervention, not the other way). Arrow direction should be reversed or the note reworded.
12. 1812-plague: casualty figures (320,000 in Istanbul; 50,000 in Izmir) are estimates.
13. 1826-auspicious-incident: date label (14-15 June; some sources 15-16 June); "Third Ottoman Empire" label's origin; the claim that "the ulema backed the sultan with a fatwa" is standard but the role of the şeyhülislam is debated.
14. 1826-evkaf-ministry: "most waqfs" came under state control (the Ministry first administered imperial and state-managed waqfs; many remained under trustees).
15. 1826-new-army-conscription: 12-year service (at times differently described), the 160,000/1,600 figures, and the statement that Albanians, Kurds and Arabs were "mostly not drafted" (sensitive; needs source check).
16. 1827-navarino: that Ibrahim Pasha commanded the fleet in the bay (Tahir Pasha and Moharrem Bey commanded the Ottoman and Egyptian fleets).
17. 1827-medical-school: "opening speech" quote on French and that its graduates ran the 1838 quarantine.
18. 1838-balta-limani: exchange rate figures (18 kuruş in 1808, 104 in 1839) and the harm to local producers (de-industrialization is debated).
19. 1831-mehmed-ali-crisis: "Gülhane was a response to the Egyptian threat" is widely held but interpretive.
20. Topic week boundaries: topic 1 "to 1808" and topic 2 "from 1789" overlap; the story of topic 1 ends in 1774 (and K. Kaynarca is filed under week 2). Check week assignments (concept-eastern-question is in week 3, social-legal-order in week 1).

## Overall observations
- The data fields I audited are largely accurate; the main factual problems were precision issues (Mustafa IV still alive in 1808; Russia's part in 1840; khedive title anachronism; canal and Greek independence dates), and a few overclaims.
- Turkish text is mostly clear but contains translated-sounding phrases ("para kırdırma", "ipliği", "kıtlık" for cash shortage). I fixed those I found.
- The site's `sources` field of 31 of the 34 events contains entries like "transcript 2024.10.08" and "slides: 2nd week". This is outside the listed audit fields, so I did NOT edit it, but it should be removed before the instructor reads the site (brief: never mention transcript/slides). Also the text cites "Topal (2021)", i.e. the instructor's own article, in concept-tecdid; keep or remove as you prefer.
- Several `why` paragraphs address the student ("Öğrenci kaynakların dilini... okumalıdır", "The big inference") and use a slightly conversational tone; acceptable but could be tightened.
- Internal consistency between summary, why and detail is good except where noted (Selim's layihas, Mahmud as "last prince", year fields).
