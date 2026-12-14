# Audit 101c (hist101, weeks 9-13: 48 events + 5 topics)

Patch: `patch_101c.json` (95 fields changed in 42 events and 4 topics; both languages given in full whenever either was touched).
Changes are listed per event. "Tone" = removed lecturer/course references ("Ders ... not eder", "derste", "11. hafta", "For the course").

## Changes

### Events
- concept-sultanate-and-opponents: why (tr) "Ders ... gösterir/tanımlar" removed (tone); why (tr/en) + detail (tr): "Mart 1909 isyanı / March 1909 revolt" -> April 1909 (31 March Rumi), consistent with the 31 March event (13 April 1909).
- concept-westernization: detail (en) awkward "for his clothes and affectation" fixed.
- concept-sharia-codification: link_notes 1858-land-code: "first big written texts" -> "among the first ... after the 1850 Commercial Code" (the 1850 Commercial Code is mentioned in the same event's detail).
- concept-orderly-ottoman-man: summary (tr/en) "(week 11)" removed; link_notes key "1824-compulsory-education" did not match caused_by id "1824-primary-education-decree" -> key renamed.
- concept-ottoman-economic-thought: why (tr) "Ders anlatıcısı ..." removed (tone); link direction fixed: Public Debt Administration (1881) moved from led_to to caused_by (its note already said debt control shaped thinkers; thought did not cause the PDA); detail (tr) Duyun -> Düyun.
- concept-press-public-opinion: summary (tr) "Bakanlar" -> "Nazırlar" (anachronistic term; the detail/title use nazır).
- 1864-nizamiye-courts: why (tr/en) "11. hafta okuması / Week 11 reading" -> "Rubin'in okumasına göre / In Rubin's reading" (tone).
- 1864-vilayet-law: why (tr/en) "by massacre" -> "by force" (Mahmud II's methods against the ayan were not only massacre; neutral wording).
- 1869-education-regulation: summary (tr/en) + detail (tr/en) "more than 500 articles" removed (see Uncertain).
- 1870-diyojen-kasap: why (tr/en) internal contradiction: "Greek-speaking Christian" vs summary/terms "Turkish-speaking Karamanlı" -> neutral "Orthodox Christian Ottoman"; "Ders için", "11. hafta birincil kaynağı", "For the course", "week 11 primary source" and detail "Bu derste / In the course" removed (tone); terms: garbled "wrote Turkish in Greek letters and Turkish" rewritten.
- concept-laziness-discourse: why (tr) "ders anlatıcısı ..." removed (tone); link 1881-public-debt-administration removed from led_to and link_notes (its own note "followed the debt crisis" shows the arrow was wrong); detail (tr) Düyun spelling.
- concept-pan-islamism: title (tr) "İslamcılık" -> "Pan-İslamcılık" (Islamism and pan-Islamism are different concepts; the en title and text say pan-Islamism); why (tr/en) same; exam_angle (tr/en): "Argue that ..." (instructs one thesis) -> "Discuss both views".
- 1877-russo-ottoman-war: link note for 1876-first-constitution ("war began right after the constitution" was only chronology) -> the Ottomans cited the constitution to reject the Istanbul Conference proposals, which Russia used as pretext (matches detail).
- 1878-berlin-treaty: summary (tr/en) "Austria took over Bosnia, Britain took Cyprus" -> occupation/administration rights under nominal Ottoman sovereignty; Batum added (detail already had it); consequence (en) "more Asian" -> "more Anatolia-centred" (tr said Anadolu).
- 1878-parliament-suspended: why (tr/en) garbled "This is described as saying ..." rewritten.
- concept-hamidian-centralization-education: terms "Asiret Mektebi" -> "Aşiret Mektebi"; tr gloss for alaylı ("ranzadan yetişen") rewritten.
- 1881-public-debt-administration: detail (tr/en) "was a semi-colonial institution" -> "has often been described as" (a contested characterization stated as fact); terms "Duyun-u" -> "Düyun-ı".
- 1882-british-occupation-egypt: consequence (tr/en) "North Africa left Ottoman control" (Tripolitania stayed Ottoman until 1911-12) -> Tunisia and Egypt.
- 1889-cup-founded: consequence (tr/en) "After 1906 the Salonica branch merged with officers" -> the Ottoman Freedom Society of Salonica (founded 1906) merged with the CUP in 1907 (as the detail says); terms "Jon Turkler" -> "Jön Türkler", "ittihad vs musavat" -> "ittihad ve müsavat".
- 1891-hamidiye-regiments: why (tr/en) divide-and-rule attributed ("as many historians argue"); terms diacritics.
- 1894-armenian-massacres: summary (tr/en) "revolt" -> "resistance ... which the government treated as a rebellion"; "bloody events" -> "massacres of Armenians"; consequence (tr/en) "Many thousands" -> "Tens of thousands; estimates vary" (consistent with the detail's range); detail (tr/en) added balanced sentence on local officials/security forces/crowds and the debate on central planning; link note to 1915 softened (debated directness).
- 1900-hijaz-railway: exam_angle (tr) "Hamidiye İslamcılığı" -> "Abdülhamid dönemi pan-İslamcılığı".
- 1908-young-turk-revolution: why (tr) "Ders ... vurgular" removed (tone); "planned military insurrection, not ... liberal movement" attributed to historians; "turned into a one-party style regime" (overstated: multi-party competition 1908-13) -> CUP came to dominate, one-party style after 1913; terms diacritics.
- concept-turkism-gokalp: why (tr) "Ders ..." removed; "clever step" (evaluative) removed; detail (tr/en) "after 1915, in a climate of extreme violence, that answer produced very harsh results" (implied unqualified causation) -> wartime policies incl. 1915 had severe consequences, historians debate Turkism's role; terms diacritics.
- 1909-march-31-incident: why (tr) "ranzadan yetişen" -> "subaylığa erlikten yükselen".
- 1912-balkan-wars: summary + why (tr/en) "should not be read as a normal war: Muslim civilians suffered" -> civilians of several communities suffered; Muslims were the largest refugee group (balance).
- 1913-bab-i-ali-raid: FACT: "They had lost the 1912 elections" is wrong (the CUP won the April 1912 elections, was pushed out in July 1912 by the Savior Officers, and parliament was dissolved in August) -> fixed; "The parliament considered surrender" -> the government (the Kamil Pasha cabinet); rhetorical "a gun in the hall" line neutralized.
- 1914-jihad-declaration: why (tr) "Ders ... not eder" removed; "usual meaning of jihad as a spiritual struggle" (simplistic) -> "presented as a defensive struggle"; "Britain chose to hold the Middle East because of oil" (monocausal) hedged; link note for 1916-arab-revolt was reversed (said the revolt broke the jihad) -> now matches the arrow.
- 1914-sarikamis-caucasus-front: why (tr/en) contradiction with detail: "Armenians behind Russian lines" vs detail "behind Ottoman lines" -> "living behind their own lines".
- 1915-armenian-deportations: summary (tr/en): "After an Armenian revolt in Van" -> fighting broke out in Van (as detail says); death estimates "600,000-800,000" contradicted detail "600,000 to over a million" -> harmonised, noting lower Turkish figures; consequence "lost its Armenian population" -> "most of".
- 1915-gallipoli: summary (tr/en) "250,000 on both sides" ambiguous -> "on each side"; why "the Ottomans' best military success" -> "one of the ... greatest"; consequence "which helped the 1917 revolution" hedged.
- 1916-arab-revolt: why (tr) "Ders ..." removed; "small militarily, made large by British propaganda" attributed to historians; Cemal Pasha's executions "in 1916" -> "1915-16" (detail says 1915-1916).
- 1918-mudros: FACT: "Russia left the war (1917, Brest-Litovsk)" -> Treaty of Brest-Litovsk, March 1918 (Batum also regained); sequence "CUP leaders fled, government sought terms" -> Talat cabinet resigned in October, leaders fled after the armistice (as detail says); "The empire lost because its ally lost" / "Ders ... not eder" -> neutral; terms "mutareke" -> "mütareke".
- 1919-izmir-landing: why (tr) "Ders ..." removed; detail (tr/en) "Muslims ... in nearly equal numbers" (disputed demographics stated as fact) -> neutral.
- 1919-national-struggle: why (tr) "Ders ..." removed and "self-determination" -> Turkish; detail (tr/en) "Representative Committee grew/became an Assembly" (inaccurate: elections produced the Ankara assembly); link notes: GNA note corrected, Turkism note ("national language and ideas came from late Ottoman Turkism") hedged because the movement used mainly Muslim/vatan language; terms "Misak-i Milli ... Millî Misak" -> "Misak-ı Millî".
- 1920-grand-national-assembly: why (tr) "Ders ..." removed; "savundu" -> "kurdu"; links: GNA -> Sevres edge removed (the Assembly did not cause Sevres; the note described the reverse direction) and Sevres.caused_by updated accordingly.
- 1920-sevres: FACT: summary/detail "Greece takes Izmir and Thrace" -> Eastern Thrace to Greece, Izmir region under Greek administration with a plebiscite foreseen after five years; "the sultan's signature" -> the signing (the sultan's government signed; Mehmed VI did not sign personally); why (tr) "Ders ..." removed and "self-determination" -> Turkish.
- 1922-great-offensive: why (tr/en) quotation marks around a sentence copied from a source removed; link note for 1920-sevres was reversed (said victory made Sevres meaningless) -> now describes Sevres -> offensive.
- 1922-sultanate-abolished: summary (tr) "Abdülmecid II" -> "II. Abdülmecid"; why/detail (tr/en) "the sultan ... had signed Sevres" -> the sultan's government.
- 1923-lausanne: why (tr) "Ders ..." removed; summary (tr/en) exchange excluded Western Thrace Muslims (as detail says); exam_angle (tr/en) "end the problems of 'Ottoman diversity'" (loaded) -> "settle the questions of minorities and the capitulations"; terms "mubadele" -> "mübadele".
- 1923-republic: why (tr/en) + detail: "Students should hold both views", "Ders öğrencilerden ... ister" removed (tone); "not occupied for long" (the country was occupied 1918-23) -> "occupied only briefly and never colonized"; consequence/detail: one-party rule "until multi-party period after 1950" -> transition to multi-party politics in 1946-1950.
- 1924-caliphate-abolished: why (tr) "Ders ..." removed; "The state decides how much religion; it is not neutral" (an interpretation stated as fact) -> attributed to some scholars (why and detail); "continues the older line" -> "can be read as continuing"; Indian Muslim letter of Aga Khan/Ameer Ali was late 1923, not "early 1924"; "Many people still call ... sensitive" reworded.

### Topics
- Week 9 story: "Kıbrıs Britanya'ya, Bosna-Hersek Avusturya yönetimine" -> administration only (matches Berlin event); "Abdülhamid için sonuç açıktı: Meclis ... yönetilemez" (a contested judgement as fact) -> "Abdülhamid'in vardığı sonuç şuydu" (en already hedged).
- Week 10 story: Bab-ı Ali raid "had the war minister killed" (implies order to kill) -> "was killed in the raid"; added one balanced sentence on the naming of the 1915 events (tr/en); causal sentence about 1915 hedged ("in wartime"); TR "on iki yıl" -> "on yıl" (1908-1918); the last TR sentence was missing in EN -> added (TR/EN mismatch).
- Week 12 story (tr): Duyun-ı -> Düyun-ı.
- Week 13 intro (tr): "Milli Mücadele" -> "Millî Mücadele"; story (tr/en): Sevres terms corrected as above ("İzmir ve Doğu Trakya'da Yunanistan"); "Tek Parti" -> "tek parti".
- Week 11: no change needed.

## Uncertain (not changed)
1. 1869-education-regulation: "more than 500 articles" was removed because standard sources give about 198 articles for the Maarif-i Umumiye Nizamnamesi; an expert should confirm and, if desired, put the exact number back.
2. 1870-diyojen-kasap: whether Teodor Kasap was a "Karamanlı" (Anatolian Turkish-speaking Orthodox) or an Istanbul Greek-speaking Rum; summary and detail still say Karamanlı Greek.
3. 1877-russo-ottoman-war and 1881-public-debt-administration: "budget fell to about 60 percent" (source and date of this figure).
4. 1891-hamidiye-regiments: "answered directly to the sultan" (formally under Fourth Army/Marshal Zeki Pasha); "Armenian population of 20-40 percent" in eastern Anatolia; "dozens of regiments".
5. 1894-armenian-massacres: the death range "several tens of thousands to hundreds of thousands"; the role of the central government.
6. 1900-hijaz-railway: "financed mostly by donations" (the Ottoman treasury and special taxes carried a large share).
7. 1908-young-turk-revolution: term gloss "II. Meşrutiyet (1908-1918)" (many authors end it in 1920 with the last Ottoman parliament); "about 350 new publications".
8. 1915-gallipoli: "about 250,000 casualties on each side" (figures vary; roughly half a million in total).
9. 1915-armenian-deportations: "Armenian volunteers on the Russian side", "CUP leadership saw Armenians as a security threat" are stated as fact in why; positions differ strongly (Ottoman security arguments vs. critics of that framing). Also the law of 27 May 1915 is called "Tehcir Kanunu (Sevk ve İskân Kanunu)" in the detail; the settlement law proper dates from September 1915.
10. concept-ottoman-economic-thought / week 12 story: "1914 capitulations abolished and customs tariffs raised" (capitulations abolished 1 October 1914; the tariff increase may belong to 1916).
11. 1923-republic: "decision taken without much debate" and "Assembly dominated by Mustafa Kemal's supporters" (the First Assembly had an opposition group).
12. Terminology inconsistency across the data set: "Yeni Osmanlılar" vs "Genç Osmanlılar" in Turkish texts; "Hanefi/Hanefî", "hakim/hâkim", "Mithat/Midhat". Left unchanged.
13. Links left unchanged but questionable: 1915-armenian-deportations -> 1918-mudros (Mudros does not follow from the deportations; trials came after); 1881-public-debt-administration -> concept-pan-islamism and -> 1908 (weak causal claims); 1900-hijaz-railway as a cause of the 1916 revolt (the railway was a target, not a cause); 1868-mecelle -> 1876-first-constitution (note says only "same years"); concept-orderly-ottoman-man -> 1865-young-ottomans (the 1869 regulation is later than 1865); concept-turkism-gokalp -> 1919-national-struggle/1923-republic (continuity thesis presented as a link; the movement's language was mostly Muslim/vatan); 1915-gallipoli -> 1919-national-struggle.

## Overall observations
- The main systematic defect was lecturer/course leakage in the Turkish "why" fields: 22 sentences began with "Ders ... not eder / vurgular / dikkat çeker" or mentioned "11. hafta"/"derste". All were rewritten as neutral statements or attributed to historians. The English versions were mostly already clean.
- Facts were generally sound. Real errors were: the CUP "lost the 1912 elections" (it won them), Brest-Litovsk dated 1917, Izmir/Thrace under Sevres, "March 1909" for the 31 March Incident, "North Africa" lost in 1881-82, and the 600,000-800,000 vs "over a million" contradiction for 1915.
- Sensitive topics (1915, Hamidian massacres, Balkan Wars, Izmir, Diyanet) were mostly balanced; I added attribution and hedging where interpretation was stated as fact and made the Armenian-crisis wording consistent between summary and detail.
- The link graph has several reversed or weak arrows (notes written for the opposite direction); the clear ones were fixed, the rest are flagged above for an expert decision.
- Turkish is generally natural; the recurring weak spots were English calques ("Gizli çıkarım", "ders anlatıcısı", "ranzadan") and ASCII-only term strings ("Jon Turkler", "mutareke", "mubadele"), which were corrected where they occur in the scoped events.
