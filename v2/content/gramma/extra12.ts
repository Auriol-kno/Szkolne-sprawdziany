/* GRAMMA · partia 12. Zamknięty bank, bez generowania w trakcie gry.
   Kontrola form fleksyjnych z Morfeuszem 2 (SGJP 2026.11.16). Opis kontroli w docs/GRAMMA.md. */

export const X12_GAP = `
cz|tryb|3|Tryb rozkazujący (posiekać, 2. os. lp.) → ___|posiekaj|Forma rozkazująca czasownika „posiekać” dla jednego rozmówcy to „posiekaj!”.
cz|tryb|4|Tryb rozkazujący (tworzyć, 1. os. lm.) → ___|twórzmy|Forma rozkazująca czasownika „tworzyć” dla grupy, do której należysz to „twórzmy!”.
cz|tryb|4|Tryb rozkazujący (zaplanować, 2. os. lm.) → ___|zaplanujcie|Forma rozkazująca czasownika „zaplanować” dla kilku rozmówców to „zaplanujcie!”.
cz|tryb|3|Tryb rozkazujący (płakać, 2. os. lp.) → ___|płacz|Forma rozkazująca czasownika „płakać” dla jednego rozmówcy to „płacz!”.
cz|tryb|4|Tryb rozkazujący (odpoczywać, 1. os. lm.) → ___|odpoczywajmy|Forma rozkazująca czasownika „odpoczywać” dla grupy, do której należysz to „odpoczywajmy!”.
cz|tryb|4|Tryb rozkazujący (rozłożyć, 2. os. lm.) → ___|rozłóżcie|Forma rozkazująca czasownika „rozłożyć” dla kilku rozmówców to „rozłóżcie!”.
cz|tryb|3|Tryb rozkazujący (wjeżdżać, 2. os. lp.) → ___|wjeżdżaj|Forma rozkazująca czasownika „wjeżdżać” dla jednego rozmówcy to „wjeżdżaj!”.
cz|tryb|4|Tryb rozkazujący (wracać, 1. os. lm.) → ___|wracajmy|Forma rozkazująca czasownika „wracać” dla grupy, do której należysz to „wracajmy!”.
cz|tryb|4|Tryb rozkazujący (dostarczać, 2. os. lm.) → ___|dostarczajcie|Forma rozkazująca czasownika „dostarczać” dla kilku rozmówców to „dostarczajcie!”.
cz|tryb|3|Tryb rozkazujący (klasnąć, 2. os. lp.) → ___|klaśnij|Forma rozkazująca czasownika „klasnąć” dla jednego rozmówcy to „klaśnij!”.
cz|tryb|4|Tryb rozkazujący (wyjąć, 1. os. lm.) → ___|wyjmijmy|Forma rozkazująca czasownika „wyjąć” dla grupy, do której należysz to „wyjmijmy!”.
cz|tryb|4|Tryb rozkazujący (położyć, 2. os. lm.) → ___|połóżcie|Forma rozkazująca czasownika „położyć” dla kilku rozmówców to „połóżcie!”.
cz|tryb|3|Tryb rozkazujący (wspierać, 2. os. lp.) → ___|wspieraj|Forma rozkazująca czasownika „wspierać” dla jednego rozmówcy to „wspieraj!”.
cz|tryb|4|Tryb rozkazujący (pogratulować, 1. os. lm.) → ___|pogratulujmy|Forma rozkazująca czasownika „pogratulować” dla grupy, do której należysz to „pogratulujmy!”.
cz|tryb|4|Tryb rozkazujący (opuszczać, 2. os. lm.) → ___|opuszczajcie|Forma rozkazująca czasownika „opuszczać” dla kilku rozmówców to „opuszczajcie!”.
cz|tryb|3|Tryb rozkazujący (rozpoczynać, 2. os. lp.) → ___|rozpoczynaj|Forma rozkazująca czasownika „rozpoczynać” dla jednego rozmówcy to „rozpoczynaj!”.
cz|tryb|4|Tryb rozkazujący (wręczać, 1. os. lm.) → ___|wręczajmy|Forma rozkazująca czasownika „wręczać” dla grupy, do której należysz to „wręczajmy!”.
cz|tryb|4|Tryb rozkazujący (zanurkować, 2. os. lm.) → ___|zanurkujcie|Forma rozkazująca czasownika „zanurkować” dla kilku rozmówców to „zanurkujcie!”.
cz|tryb|3|Tryb rozkazujący (płacić, 2. os. lp.) → ___|płać|Forma rozkazująca czasownika „płacić” dla jednego rozmówcy to „płać!”.
cz|tryb|4|Tryb rozkazujący (skoczyć, 1. os. lm.) → ___|skoczmy|Forma rozkazująca czasownika „skoczyć” dla grupy, do której należysz to „skoczmy!”.
cz|tryb|4|Tryb rozkazujący (kupić, 2. os. lm.) → ___|kupcie|Forma rozkazująca czasownika „kupić” dla kilku rozmówców to „kupcie!”.
cz|tryb|3|Tryb rozkazujący (napinać, 2. os. lp.) → ___|napinaj|Forma rozkazująca czasownika „napinać” dla jednego rozmówcy to „napinaj!”.
cz|tryb|4|Tryb rozkazujący (obrać, 1. os. lm.) → ___|obierzmy|Forma rozkazująca czasownika „obrać” dla grupy, do której należysz to „obierzmy!”.
cz|tryb|4|Tryb rozkazujący (odgadnąć, 2. os. lm.) → ___|odgadnijcie|Forma rozkazująca czasownika „odgadnąć” dla kilku rozmówców to „odgadnijcie!”.
cz|tryb|3|Tryb rozkazujący (popatrzeć, 2. os. lp.) → ___|popatrz|Forma rozkazująca czasownika „popatrzeć” dla jednego rozmówcy to „popatrz!”.
cz|tryb|4|Tryb rozkazujący (zważyć, 1. os. lm.) → ___|zważmy|Forma rozkazująca czasownika „zważyć” dla grupy, do której należysz to „zważmy!”.
cz|tryb|4|Tryb rozkazujący (wyciągnąć, 2. os. lm.) → ___|wyciągnijcie|Forma rozkazująca czasownika „wyciągnąć” dla kilku rozmówców to „wyciągnijcie!”.
cz|tryb|3|Tryb rozkazujący (spróbować, 2. os. lp.) → ___|spróbuj|Forma rozkazująca czasownika „spróbować” dla jednego rozmówcy to „spróbuj!”.
cz|tryb|4|Tryb rozkazujący (liczyć, 1. os. lm.) → ___|liczmy|Forma rozkazująca czasownika „liczyć” dla grupy, do której należysz to „liczmy!”.
cz|tryb|4|Tryb rozkazujący (ozdobić, 2. os. lm.) → ___|ozdóbcie|Forma rozkazująca czasownika „ozdobić” dla kilku rozmówców to „ozdóbcie!”.
cz|tryb|3|Tryb rozkazujący (zamykać, 2. os. lp.) → ___|zamykaj|Forma rozkazująca czasownika „zamykać” dla jednego rozmówcy to „zamykaj!”.
cz|tryb|4|Tryb rozkazujący (pokazywać, 1. os. lm.) → ___|pokazujmy|Forma rozkazująca czasownika „pokazywać” dla grupy, do której należysz to „pokazujmy!”.
cz|tryb|4|Tryb rozkazujący (odnajdywać, 2. os. lm.) → ___|odnajdujcie|Forma rozkazująca czasownika „odnajdywać” dla kilku rozmówców to „odnajdujcie!”.
cz|tryb|3|Tryb rozkazujący (wyjechać, 2. os. lp.) → ___|wyjedź|Forma rozkazująca czasownika „wyjechać” dla jednego rozmówcy to „wyjedź!”.
cz|tryb|4|Tryb rozkazujący (wyleczyć, 1. os. lm.) → ___|wyleczmy|Forma rozkazująca czasownika „wyleczyć” dla grupy, do której należysz to „wyleczmy!”.
cz|tryb|4|Tryb rozkazujący (nalewać, 2. os. lm.) → ___|nalewajcie|Forma rozkazująca czasownika „nalewać” dla kilku rozmówców to „nalewajcie!”.
cz|tryb|3|Tryb rozkazujący (zobaczyć, 2. os. lp.) → ___|zobacz|Forma rozkazująca czasownika „zobaczyć” dla jednego rozmówcy to „zobacz!”.
cz|tryb|4|Tryb rozkazujący (przeliczać, 1. os. lm.) → ___|przeliczajmy|Forma rozkazująca czasownika „przeliczać” dla grupy, do której należysz to „przeliczajmy!”.
cz|tryb|4|Tryb rozkazujący (przeciągać, 2. os. lm.) → ___|przeciągajcie|Forma rozkazująca czasownika „przeciągać” dla kilku rozmówców to „przeciągajcie!”.
cz|tryb|3|Tryb rozkazujący (zbadać, 2. os. lp.) → ___|zbadaj|Forma rozkazująca czasownika „zbadać” dla jednego rozmówcy to „zbadaj!”.
cz|tryb|4|Tryb rozkazujący (naśladować, 1. os. lm.) → ___|naśladujmy|Forma rozkazująca czasownika „naśladować” dla grupy, do której należysz to „naśladujmy!”.
cz|tryb|4|Tryb rozkazujący (szepnąć, 2. os. lm.) → ___|szepnijcie|Forma rozkazująca czasownika „szepnąć” dla kilku rozmówców to „szepnijcie!”.
cz|tryb|3|Tryb rozkazujący (zorganizować, 2. os. lp.) → ___|zorganizuj|Forma rozkazująca czasownika „zorganizować” dla jednego rozmówcy to „zorganizuj!”.
cz|tryb|4|Tryb rozkazujący (rzucać, 1. os. lm.) → ___|rzucajmy|Forma rozkazująca czasownika „rzucać” dla grupy, do której należysz to „rzucajmy!”.
cz|tryb|4|Tryb rozkazujący (majsterkować, 2. os. lm.) → ___|majsterkujcie|Forma rozkazująca czasownika „majsterkować” dla kilku rozmówców to „majsterkujcie!”.
cz|tryb|3|Tryb rozkazujący (zasnąć, 2. os. lp.) → ___|zaśnij|Forma rozkazująca czasownika „zasnąć” dla jednego rozmówcy to „zaśnij!”.
cz|tryb|4|Tryb rozkazujący (przyklejać, 1. os. lm.) → ___|przyklejajmy|Forma rozkazująca czasownika „przyklejać” dla grupy, do której należysz to „przyklejajmy!”.
cz|tryb|4|Tryb rozkazujący (powitać, 2. os. lm.) → ___|powitajcie|Forma rozkazująca czasownika „powitać” dla kilku rozmówców to „powitajcie!”.
cz|tryb|3|Tryb rozkazujący (ruszać, 2. os. lp.) → ___|ruszaj|Forma rozkazująca czasownika „ruszać” dla jednego rozmówcy to „ruszaj!”.
cz|tryb|4|Tryb rozkazujący (marzyć, 1. os. lm.) → ___|marzmy|Forma rozkazująca czasownika „marzyć” dla grupy, do której należysz to „marzmy!”.
cz|tryb|4|Tryb rozkazujący (ustawiać, 2. os. lm.) → ___|ustawiajcie|Forma rozkazująca czasownika „ustawiać” dla kilku rozmówców to „ustawiajcie!”.
cz|tryb|3|Tryb rozkazujący (uszyć, 2. os. lp.) → ___|uszyj|Forma rozkazująca czasownika „uszyć” dla jednego rozmówcy to „uszyj!”.
cz|tryb|4|Tryb rozkazujący (dodawać, 1. os. lm.) → ___|dodawajmy|Forma rozkazująca czasownika „dodawać” dla grupy, do której należysz to „dodawajmy!”.
cz|tryb|4|Tryb rozkazujący (odwiedzić, 2. os. lm.) → ___|odwiedźcie|Forma rozkazująca czasownika „odwiedzić” dla kilku rozmówców to „odwiedźcie!”.
cz|tryb|3|Tryb rozkazujący (głaskać, 2. os. lp.) → ___|głaszcz|Forma rozkazująca czasownika „głaskać” dla jednego rozmówcy to „głaszcz!”.
cz|tryb|4|Tryb rozkazujący (sprawdzać, 1. os. lm.) → ___|sprawdzajmy|Forma rozkazująca czasownika „sprawdzać” dla grupy, do której należysz to „sprawdzajmy!”.
cz|tryb|4|Tryb rozkazujący (gratulować, 2. os. lm.) → ___|gratulujcie|Forma rozkazująca czasownika „gratulować” dla kilku rozmówców to „gratulujcie!”.
cz|tryb|3|Tryb rozkazujący (odpowiadać, 2. os. lp.) → ___|odpowiadaj|Forma rozkazująca czasownika „odpowiadać” dla jednego rozmówcy to „odpowiadaj!”.
cz|tryb|4|Tryb rozkazujący (grać, 1. os. lm.) → ___|grajmy|Forma rozkazująca czasownika „grać” dla grupy, do której należysz to „grajmy!”.
cz|tryb|4|Tryb rozkazujący (nasłuchiwać, 2. os. lm.) → ___|nasłuchujcie|Forma rozkazująca czasownika „nasłuchiwać” dla kilku rozmówców to „nasłuchujcie!”.
cz|os|2|Czas teraźniejszy (odpowiadać, 1. os. lp.) → ___|odpowiadam|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja odpowiadam”.
cz|os|2|Czas teraźniejszy (grać, 2. os. lp.) → ___|grasz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty grasz”.
cz|os|2|Czas teraźniejszy (słyszeć, 3. os. lp.) → ___|słyszy|Połącz zaimek z czasownikiem. Poprawne połączenie to „on słyszy”.
cz|os|4|Czas przyszły prosty (zejść, 1. os. lm.) → ___|zejdziemy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my zejdziemy”.
cz|os|2|Czas teraźniejszy (skakać, 2. os. lm.) → ___|skaczecie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy skaczecie”.
cz|os|2|Czas teraźniejszy (czesać, 3. os. lm.) → ___|czeszą|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni czeszą”.
cz|os|4|Czas przyszły prosty (naszkicować, 1. os. lp.) → ___|naszkicuję|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja naszkicuję”.
cz|os|2|Czas teraźniejszy (pilnować, 2. os. lp.) → ___|pilnujesz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty pilnujesz”.
cz|os|4|Czas przyszły prosty (zawiązać, 3. os. lp.) → ___|zawiąże|Połącz zaimek z czasownikiem. Poprawne połączenie to „on zawiąże”.
cz|os|4|Czas przyszły prosty (odlecieć, 1. os. lm.) → ___|odlecimy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my odlecimy”.
cz|os|2|Czas teraźniejszy (podlewać, 2. os. lm.) → ___|podlewacie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy podlewacie”.
cz|os|4|Czas przyszły prosty (pobiec, 3. os. lm.) → ___|pobiegną|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni pobiegną”.
cz|os|2|Czas teraźniejszy (wysyłać, 1. os. lp.) → ___|wysyłam|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja wysyłam”.
cz|os|4|Czas przyszły prosty (obejrzeć, 2. os. lp.) → ___|obejrzysz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty obejrzysz”.
cz|os|4|Czas przyszły prosty (pobudzić, 3. os. lp.) → ___|pobudzi|Połącz zaimek z czasownikiem. Poprawne połączenie to „on pobudzi”.
cz|os|2|Czas teraźniejszy (witać, 1. os. lm.) → ___|witamy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my witamy”.
cz|os|2|Czas teraźniejszy (otwierać, 2. os. lm.) → ___|otwieracie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy otwieracie”.
cz|os|4|Czas przyszły prosty (wymienić, 3. os. lm.) → ___|wymienią|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni wymienią”.
cz|os|2|Czas teraźniejszy (kopać, 1. os. lp.) → ___|kopię|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja kopię”.
cz|os|4|Czas przyszły prosty (zapukać, 2. os. lp.) → ___|zapukasz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty zapukasz”.
cz|os|4|Czas przyszły prosty (poprawić, 3. os. lp.) → ___|poprawi|Połącz zaimek z czasownikiem. Poprawne połączenie to „on poprawi”.
cz|os|4|Czas przyszły prosty (usiąść, 1. os. lm.) → ___|usiądziemy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my usiądziemy”.
cz|os|4|Czas przyszły prosty (przeskoczyć, 2. os. lm.) → ___|przeskoczycie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy przeskoczycie”.
cz|os|4|Czas przyszły prosty (zagrać, 3. os. lm.) → ___|zagrają|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni zagrają”.
cz|os|2|Czas teraźniejszy (płynąć, 1. os. lp.) → ___|płynę|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja płynę”.
cz|os|4|Czas przyszły prosty (zjechać, 2. os. lp.) → ___|zjedziesz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty zjedziesz”.
cz|os|2|Czas teraźniejszy (śpiewać, 3. os. lp.) → ___|śpiewa|Połącz zaimek z czasownikiem. Poprawne połączenie to „on śpiewa”.
cz|os|2|Czas teraźniejszy (leżeć, 1. os. lm.) → ___|leżymy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my leżymy”.
cz|os|4|Czas przyszły prosty (posadzić, 2. os. lm.) → ___|posadzicie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy posadzicie”.
cz|os|4|Czas przyszły prosty (dodać, 3. os. lm.) → ___|dodadzą|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni dodadzą”.
cz|os|2|Czas teraźniejszy (machać, 1. os. lp.) → ___|macham|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja macham”.
cz|os|2|Czas teraźniejszy (lądować, 2. os. lp.) → ___|lądujesz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty lądujesz”.
cz|os|4|Czas przyszły prosty (pomnożyć, 3. os. lp.) → ___|pomnoży|Połącz zaimek z czasownikiem. Poprawne połączenie to „on pomnoży”.
cz|os|2|Czas teraźniejszy (zamawiać, 1. os. lm.) → ___|zamawiamy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my zamawiamy”.
cz|os|4|Czas przyszły prosty (wylądować, 2. os. lm.) → ___|wylądujecie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy wylądujecie”.
cz|os|4|Czas przyszły prosty (ubrać, 3. os. lm.) → ___|ubiorą|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni ubiorą”.
cz|os|4|Czas przyszły prosty (pojechać, 1. os. lp.) → ___|pojadę|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja pojadę”.
cz|os|2|Czas teraźniejszy (chronić, 2. os. lp.) → ___|chronisz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty chronisz”.
cz|os|2|Czas teraźniejszy (nucić, 3. os. lp.) → ___|nuci|Połącz zaimek z czasownikiem. Poprawne połączenie to „on nuci”.
cz|os|4|Czas przyszły prosty (nagrać, 1. os. lm.) → ___|nagramy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my nagramy”.
cz|os|2|Czas teraźniejszy (hamować, 2. os. lm.) → ___|hamujecie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy hamujecie”.
cz|os|4|Czas przyszły prosty (ogłosić, 3. os. lm.) → ___|ogłoszą|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni ogłoszą”.
cz|os|2|Czas teraźniejszy (wyjaśniać, 1. os. lp.) → ___|wyjaśniam|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja wyjaśniam”.
cz|os|4|Czas przyszły prosty (złożyć, 2. os. lp.) → ___|złożysz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty złożysz”.
cz|os|2|Czas teraźniejszy (łapać, 3. os. lp.) → ___|łapie|Połącz zaimek z czasownikiem. Poprawne połączenie to „on łapie”.
cz|os|4|Czas przyszły prosty (wbić, 1. os. lm.) → ___|wbijemy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my wbijemy”.
cz|os|4|Czas przyszły prosty (sfotografować, 2. os. lm.) → ___|sfotografujecie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy sfotografujecie”.
cz|os|4|Czas przyszły prosty (wydrukować, 3. os. lm.) → ___|wydrukują|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni wydrukują”.
cz|os|4|Czas przyszły prosty (przywieźć, 1. os. lp.) → ___|przywiozę|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja przywiozę”.
cz|os|2|Czas teraźniejszy (rozpoznawać, 2. os. lp.) → ___|rozpoznajesz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty rozpoznajesz”.
cz|os|4|Czas przyszły prosty (wstać, 3. os. lp.) → ___|wstanie|Połącz zaimek z czasownikiem. Poprawne połączenie to „on wstanie”.
cz|os|4|Czas przyszły prosty (pomóc, 1. os. lm.) → ___|pomożemy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my pomożemy”.
cz|os|4|Czas przyszły prosty (odpowiedzieć, 2. os. lm.) → ___|odpowiecie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy odpowiecie”.
cz|os|2|Czas teraźniejszy (uczyć, 3. os. lm.) → ___|uczą|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni uczą”.
cz|os|2|Czas teraźniejszy (odstawiać, 1. os. lp.) → ___|odstawiam|Połącz zaimek z czasownikiem. Poprawne połączenie to „ja odstawiam”.
cz|os|2|Czas teraźniejszy (trzymać, 2. os. lp.) → ___|trzymasz|Połącz zaimek z czasownikiem. Poprawne połączenie to „ty trzymasz”.
cz|os|4|Czas przyszły prosty (dopłynąć, 3. os. lp.) → ___|dopłynie|Połącz zaimek z czasownikiem. Poprawne połączenie to „on dopłynie”.
cz|os|4|Czas przyszły prosty (wymieszać, 1. os. lm.) → ___|wymieszamy|Połącz zaimek z czasownikiem. Poprawne połączenie to „my wymieszamy”.
cz|os|2|Czas teraźniejszy (odgadywać, 2. os. lm.) → ___|odgadujecie|Połącz zaimek z czasownikiem. Poprawne połączenie to „wy odgadujecie”.
cz|os|4|Czas przyszły prosty (wyprać, 3. os. lm.) → ___|wypiorą|Połącz zaimek z czasownikiem. Poprawne połączenie to „oni wypiorą”.
prz|formy|3|(bogactwo) → dopełniacz, liczba pojedyncza → ___|bogactwa|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „bogactwo” to „bogactwa”.
prz|formy|3|(gazeta) → celownik, liczba pojedyncza → ___|gazecie|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „gazeta” to „gazecie”.
prz|formy|3|(zegarmistrz) → biernik, liczba pojedyncza → ___|zegarmistrza|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „zegarmistrz” to „zegarmistrza”.
prz|formy|3|(drewno) → narzędnik, liczba pojedyncza → ___|drewnem|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „drewno” to „drewnem”.
prz|formy|3|(miasto) → miejscownik, liczba pojedyncza → ___|mieście|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „miasto” to „mieście”.
prz|formy|3|(wiosna) → dopełniacz, liczba pojedyncza → ___|wiosny|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „wiosna” to „wiosny”.
prz|formy|3|(rakieta) → celownik, liczba pojedyncza → ___|rakiecie|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „rakieta” to „rakiecie”.
prz|formy|3|(żaba) → biernik, liczba pojedyncza → ___|żabę|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „żaba” to „żabę”.
prz|formy|3|(stół) → narzędnik, liczba pojedyncza → ___|stołem|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „stół” to „stołem”.
prz|formy|3|(kura) → miejscownik, liczba pojedyncza → ___|kurze|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „kura” to „kurze”.
prz|formy|3|(niebo) → dopełniacz, liczba pojedyncza → ___|nieba|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „niebo” to „nieba”.
prz|formy|3|(język) → celownik, liczba pojedyncza → ___|językowi|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „język” to „językowi”.
prz|formy|3|(historia) → biernik, liczba pojedyncza → ___|historię|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „historia” to „historię”.
prz|formy|3|(szkicownik) → narzędnik, liczba pojedyncza → ___|szkicownikiem|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „szkicownik” to „szkicownikiem”.
prz|formy|3|(konkurs) → miejscownik, liczba pojedyncza → ___|konkursie|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „konkurs” to „konkursie”.
prz|formy|3|(statek) → dopełniacz, liczba pojedyncza → ___|statku|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „statek” to „statku”.
prz|formy|3|(słowo) → celownik, liczba pojedyncza → ___|słowu|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „słowo” to „słowu”.
prz|formy|3|(badacz) → biernik, liczba pojedyncza → ___|badacza|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „badacz” to „badacza”.
prz|formy|3|(tramwaj) → narzędnik, liczba pojedyncza → ___|tramwajem|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „tramwaj” to „tramwajem”.
prz|formy|3|(bilet) → miejscownik, liczba pojedyncza → ___|bilecie|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „bilet” to „bilecie”.
prz|formy|3|(pisklę) → dopełniacz, liczba pojedyncza → ___|pisklęcia|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „pisklę” to „pisklęcia”.
prz|formy|3|(łąka) → celownik, liczba pojedyncza → ___|łące|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „łąka” to „łące”.
prz|formy|3|(torba) → biernik, liczba pojedyncza → ___|torbę|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „torba” to „torbę”.
prz|formy|3|(przejście) → narzędnik, liczba pojedyncza → ___|przejściem|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „przejście” to „przejściem”.
prz|formy|3|(młotek) → miejscownik, liczba pojedyncza → ___|młotku|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „młotek” to „młotku”.
prz|formy|3|(panda) → dopełniacz, liczba pojedyncza → ___|pandy|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „panda” to „pandy”.
prz|formy|3|(sklep) → celownik, liczba pojedyncza → ___|sklepowi|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „sklep” to „sklepowi”.
prz|formy|3|(jagoda) → biernik, liczba pojedyncza → ___|jagodę|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „jagoda” to „jagodę”.
prz|formy|3|(syn) → narzędnik, liczba pojedyncza → ___|synem|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „syn” to „synem”.
prz|formy|3|(kamizelka) → miejscownik, liczba pojedyncza → ___|kamizelce|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „kamizelka” to „kamizelce”.
prz|formy|3|(dąb) → dopełniacz, liczba pojedyncza → ___|dębu|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „dąb” to „dębu”.
prz|formy|3|(pagórek) → celownik, liczba pojedyncza → ___|pagórkowi|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „pagórek” to „pagórkowi”.
prz|formy|3|(skała) → biernik, liczba pojedyncza → ___|skałę|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „skała” to „skałę”.
prz|formy|3|(kościół) → narzędnik, liczba pojedyncza → ___|kościołem|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „kościół” to „kościołem”.
prz|formy|3|(plac) → miejscownik, liczba pojedyncza → ___|placu|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „plac” to „placu”.
prz|formy|3|(rozdział) → dopełniacz, liczba pojedyncza → ___|rozdziału|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „rozdział” to „rozdziału”.
prz|formy|3|(trawa) → celownik, liczba pojedyncza → ___|trawie|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „trawa” to „trawie”.
prz|formy|3|(kaczka) → biernik, liczba pojedyncza → ___|kaczkę|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „kaczka” to „kaczkę”.
prz|formy|3|(ścieżka) → narzędnik, liczba pojedyncza → ___|ścieżką|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „ścieżka” to „ścieżką”.
prz|formy|3|(rytm) → miejscownik, liczba pojedyncza → ___|rytmie|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „rytm” to „rytmie”.
prz|formy|3|(morze) → dopełniacz, liczba pojedyncza → ___|morza|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „morze” to „morza”.
prz|formy|3|(szal) → celownik, liczba pojedyncza → ___|szalowi|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „szal” to „szalowi”.
prz|formy|3|(roślina) → biernik, liczba pojedyncza → ___|roślinę|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „roślina” to „roślinę”.
prz|formy|3|(sznurek) → narzędnik, liczba pojedyncza → ___|sznurkiem|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „sznurek” to „sznurkiem”.
prz|formy|3|(podłoga) → miejscownik, liczba pojedyncza → ___|podłodze|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „podłoga” to „podłodze”.
prz|formy|3|(kolega) → dopełniacz, liczba pojedyncza → ___|kolegi|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „kolega” to „kolegi”.
prz|formy|3|(teatr) → celownik, liczba pojedyncza → ___|teatrowi|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „teatr” to „teatrowi”.
prz|formy|3|(odkrywca) → biernik, liczba pojedyncza → ___|odkrywcę|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „odkrywca” to „odkrywcę”.
prz|formy|3|(kieszeń) → narzędnik, liczba pojedyncza → ___|kieszenią|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „kieszeń” to „kieszenią”.
prz|formy|3|(powrót) → miejscownik, liczba pojedyncza → ___|powrocie|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „powrót” to „powrocie”.
prz|formy|3|(łopata) → dopełniacz, liczba pojedyncza → ___|łopaty|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „łopata” to „łopaty”.
prz|formy|3|(lalka) → celownik, liczba pojedyncza → ___|lalce|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „lalka” to „lalce”.
prz|formy|3|(bramka) → biernik, liczba pojedyncza → ___|bramkę|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „bramka” to „bramkę”.
prz|formy|3|(gruszka) → narzędnik, liczba pojedyncza → ___|gruszką|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „gruszka” to „gruszką”.
prz|formy|3|(gniazdo) → miejscownik, liczba pojedyncza → ___|gnieździe|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „gniazdo” to „gnieździe”.
prz|formy|5|(drzewko) → dopełniacz, liczba mnoga → ___|drzewek|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „drzewko” to „drzewek”.
prz|formy|5|(mieszkanie) → celownik, liczba mnoga → ___|mieszkaniom|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „mieszkanie” to „mieszkaniom”.
prz|formy|5|(zadanie) → biernik, liczba mnoga → ___|zadania|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „zadanie” to „zadania”.
prz|formy|5|(łąka) → narzędnik, liczba mnoga → ___|łąkami|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „łąka” to „łąkami”.
prz|formy|5|(koza) → miejscownik, liczba mnoga → ___|kozach|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „koza” to „kozach”.
prz|formy|5|(ryba) → dopełniacz, liczba mnoga → ___|ryb|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „ryba” to „ryb”.
prz|formy|5|(jaskinia) → celownik, liczba mnoga → ___|jaskiniom|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „jaskinia” to „jaskiniom”.
prz|formy|5|(gęś) → biernik, liczba mnoga → ___|gęsi|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „gęś” to „gęsi”.
prz|formy|5|(zdanie) → narzędnik, liczba mnoga → ___|zdaniami|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „zdanie” to „zdaniami”.
prz|formy|5|(kuchnia) → miejscownik, liczba mnoga → ___|kuchniach|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „kuchnia” to „kuchniach”.
prz|formy|5|(wynik) → dopełniacz, liczba mnoga → ___|wyników|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „wynik” to „wyników”.
prz|formy|5|(pociąg) → celownik, liczba mnoga → ___|pociągom|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „pociąg” to „pociągom”.
prz|formy|5|(narciarz) → biernik, liczba mnoga → ___|narciarzy|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „narciarz” to „narciarzy”.
prz|formy|5|(sąsiad) → narzędnik, liczba mnoga → ___|sąsiadami|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „sąsiad” to „sąsiadami”.
prz|formy|5|(dom) → miejscownik, liczba mnoga → ___|domach|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „dom” to „domach”.
prz|formy|5|(poduszka) → dopełniacz, liczba mnoga → ___|poduszek|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „poduszka” to „poduszek”.
prz|formy|5|(małpa) → celownik, liczba mnoga → ___|małpom|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „małpa” to „małpom”.
prz|formy|5|(silnik) → biernik, liczba mnoga → ___|silniki|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „silnik” to „silniki”.
prz|formy|5|(ciocia) → narzędnik, liczba mnoga → ___|ciociami|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „ciocia” to „ciociami”.
prz|formy|5|(poniedziałek) → miejscownik, liczba mnoga → ___|poniedziałkach|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „poniedziałek” to „poniedziałkach”.
prz|formy|5|(kościółek) → dopełniacz, liczba mnoga → ___|kościółków|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „kościółek” to „kościółków”.
prz|formy|5|(magnes) → celownik, liczba mnoga → ___|magnesom|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „magnes” to „magnesom”.
prz|formy|5|(miesiąc) → biernik, liczba mnoga → ___|miesiące|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „miesiąc” to „miesiące”.
prz|formy|5|(wiewiórka) → narzędnik, liczba mnoga → ___|wiewiórkami|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „wiewiórka” to „wiewiórkami”.
prz|formy|5|(aparat) → miejscownik, liczba mnoga → ___|aparatach|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „aparat” to „aparatach”.
prz|formy|5|(obrazek) → dopełniacz, liczba mnoga → ___|obrazków|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „obrazek” to „obrazków”.
prz|formy|5|(wnuczka) → celownik, liczba mnoga → ___|wnuczkom|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „wnuczka” to „wnuczkom”.
prz|formy|5|(źródło) → biernik, liczba mnoga → ___|źródła|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „źródło” to „źródła”.
prz|formy|5|(zawodniczka) → narzędnik, liczba mnoga → ___|zawodniczkami|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „zawodniczka” to „zawodniczkami”.
prz|formy|5|(kolano) → miejscownik, liczba mnoga → ___|kolanach|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „kolano” to „kolanach”.
prz|formy|5|(pędzel) → dopełniacz, liczba mnoga → ___|pędzli|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „pędzel” to „pędzli”.
prz|formy|5|(pałac) → celownik, liczba mnoga → ___|pałacom|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „pałac” to „pałacom”.
prz|formy|5|(przyjaciel) → biernik, liczba mnoga → ___|przyjaciół|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „przyjaciel” to „przyjaciół”.
prz|formy|5|(pasażer) → narzędnik, liczba mnoga → ___|pasażerami|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „pasażer” to „pasażerami”.
prz|formy|5|(rozdział) → miejscownik, liczba mnoga → ___|rozdziałach|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „rozdział” to „rozdziałach”.
prz|formy|5|(popołudnie) → dopełniacz, liczba mnoga → ___|popołudni|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „popołudnie” to „popołudni”.
prz|formy|5|(pędzel) → celownik, liczba mnoga → ___|pędzlom|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „pędzel” to „pędzlom”.
prz|formy|5|(ogród) → biernik, liczba mnoga → ___|ogrody|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „ogród” to „ogrody”.
prz|formy|5|(ciasteczko) → narzędnik, liczba mnoga → ___|ciasteczkami|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „ciasteczko” to „ciasteczkami”.
prz|formy|5|(wieża) → miejscownik, liczba mnoga → ___|wieżach|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „wieża” to „wieżach”.
prz|formy|5|(stadion) → dopełniacz, liczba mnoga → ___|stadionów|Pytania pomocnicze to „kogo? czego?”. Wymagana forma słowa „stadion” to „stadionów”.
prz|formy|5|(but) → celownik, liczba mnoga → ___|butom|Pytania pomocnicze to „komu? czemu?”. Wymagana forma słowa „but” to „butom”.
prz|formy|5|(koncert) → biernik, liczba mnoga → ___|koncerty|Pytania pomocnicze to „kogo? co?”. Wymagana forma słowa „koncert” to „koncerty”.
prz|formy|5|(tekst) → narzędnik, liczba mnoga → ___|tekstami|Pytania pomocnicze to „z kim? z czym?”. Wymagana forma słowa „tekst” to „tekstami”.
prz|formy|5|(przyjaciel) → miejscownik, liczba mnoga → ___|przyjaciołach|Pytania pomocnicze to „o kim? o czym?”. Wymagana forma słowa „przyjaciel” to „przyjaciołach”.
pm|rozp|4|Uzgodnij przymiotnik (biały) z rzeczownikiem. Narzędnik lp. → ___ obłokiem|białym|„białym obłokiem” to narzędnik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (silny) z rzeczownikiem. Celownik lp. → ___ wiatrowi|silnemu|„silnemu wiatrowi” to celownik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (nowy) z rzeczownikiem. Dopełniacz lp. → ___ roweru|nowego|„nowego roweru” to dopełniacz, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|3|Uzgodnij przymiotnik (niski) z rzeczownikiem. Mianownik lp. → ___ mur|niski|„niski mur” to mianownik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (gorący) z rzeczownikiem. Miejscownik lp. → ___ obiedzie|gorącym|„gorącym obiedzie” to miejscownik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (górski) z rzeczownikiem. Narzędnik lp. → ___ szlakiem|górskim|„górskim szlakiem” to narzędnik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (kolorowy) z rzeczownikiem. Celownik lp. → ___ balonowi|kolorowemu|„kolorowemu balonowi” to celownik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (okrągły) z rzeczownikiem. Dopełniacz lp. → ___ talerza|okrągłego|„okrągłego talerza” to dopełniacz, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|3|Uzgodnij przymiotnik (świeży) z rzeczownikiem. Mianownik lp. → ___ chleb|świeży|„świeży chleb” to mianownik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (ciemny) z rzeczownikiem. Miejscownik lp. → ___ lesie|ciemnym|„ciemnym lesie” to miejscownik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (ciekawy) z rzeczownikiem. Narzędnik lp. → ___ filmem|ciekawym|„ciekawym filmem” to narzędnik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (rodzinny) z rzeczownikiem. Celownik lp. → ___ spacerowi|rodzinnemu|„rodzinnemu spacerowi” to celownik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (niebieski) z rzeczownikiem. Dopełniacz lp. → ___ kubka|niebieskiego|„niebieskiego kubka” to dopełniacz, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|3|Uzgodnij przymiotnik (ostry) z rzeczownikiem. Mianownik lp. → ___ nóż|ostry|„ostry nóż” to mianownik, rodzaj męski. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (zielony) z rzeczownikiem. Miejscownik lp. → ___ trawie|zielonej|„zielonej trawie” to miejscownik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (głęboki) z rzeczownikiem. Narzędnik lp. → ___ rzeką|głęboką|„głęboką rzeką” to narzędnik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (wysoki) z rzeczownikiem. Celownik lp. → ___ wieży|wysokiej|„wysokiej wieży” to celownik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (słodki) z rzeczownikiem. Dopełniacz lp. → ___ gruszki|słodkiej|„słodkiej gruszki” to dopełniacz, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|3|Uzgodnij przymiotnik (niebieski) z rzeczownikiem. Mianownik lp. → ___ kurtka|niebieska|„niebieska kurtka” to mianownik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (stary) z rzeczownikiem. Miejscownik lp. → ___ mapie|starej|„starej mapie” to miejscownik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (krótki) z rzeczownikiem. Narzędnik lp. → ___ bajką|krótką|„krótką bajką” to narzędnik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (wakacyjny) z rzeczownikiem. Celownik lp. → ___ przygodzie|wakacyjnej|„wakacyjnej przygodzie” to celownik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (odważny) z rzeczownikiem. Dopełniacz lp. → ___ dziewczynki|odważnej|„odważnej dziewczynki” to dopełniacz, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|3|Uzgodnij przymiotnik (złoty) z rzeczownikiem. Mianownik lp. → ___ korona|złota|„złota korona” to mianownik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (długi) z rzeczownikiem. Miejscownik lp. → ___ przerwie|długiej|„długiej przerwie” to miejscownik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (trudny) z rzeczownikiem. Narzędnik lp. → ___ zagadką|trudną|„trudną zagadką” to narzędnik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (smaczny) z rzeczownikiem. Celownik lp. → ___ zupie|smacznej|„smacznej zupie” to celownik, rodzaj żeński. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (mały) z rzeczownikiem. Dopełniacz lp. → ___ okna|małego|„małego okna” to dopełniacz, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|3|Uzgodnij przymiotnik (głęboki) z rzeczownikiem. Mianownik lp. → ___ jezioro|głębokie|„głębokie jezioro” to mianownik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (zielony) z rzeczownikiem. Miejscownik lp. → ___ jabłku|zielonym|„zielonym jabłku” to miejscownik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (kolorowy) z rzeczownikiem. Narzędnik lp. → ___ pudełkiem|kolorowym|„kolorowym pudełkiem” to narzędnik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (trudny) z rzeczownikiem. Celownik lp. → ___ pytaniu|trudnemu|„trudnemu pytaniu” to celownik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (szkolny) z rzeczownikiem. Dopełniacz lp. → ___ boiska|szkolnego|„szkolnego boiska” to dopełniacz, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|3|Uzgodnij przymiotnik (drewniany) z rzeczownikiem. Mianownik lp. → ___ biurko|drewniane|„drewniane biurko” to mianownik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (wesoły) z rzeczownikiem. Miejscownik lp. → ___ dziecku|wesołym|„wesołym dziecku” to miejscownik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (zimowy) z rzeczownikiem. Narzędnik lp. → ___ ubraniem|zimowym|„zimowym ubraniem” to narzędnik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (rodzinny) z rzeczownikiem. Celownik lp. → ___ spotkaniu|rodzinnemu|„rodzinnemu spotkaniu” to celownik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (górski) z rzeczownikiem. Dopełniacz lp. → ___ schroniska|górskiego|„górskiego schroniska” to dopełniacz, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|3|Uzgodnij przymiotnik (dobry) z rzeczownikiem. Mianownik lp. → ___ rozwiązanie|dobre|„dobre rozwiązanie” to mianownik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
pm|rozp|4|Uzgodnij przymiotnik (zdrowy) z rzeczownikiem. Miejscownik lp. → ___ śniadaniu|zdrowym|„zdrowym śniadaniu” to miejscownik, rodzaj nijaki. Oba wyrazy mają tę samą liczbę i przypadek.
lb|form|4|Wpisz słownie liczebnik porządkowy (1., miejscownik lp.) → ___ stronie|pierwszej|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „pierwszej stronie”.
lb|form|5|Wpisz słownie liczebnik porządkowy (2., dopełniacz lp.) → ___ miejsca|drugiego|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „drugiego miejsca”.
lb|form|4|Wpisz słownie liczebnik porządkowy (3., narzędnik lp.) → ___ rozdziałem|trzecim|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „trzecim rozdziałem”.
lb|form|5|Wpisz słownie liczebnik porządkowy (4., celownik lp.) → ___ ławce|czwartej|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „czwartej ławce”.
lb|form|4|Wpisz słownie liczebnik porządkowy (5., miejscownik lp.) → ___ wagonie|piątym|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „piątym wagonie”.
lb|form|5|Wpisz słownie liczebnik porządkowy (6., dopełniacz lp.) → ___ piętra|szóstego|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „szóstego piętra”.
lb|form|4|Wpisz słownie liczebnik porządkowy (7., narzędnik lp.) → ___ godziną|siódmą|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „siódmą godziną”.
lb|form|5|Wpisz słownie liczebnik porządkowy (8., celownik lp.) → ___ przystankowi|ósmemu|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „ósmemu przystankowi”.
lb|form|4|Wpisz słownie liczebnik porządkowy (9., miejscownik lp.) → ___ oknie|dziewiątym|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „dziewiątym oknie”.
lb|form|5|Wpisz słownie liczebnik porządkowy (10., dopełniacz lp.) → ___ drużyny|dziesiątej|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „dziesiątej drużyny”.
lb|form|4|Wpisz słownie liczebnik porządkowy (11., narzędnik lp.) → ___ punktem|jedenastym|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „jedenastym punktem”.
lb|form|5|Wpisz słownie liczebnik porządkowy (12., celownik lp.) → ___ zdaniu|dwunastemu|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „dwunastemu zdaniu”.
lb|form|4|Wpisz słownie liczebnik porządkowy (13., miejscownik lp.) → ___ kartce|trzynastej|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „trzynastej kartce”.
lb|form|5|Wpisz słownie liczebnik porządkowy (14., dopełniacz lp.) → ___ wiersza|czternastego|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „czternastego wiersza”.
lb|form|4|Wpisz słownie liczebnik porządkowy (15., narzędnik lp.) → ___ pytaniem|piętnastym|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „piętnastym pytaniem”.
lb|form|5|Wpisz słownie liczebnik porządkowy (16., celownik lp.) → ___ minucie|szesnastej|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „szesnastej minucie”.
lb|form|4|Wpisz słownie liczebnik porządkowy (17., miejscownik lp.) → ___ tygodniu|siedemnastym|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „siedemnastym tygodniu”.
lb|form|5|Wpisz słownie liczebnik porządkowy (18., dopełniacz lp.) → ___ zadania|osiemnastego|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „osiemnastego zadania”.
lb|form|4|Wpisz słownie liczebnik porządkowy (19., narzędnik lp.) → ___ bramką|dziewiętnastą|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „dziewiętnastą bramką”.
lb|form|5|Wpisz słownie liczebnik porządkowy (20., celownik lp.) → ___ zeszytowi|dwudziestemu|Liczebnik porządkowy dopasowuje się do rzeczownika jak przymiotnik. Otrzymujemy „dwudziestemu zeszytowi”.
lb|form|4|Połącz liczebnik z rzeczownikiem (miejsce) → pięć ___|miejsc|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „pięć miejsc”.
lb|form|5|Połącz liczebnik z rzeczownikiem (ćwiczenie) → sześć ___|ćwiczeń|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „sześć ćwiczeń”.
lb|form|4|Połącz liczebnik z rzeczownikiem (ogłoszenie) → siedem ___|ogłoszeń|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „siedem ogłoszeń”.
lb|form|5|Połącz liczebnik z rzeczownikiem (deska) → osiem ___|desek|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „osiem desek”.
lb|form|4|Połącz liczebnik z rzeczownikiem (głos) → dziewięć ___|głosów|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „dziewięć głosów”.
lb|form|5|Połącz liczebnik z rzeczownikiem (bilet) → dziesięć ___|biletów|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „dziesięć biletów”.
lb|form|4|Połącz liczebnik z rzeczownikiem (piła) → jedenaście ___|pił|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „jedenaście pił”.
lb|form|5|Połącz liczebnik z rzeczownikiem (zeszyt) → dwanaście ___|zeszytów|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „dwanaście zeszytów”.
lb|form|4|Połącz liczebnik z rzeczownikiem (fontanna) → trzynaście ___|fontann|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „trzynaście fontann”.
lb|form|5|Połącz liczebnik z rzeczownikiem (przystanek) → czternaście ___|przystanków|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „czternaście przystanków”.
lb|form|4|Połącz liczebnik z rzeczownikiem (podręcznik) → piętnaście ___|podręczników|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „piętnaście podręczników”.
lb|form|5|Połącz liczebnik z rzeczownikiem (skrzyżowanie) → szesnaście ___|skrzyżowań|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „szesnaście skrzyżowań”.
lb|form|4|Połącz liczebnik z rzeczownikiem (sklep) → siedemnaście ___|sklepów|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „siedemnaście sklepów”.
lb|form|5|Połącz liczebnik z rzeczownikiem (klasa) → osiemnaście ___|klas|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „osiemnaście klas”.
lb|form|4|Połącz liczebnik z rzeczownikiem (ulica) → dziewiętnaście ___|ulic|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „dziewiętnaście ulic”.
lb|form|5|Połącz liczebnik z rzeczownikiem (źródło) → dwadzieścia ___|źródeł|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „dwadzieścia źródeł”.
lb|form|4|Połącz liczebnik z rzeczownikiem (płaszcz) → pięć ___|płaszczy|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „pięć płaszczy”.
lb|form|5|Połącz liczebnik z rzeczownikiem (sekunda) → sześć ___|sekund|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „sześć sekund”.
lb|form|4|Połącz liczebnik z rzeczownikiem (strój) → siedem ___|strojów|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „siedem strojów”.
lb|form|5|Połącz liczebnik z rzeczownikiem (korona) → osiem ___|koron|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „osiem koron”.
lb|form|4|Połącz liczebnik z rzeczownikiem (gąbka) → dziewięć ___|gąbek|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „dziewięć gąbek”.
lb|form|5|Połącz liczebnik z rzeczownikiem (tekst) → dziesięć ___|tekstów|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „dziesięć tekstów”.
lb|form|4|Połącz liczebnik z rzeczownikiem (kołdra) → jedenaście ___|kołder|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „jedenaście kołder”.
lb|form|5|Połącz liczebnik z rzeczownikiem (chatka) → dwanaście ___|chatek|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „dwanaście chatek”.
lb|form|4|Połącz liczebnik z rzeczownikiem (droga) → trzynaście ___|dróg|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „trzynaście dróg”.
lb|form|5|Połącz liczebnik z rzeczownikiem (przyjęcie) → czternaście ___|przyjęć|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „czternaście przyjęć”.
lb|form|4|Połącz liczebnik z rzeczownikiem (przedmiot) → piętnaście ___|przedmiotów|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „piętnaście przedmiotów”.
lb|form|5|Połącz liczebnik z rzeczownikiem (samolot) → szesnaście ___|samolotów|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „szesnaście samolotów”.
lb|form|4|Połącz liczebnik z rzeczownikiem (łóżko) → siedemnaście ___|łóżek|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „siedemnaście łóżek”.
lb|form|5|Połącz liczebnik z rzeczownikiem (wstążka) → osiemnaście ___|wstążek|Po tym liczebniku w mianowniku rzeczownik przyjmuje dopełniacz liczby mnogiej. Poprawnie piszemy „osiemnaście wstążek”.
zm|form|3|Odkładam ___ (ta, staranna polszczyzna pisana) lupę na półkę.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Odkładam tę lupę na półkę”.
zm|form|4|Tropiciele idą ___ (ta, staranna polszczyzna pisana) ścieżką.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Tropiciele idą tą ścieżką”.
zm|form|3|Podaj mi ___ (ta, staranna polszczyzna pisana) ściereczkę.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Podaj mi tę ściereczkę”.
zm|form|4|Napisz zdanie ___ (ta, staranna polszczyzna pisana) kredką.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Napisz zdanie tą kredką”.
zm|form|3|Pamiętam ___ (ta, staranna polszczyzna pisana) historię.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Pamiętam tę historię”.
zm|form|4|Zajmę się ___ (ta, staranna polszczyzna pisana) sprawą.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Zajmę się tą sprawą”.
zm|form|3|Wybieramy ___ (ta, staranna polszczyzna pisana) trasę.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Wybieramy tę trasę”.
zm|form|4|Płyniemy ___ (ta, staranna polszczyzna pisana) łodzią.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Płyniemy tą łodzią”.
zm|form|3|Podziwiam ___ (ta, staranna polszczyzna pisana) panoramę.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Podziwiam tę panoramę”.
zm|form|4|Pachnie ___ (ta, staranna polszczyzna pisana) samą herbatą.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Pachnie tą samą herbatą”.
zm|form|3|Włóż ___ (ta, staranna polszczyzna pisana) koszulę.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Włóż tę koszulę”.
zm|form|4|Napełnij dzbanek ___ (ta, staranna polszczyzna pisana) wodą.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Napełnij dzbanek tą wodą”.
zm|form|3|Znam ___ (ta, staranna polszczyzna pisana) melodię.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Znam tę melodię”.
zm|form|4|Zachwycam się ___ (ta, staranna polszczyzna pisana) rzeźbą.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Zachwycam się tą rzeźbą”.
zm|form|3|Widzę ___ (ta, staranna polszczyzna pisana) gwiazdę.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Widzę tę gwiazdę”.
zm|form|4|Pobawmy się ___ (ta, staranna polszczyzna pisana) piłką.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Pobawmy się tą piłką”.
zm|form|3|Zabierz ___ (ta, staranna polszczyzna pisana) latarkę.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Zabierz tę latarkę”.
zm|form|4|Martwię się ___ (ta, staranna polszczyzna pisana) wiadomością.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Martwię się tą wiadomością”.
zm|form|3|Przeczytaj ___ (ta, staranna polszczyzna pisana) instrukcję.|tę|W tym zdaniu potrzebujesz biernika. Wzorcowy zapis to „Przeczytaj tę instrukcję”.
zm|form|4|Kieruję ___ (ta, staranna polszczyzna pisana) drużyną.|tą|W tym zdaniu potrzebujesz narzędnika. Wzorcowy zapis to „Kieruję tą drużyną”.
zm|form|4|Pytam o ___ (on) codziennie.|niego|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Pytam o niego codziennie”.
zm|form|4|Wracamy od ___ (ona) wieczorem.|niej|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Wracamy od niej wieczorem”.
zm|form|4|Czekamy na ___ (oni) pod kinem.|nich|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Czekamy na nich pod kinem”.
zm|form|4|Stań za ___ (ona) w kolejce.|nią|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Stań za nią w kolejce”.
zm|form|4|Biegnę za ___ (on) do bramy.|nim|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Biegnę za nim do bramy”.
zm|form|4|To upominek dla ___ (one).|nich|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „To upominek dla nich”.
zm|form|4|Pamiętamy o ___ (ona).|niej|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Pamiętamy o niej”.
zm|form|4|Dzięki ___ (on) zdążyliśmy.|niemu|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Dzięki niemu zdążyliśmy”.
zm|form|4|Podróżuję z ___ (one).|nimi|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Podróżuję z nimi”.
zm|form|4|Tęsknię za ___ (ona).|nią|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Tęsknię za nią”.
zm|form|4|List dotarł do ___ (on).|niego|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „List dotarł do niego”.
zm|form|4|Rozmawiamy o ___ (oni) przy stole.|nich|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Rozmawiamy o nich przy stole”.
zm|form|4|Uczę się od ___ (ona).|niej|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Uczę się od niej”.
zm|form|4|Spaceruję z ___ (ono).|nim|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Spaceruję z nim”.
zm|form|4|Przyjaźnię się z ___ (oni).|nimi|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Przyjaźnię się z nimi”.
zm|form|4|Idziemy do ___ (ona) na obiad.|niej|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Idziemy do niej na obiad”.
zm|form|4|Myślę o ___ (on) ciepło.|nim|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Myślę o nim ciepło”.
zm|form|4|Potrzebuję od ___ (one) odpowiedzi.|nich|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Potrzebuję od nich odpowiedzi”.
zm|form|4|Kupiłam dla ___ (ono) zabawkę.|niego|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Kupiłam dla niego zabawkę”.
zm|form|4|Liczę na ___ (on).|niego|Po przyimku użyj formy zaczynającej się od n. Całe zdanie brzmi „Liczę na niego”.
`;

export const X12_PAIRS = `
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|posadzimy=1. os. lm.;narysuje=3. os. lp.;ozdobią=3. os. lm.;zmierzę=1. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|odejmujesz=2. os. lp.;rzeźbimy=1. os. lm.;leżycie=2. os. lm.;wybierają=3. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|rozłożę=1. os. lp.;pobudzą=3. os. lm.;zgrabicie=2. os. lm.;wypije=3. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|dopasowujesz=2. os. lp.;układa=3. os. lp.;dostrzegam=1. os. lp.;smażycie=2. os. lm.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|zgrabi=3. os. lp.;zdecydujesz=2. os. lp.;urosną=3. os. lm.;zadzwonimy=1. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|startujesz=2. os. lp.;odbieramy=1. os. lm.;tnie=3. os. lp.;wycinacie=2. os. lm.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|poproszą=3. os. lm.;przyjdziesz=2. os. lp.;zgasimy=1. os. lm.;skoczę=1. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|naprawiam=1. os. lp.;lepicie=2. os. lm.;jedziesz=2. os. lp.;obierają=3. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|posłucham=1. os. lp.;wystąpią=3. os. lm.;ogrzeje=3. os. lp.;wykopiemy=1. os. lm.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|przeliczasz=2. os. lp.;wspieramy=1. os. lm.;prowadzicie=2. os. lm.;dzwonią=3. os. lm.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|zaśniecie=2. os. lm.;odkryjesz=2. os. lp.;zgaszę=1. os. lp.;pozna=3. os. lp.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|trenujemy=1. os. lm.;kopie=3. os. lp.;parkujecie=2. os. lm.;pijesz=2. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|zmyjesz=2. os. lp.;wyrosnę=1. os. lp.;pchnie=3. os. lp.;przykleimy=1. os. lm.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|jedzą=3. os. lm.;dziękuję=1. os. lp.;obierasz=2. os. lp.;słyszycie=2. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|zaniesie=3. os. lp.;ulepisz=2. os. lp.;sprawdzimy=1. os. lm.;rozwiążą=3. os. lm.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|dzielisz=2. os. lp.;zamykacie=2. os. lm.;ubieramy=1. os. lm.;ratuje=3. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|wypijemy=1. os. lm.;wyciągną=3. os. lm.;uwierzy=3. os. lp.;zdecydujecie=2. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|powtarza=3. os. lp.;mówię=1. os. lp.;wbijacie=2. os. lm.;lubią=3. os. lm.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|wydrukujemy=1. os. lm.;poprosisz=2. os. lp.;otworzy=3. os. lp.;wyleczę=1. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|pytasz=2. os. lp.;wysyłacie=2. os. lm.;wraca=3. os. lp.;składają=3. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|odwiedzimy=1. os. lm.;zmyjecie=2. os. lm.;wykopie=3. os. lp.;odpowiesz=2. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|porównują=3. os. lm.;podnosi=3. os. lp.;badacie=2. os. lm.;marzymy=1. os. lm.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|wyciągniesz=2. os. lp.;przejdę=1. os. lp.;odleci=3. os. lp.;zapalicie=2. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|tańczę=1. os. lp.;mieszamy=1. os. lm.;ozdabiają=3. os. lm.;rozpoczyna=3. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|usłyszysz=2. os. lp.;wstaną=3. os. lm.;pomyślę=1. os. lp.;dopasujemy=1. os. lm.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|odejmuje=3. os. lp.;rozpoczynasz=2. os. lp.;ruszają=3. os. lm.;zgaduję=1. os. lp.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|odlecisz=2. os. lp.;wejdziemy=1. os. lm.;pokażecie=2. os. lm.;minę=1. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|nazywamy=1. os. lm.;wchodzisz=2. os. lp.;ustawia=3. os. lp.;marzycie=2. os. lm.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|skleicie=2. os. lm.;odstawisz=2. os. lp.;przyniesie=3. os. lp.;poprawią=3. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|podlewasz=2. os. lp.;trenujecie=2. os. lm.;myję=1. os. lp.;odgadujemy=1. os. lm.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|pogratuluję=1. os. lp.;zdecydują=3. os. lm.;wykąpiemy=1. os. lm.;zapali=3. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|tańczy=3. os. lp.;witasz=2. os. lp.;dostrzegacie=2. os. lm.;zapalam=1. os. lp.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|przyjadą=3. os. lm.;spakujemy=1. os. lm.;zapalisz=2. os. lp.;przeskoczę=1. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|pracują=3. os. lm.;kieruję=1. os. lp.;startuje=3. os. lp.;znacie=2. os. lm.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|poprosicie=2. os. lm.;rozłożysz=2. os. lp.;zaproszą=3. os. lm.;wyjmiemy=1. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|powtarzają=3. os. lm.;głaszczemy=1. os. lm.;maszeruje=3. os. lp.;pomagacie=2. os. lm.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|wyjdę=1. os. lp.;owinie=3. os. lp.;ogrzejemy=1. os. lm.;zgrabią=3. os. lm.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|witam=1. os. lp.;przegrywacie=2. os. lm.;skaczesz=2. os. lp.;gwiżdżą=3. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|zahamuje=3. os. lp.;sfotografują=3. os. lm.;ogrzejecie=2. os. lm.;zaśniemy=1. os. lm.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|gwiżdżesz=2. os. lp.;dzwoni=3. os. lp.;pamiętacie=2. os. lm.;wiążemy=1. os. lm.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|wyjmiecie=2. os. lm.;zapamiętamy=1. os. lm.;zamknie=3. os. lp.;pchniesz=2. os. lp.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|filmuję=1. os. lp.;budujesz=2. os. lp.;występuje=3. os. lp.;chronicie=2. os. lm.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|dopasuje=3. os. lp.;odbierzecie=2. os. lm.;uratują=3. os. lm.;wymienisz=2. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|zbiera=3. os. lp.;składasz=2. os. lp.;odgaduję=1. os. lp.;wiążą=3. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|naszkicujesz=2. os. lp.;zdejmiemy=1. os. lm.;sprawdzę=1. os. lp.;podkreślicie=2. os. lm.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|odbierają=3. os. lm.;odpowiadamy=1. os. lm.;dodaje=3. os. lp.;sprawdzasz=2. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|zahamują=3. os. lm.;opowie=3. os. lp.;odejdziemy=1. os. lm.;pobudzę=1. os. lp.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|siedzą=3. os. lm.;odkrywamy=1. os. lm.;zamawiacie=2. os. lm.;kupuję=1. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|podamy=1. os. lm.;ogrzeją=3. os. lm.;policzy=3. os. lp.;ruszę=1. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|sprzedaję=1. os. lp.;oddychasz=2. os. lp.;wkładamy=1. os. lm.;podnoszą=3. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|przeczytają=3. os. lm.;odgadniecie=2. os. lm.;zawołamy=1. os. lm.;zaśniesz=2. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|ważą=3. os. lm.;wiążecie=2. os. lm.;przynosi=3. os. lp.;pożyczasz=2. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|wymieni=3. os. lp.;włożę=1. os. lp.;chwycisz=2. os. lp.;ulepicie=2. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|wycinam=1. os. lp.;przeliczają=3. os. lm.;tłumaczymy=1. os. lm.;chwytasz=2. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|przeczytam=1. os. lp.;pojedziecie=2. os. lm.;rozłoży=3. os. lp.;uszyjesz=2. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|tniesz=2. os. lp.;zapraszam=1. os. lp.;gasicie=2. os. lm.;sznuruje=3. os. lp.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|dodasz=2. os. lp.;zawrócę=1. os. lp.;pożyczymy=1. os. lm.;pokaże=3. os. lp.|
cz|os|3|Połącz osobową formę czasownika z osobą i liczbą.|piszę=1. os. lp.;śledzisz=2. os. lp.;czytamy=1. os. lm.;wyjaśnia=3. os. lp.|
cz|os|4|Połącz osobową formę czasownika z osobą i liczbą.|wypiorę=1. os. lp.;pogratuluje=3. os. lp.;wysuszysz=2. os. lp.;zamkniecie=2. os. lm.|
cz|os|5|Połącz osobową formę czasownika z osobą i liczbą.|maszerujesz=2. os. lp.;mierzy=3. os. lp.;oznaczam=1. os. lp.;wędrujemy=1. os. lm.|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|sprzedała=sprzedać;ogłośmy=ogłosić;pchacie=pchać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|wchodzicie=wchodzić;pokazywali=pokazywać;odejmijmy=odjąć|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|oglądali=oglądać;zapłacę=zapłacić;pożyczmy=pożyczyć|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|odpoczęli=odpocząć;rzucą=rzucić;dam=dać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|śpiewają=śpiewać;porównywała=porównywać;ugotuję=ugotować|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|leczycie=leczyć;wiosłują=wiosłować;obejrzała=obejrzeć|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|zasiejmy=zasiać;zapisywała=zapisywać;klaśniecie=klasnąć|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|odlećmy=odlecieć;spacerowali=spacerować;zmywacie=zmywać|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|porównujmy=porównywać;ogrzewali=ogrzewać;zaparkuję=zaparkować|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|pokażą=pokazać;filmowali=filmować;pukam=pukać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|pobudziła=pobudzić;krzykną=krzyknąć;ubiorę=ubrać|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|usmażą=usmażyć;umyła=umyć;zaprosicie=zaprosić|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|podlewajmy=podlewać;gratulujecie=gratulować;poczekała=poczekać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|dziękujmy=dziękować;wręczali=wręczać;rozpoczynacie=rozpoczynać|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|owijajmy=owijać;wędrowali=wędrować;gratuluję=gratulować|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|dopasuję=dopasować;schłodzili=schłodzić;pokazują=pokazywać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|wybieram=wybierać;pokroiła=pokroić;zadzwonią=zadzwonić|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|myślicie=myśleć;szkicowała=szkicować;pożyczają=pożyczać|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|kopała=kopać;rozpocznijmy=rozpocząć;kupujecie=kupować|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|chrońmy=chronić;skoczycie=skoczyć;wracali=wracać|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|wołam=wołać;zanurkowali=zanurkować;zjedźmy=zjechać|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|sieją=siać;zważę=zważyć;przygotowywali=przygotowywać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|dostrzegała=dostrzegać;wysuszą=wysuszyć;dostarczam=dostarczać|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|dacie=dać;siekają=siekać;przeczytała=przeczytać|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|wkładajmy=wkładać;trenowała=trenować;chodzicie=chodzić|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|wozicie=wozić;zawiążmy=zawiązać;notowali=notować|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|zgadujmy=zgadywać;śpiewali=śpiewać;powtarzam=powtarzać|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|rozwiążę=rozwiązać;widzieli=widzieć;zapłacą=zapłacić|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|mieszają=mieszać;podziwiam=podziwiać;mierzyła=mierzyć|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|poprawiła=poprawić;wypierzecie=wyprać;pokolorują=pokolorować|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|uszyjecie=uszyć;odpoczęła=odpocząć;budujmy=budować|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|zmierzyli=zmierzyć;policzmy=policzyć;ogłaszacie=ogłaszać|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|umyjmy=umyć;lubię=lubić;klaskali=klaskać|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|odnajdywali=odnajdywać;ułożą=ułożyć;odpowiem=odpowiedzieć|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|zaproszę=zaprosić;odejmowała=odejmować;kosztują=kosztować|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|dostarczycie=dostarczyć;płaczą=płakać;wjechała=wjechać|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|głaskała=głaskać;karmmy=karmić;podnosicie=podnosić|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|odstawicie=odstawić;skakali=skakać;polubmy=polubić|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|nacisnę=nacisnąć;decydowali=decydować;łapmy=łapać|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|wyleczą=wyleczyć;urośli=urosnąć;poznam=poznać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|umyją=umyć;skończyła=skończyć;piorę=prać|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|podpisała=podpisać;dostarczają=dostarczać;sznurujecie=sznurować|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|zdecydujmy=zdecydować;zniknęła=zniknąć;podpiszecie=podpisać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|napiszmy=napisać;szli=iść;wiosłujecie=wiosłować|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|segreguję=segregować;porównywali=porównywać;dajmy=dać|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|czyścili=czyścić;dopłynę=dopłynąć;skaczą=skakać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|kochała=kochać;wyprasują=wyprasować;powitam=powitać|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|uporządkujecie=uporządkować;głaszczą=głaskać;usmażyła=usmażyć|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|przynośmy=przynosić;odkręcacie=odkręcać;wstała=wstać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|układali=układać;sklejacie=sklejać;wyjdźmy=wyjść|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|wjadę=wjechać;sprzątajmy=sprzątać;wysuszyli=wysuszyć|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|karmię=karmić;gasili=gasić;wyskoczą=wyskoczyć|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|odkręcała=odkręcać;zapalają=zapalać;żegluję=żeglować|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|zapłacicie=zapłacić;stworzą=stworzyć;wybierała=wybierać|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|zapiszecie=zapisać;klaśnijmy=klasnąć;lepiła=lepić|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|zanieśli=zanieść;czytacie=czytać;wchodźmy=wchodzić|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|sprzedam=sprzedać;składali=składać;chwyćmy=chwycić|
cz|nieos|3|Jaki bezokolicznik odpowiada każdej formie?|zapytam=zapytać;rozmawiają=rozmawiać;szukali=szukać|
cz|nieos|4|Jaki bezokolicznik odpowiada każdej formie?|zgrabiła=zgrabić;prowadzą=prowadzić;sieję=siać|
cz|nieos|5|Jaki bezokolicznik odpowiada każdej formie?|spakujecie=spakować;wygrywają=wygrywać;recytowała=recytować|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|pływać=pływanie;skakać=skakanie;biegać=bieganie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|rysować=rysowanie;czytać=czytanie;malować=malowanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|liczyć=liczenie;nucić=nucenie;śpiewać=śpiewanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|grać=granie;ćwiczyć=ćwiczenie;tańczyć=tańczenie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|lepić=lepienie;pisać=pisanie;budować=budowanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|gotować=gotowanie;rozmawiać=rozmawianie;szyć=szycie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|słuchać=słuchanie;tłumaczyć=tłumaczenie;patrzeć=patrzenie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|oglądać=oglądanie;widzieć=widzenie;słyszeć=słyszenie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|wybierać=wybieranie;myśleć=myślenie;mierzyć=mierzenie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|zgadywać=zgadywanie;ważyć=ważenie;szukać=szukanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|pytać=pytanie;odpowiadać=odpowiadanie;zbierać=zbieranie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|podlewać=podlewanie;układać=układanie;sprzątać=sprzątanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|siać=sianie;sadzić=sadzenie;kopać=kopanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|jeździć=jeżdżenie;kierować=kierowanie;chodzić=chodzenie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|nosić=noszenie;prowadzić=prowadzenie;wozić=wożenie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|otwierać=otwieranie;pakować=pakowanie;zamykać=zamykanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|rzucać=rzucanie;chwytać=chwytanie;trzymać=trzymanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|składać=składanie;łapać=łapanie;pchać=pchanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|owijać=owijanie;rozkładać=rozkładanie;wiązać=wiązanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|sklejać=sklejanie;dziękować=dziękowanie;pomagać=pomaganie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|gratulować=gratulowanie;opowiadać=opowiadanie;witać=witanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|zapraszać=zapraszanie;odwiedzać=odwiedzanie;rozumieć=rozumienie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|marzyć=marzenie;pamiętać=pamiętanie;lubić=lubienie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|kochać=kochanie;mieszkać=mieszkanie;czekać=czekanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|spać=spanie;pracować=pracowanie;odpoczywać=odpoczywanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|kroić=krojenie;pić=picie;siekać=siekanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|obierać=obieranie;mieszać=mieszanie;smażyć=smażenie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|nalewać=nalewanie;próbować=próbowanie;kosztować=kosztowanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|dawać=dawanie;kupować=kupowanie;dzielić=dzielenie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|zamawiać=zamawianie;sprzedawać=sprzedawanie;płacić=płacenie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|dostarczać=dostarczanie;wysyłać=wysyłanie;odbierać=odbieranie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|wymieniać=wymienianie;pożyczać=pożyczanie;pilnować=pilnowanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|chronić=chronienie;wspierać=wspieranie;obserwować=obserwowanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|leczyć=leczenie;szanować=szanowanie;ratować=ratowanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|uczyć=uczenie;obliczać=obliczanie;sprawdzać=sprawdzanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|poprawiać=poprawianie;podkreślać=podkreślanie;powtarzać=powtarzanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|drukować=drukowanie;notować=notowanie;zapisywać=zapisywanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|wyjaśniać=wyjaśnianie;porównywać=porównywanie;podpisywać=podpisywanie|
sl|bud|4|Połącz czasownik z utworzoną od niego nazwą czynności.|badać=badanie;spacerować=spacerowanie;wędrować=wędrowanie|
sl|bud|5|Połącz czasownik z utworzoną od niego nazwą czynności.|mijać=mijanie;wracać=wracanie;skręcać=skręcanie|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|drewno=drewniany;klucz=kluczyk;drzewo=drzewko|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|szkło=szklany;okno=okienko;płot=płotek|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|lustro=lusterko;list=liścik;glina=gliniany|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|most=mostek;wełna=wełniany;wiadro=wiaderko|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|wóz=wózek;metal=metalowy;krzesło=krzesełko|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|złoto=złoty;auto=autko;but=bucik|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|srebro=srebrny;gniazdo=gniazdko;szal=szalik|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|kosz=koszyk;jabłko=jabłuszko;skóra=skórzany|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|oko=oczko;chłopiec=chłopczyk;guma=gumowy|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|ucho=uszko;ząb=ząbek;stal=stalowy|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|noc=nocny;nauczyciel=nauczycielka;pies=piesek|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|ptak=ptaszek;aktor=aktorka;dzień=dzienny|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|wilk=wilczek;rok=roczny;lekarz=lekarka|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|smok=smoczek;kucharz=kucharka;miesiąc=miesięczny|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|lis=lisek;tydzień=tygodniowy;pisarz=pisarka|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|jeż=jeżyk;jesień=jesienny;malarz=malarka|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|uczeń=uczennica;koń=konik;wiosna=wiosenny|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|lato=letni;baran=baranek;autor=autorka|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|zając=zajączek;student=studentka;wieczór=wieczorny|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|tancerz=tancerka;motyl=motylek;godzina=godzinowy|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|mleko=mleczny;szafa=szafka;gitarzysta=gitarzystka|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|pianista=pianistka;lampa=lampka;sól=solny|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|łyżka=łyżeczka;dziennikarz=dziennikarka;owoc=owocowy|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|miska=miseczka;grzyb=grzybowy;fryzjer=fryzjerka|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|piłka=piłeczka;pilot=pilotka;śliwka=śliwkowy|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|torba=torebka;trener=trenerka;marchewka=marchewkowy|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|lalka=laleczka;fotograf=fotografka;truskawka=truskawkowy|
sl|rodz|3|Dopasuj wyrazy należące do wspólnej rodziny.|rysa=ryska;poeta=poetka;czekolada=czekoladowy|
sl|rodz|4|Dopasuj wyrazy należące do wspólnej rodziny.|skrzypek=skrzypaczka;cytryna=cytrynowy;wstążka=wstążeczka|
sl|rodz|5|Dopasuj wyrazy należące do wspólnej rodziny.|malina=malinowy;rowerzysta=rowerzystka;mapa=mapka|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|zwycięstwie=miejscownik;melodię=biernik;bankowi=celownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|schroniskiem=narzędnik;imienia=dopełniacz;widzowi=celownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|chatki=dopełniacz;filmowi=celownik;uśmiechem=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|cieście=miejscownik;strojowi=celownik;spotkaniem=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|kurtkę=biernik;krzakiem=narzędnik;jabłka=dopełniacz|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|minutę=biernik;ogniowi=celownik;roweru=dopełniacz|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|skrzydle=miejscownik;kredki=dopełniacz;trąbkę=biernik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|łąki=dopełniacz;dachowi=celownik;sukienkę=biernik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|drzewie=miejscownik;odwagi=dopełniacz;pociągowi=celownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|górnikowi=celownik;patelnię=biernik;samochodem=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|popołudnia=dopełniacz;obrazem=narzędnik;palcie=miejscownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|koncertu=dopełniacz;przerwę=biernik;ubraniem=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|bajkę=biernik;pędzlowi=celownik;mydle=miejscownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|kajakowi=celownik;pocztą=narzędnik;cieple=miejscownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|pięknie=miejscownik;kierowcę=biernik;kanapki=dopełniacz|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|siodle=miejscownik;śniegowi=celownik;zawodniczkę=biernik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|muzykowi=celownik;drewnie=miejscownik;marchewkę=biernik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|futru=celownik;mlekiem=narzędnik;oknie=miejscownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|dolinę=biernik;kościółka=dopełniacz;stroną=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|mięsie=miejscownik;rękawiczką=narzędnik;legendę=biernik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|apteki=dopełniacz;kolarzowi=celownik;piętrze=miejscownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|lodówki=dopełniacz;futrze=miejscownik;spokojowi=celownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|dymowi=celownik;srebrze=miejscownik;imieniem=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|parasolem=narzędnik;dworcowi=celownik;szuflady=dopełniacz|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|lata=dopełniacz;kolejarzem=narzędnik;księżycowi=celownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|porankowi=celownik;źródle=miejscownik;materaca=dopełniacz|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|zupę=biernik;kamieniem=narzędnik;turniejowi=celownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|podłogę=biernik;gardle=miejscownik;pagórka=dopełniacz|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|niebie=miejscownik;ciału=celownik;zwycięstwa=dopełniacz|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|godzinę=biernik;bagnie=miejscownik;okładką=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|pokojowi=celownik;wiadrze=miejscownik;mewę=biernik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|maśle=miejscownik;kapeluszowi=celownik;nocą=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|życia=dopełniacz;workiem=narzędnik;lecie=miejscownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|cukrowi=celownik;teczki=dopełniacz;krześle=miejscownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|kinie=miejscownik;deseru=dopełniacz;pogodę=biernik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|zdziwienia=dopełniacz;kucharzowi=celownik;kolanie=miejscownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|palta=dopełniacz;aptekę=biernik;piekarzowi=celownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|pasażerem=narzędnik;paprykę=biernik;ramienia=dopełniacz|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|mrozem=narzędnik;święcie=miejscownik;łyżkę=biernik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|konkursu=dopełniacz;ręcznikowi=celownik;farbą=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|bogactwie=miejscownik;falę=biernik;głosu=dopełniacz|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|żelazie=miejscownik;pianistkę=biernik;szumem=narzędnik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|parkiem=narzędnik;spektaklowi=celownik;stokrotkę=biernik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|miarkę=biernik;spaceru=dopełniacz;piórze=miejscownik|
prz|formy|4|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie pojedynczej.|konkursowi=celownik;jeziorze=miejscownik;latarnię=biernik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|spotkaniom=celownik;przystankach=miejscownik;balonów=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|fotografami=narzędnik;cukierniach=miejscownik;krzakom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|gwoździ=dopełniacz;piątkach=miejscownik;ruchami=narzędnik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|zdań=dopełniacz;tekstom=celownik;schroniskach=miejscownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|piątków=dopełniacz;sarnom=celownik;wiertarkach=miejscownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|kościółkach=miejscownik;rynkami=narzędnik;zawodniczkom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|muzykami=narzędnik;miejsc=dopełniacz;szkołach=miejscownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|poetach=miejscownik;autorom=celownik;czytelnikami=narzędnik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|widzom=celownik;ratownikach=miejscownik;piekarzami=narzędnik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|zegarami=narzędnik;zagadkom=celownik;sznurków=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|księgarniach=miejscownik;teatrami=narzędnik;torebkom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|balkonach=miejscownik;kierowcom=celownik;ogniskami=narzędnik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|bagnach=miejscownik;mew=dopełniacz;fletom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|miskami=narzędnik;znaczków=dopełniacz;marynarzom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|ulicom=celownik;gazetach=miejscownik;papierów=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|przerw=dopełniacz;szczotkom=celownik;teczkach=miejscownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|słownikami=narzędnik;łąkom=celownik;koleżanek=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|siodłach=miejscownik;gumkami=narzędnik;piżamom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|pagórkach=miejscownik;motorom=celownik;łóżek=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|łopatom=celownik;zwycięstwami=narzędnik;czapeczek=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|wstążkom=celownik;piórach=miejscownik;zagadek=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|spódnicach=miejscownik;butelek=dopełniacz;aktorom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|kociętach=miejscownik;kuzynami=narzędnik;serom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|fasolami=narzędnik;nożach=miejscownik;obliczeń=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|budkami=narzędnik;stokrotkach=miejscownik;dźwięków=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|budowniczym=celownik;telefonami=narzędnik;piekarników=dopełniacz|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|aptek=dopełniacz;strumieniami=narzędnik;paltom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|przedstawień=dopełniacz;świecami=narzędnik;hutnikach=miejscownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|kanap=dopełniacz;przyjęciach=miejscownik;wujkom=celownik|
prz|formy|5|Połącz formę z nazwą przypadku. Wszystkie wyrazy są w liczbie mnogiej.|przygód=dopełniacz;ekranami=narzędnik;zabawach=miejscownik|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|badacz=badacze;kuchnia=kuchnie;miejsce=miejsca|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|ćwiczenie=ćwiczenia;ogłoszenie=ogłoszenia;deska=deski|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|piła=piły;głos=głosy;bilet=bilety|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|stacja=stacje;zeszyt=zeszyty;fontanna=fontanny|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|skrzyżowanie=skrzyżowania;przystanek=przystanki;podręcznik=podręczniki|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|sklep=sklepy;nauczyciel=nauczyciele;klasa=klasy|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|płaszcz=płaszcze;źródło=źródła;ulica=ulice|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|sekunda=sekundy;strój=stroje;księgarnia=księgarnie|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|korona=korony;gąbka=gąbki;tekst=teksty|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|chatka=chatki;stolarz=stolarze;kołdra=kołdry|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|przedmiot=przedmioty;przyjęcie=przyjęcia;droga=drogi|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|samolot=samoloty;łóżko=łóżka;wstążka=wstążki|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|piosenkarka=piosenkarki;sznurek=sznurki;długopis=długopisy|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|plan=plany;małpa=małpy;litera=litery|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|miarka=miarki;marchewka=marchewki;rzeźbiarz=rzeźbiarze|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|szal=szale;gruszka=gruszki;podróżnik=podróżnicy|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|gwiazda=gwiazdy;szafka=szafki;kościół=kościoły|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|kura=kury;doniczka=doniczki;teatr=teatry|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|radio=radia;piec=piece;guzik=guziki|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|zadanie=zadania;dolina=doliny;wiersz=wiersze|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|stokrotka=stokrotki;rowerzysta=rowerzyści;jagnię=jagnięta|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|rower=rowery;wiewiórka=wiewiórki;magnes=magnesy|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|chłopiec=chłopcy;poniedziałek=poniedziałki;krowa=krowy|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|ramię=ramiona;harcerz=harcerze;mieszkanie=mieszkania|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|gęś=gęsi;kwiat=kwiaty;plac=place|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|ognisko=ogniska;patelnia=patelnie;piosenka=piosenki|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|trąbka=trąbki;słowo=słowa;parasolka=parasolki|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|przerwa=przerwy;koc=koce;zdanie=zdania|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|kamienica=kamienice;księżyc=księżyce;wnuk=wnukowie|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|wioska=wioski;łyżka=łyżki;pociąg=pociągi|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|sałata=sałaty;kanapka=kanapki;cyfra=cyfry|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|czapka=czapki;czajnik=czajniki;płot=płoty|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|sosna=sosny;łąka=łąki;pustynia=pustynie|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|wyścig=wyścigi;wiosna=wiosny;sala=sale|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|pędzel=pędzle;szpitalik=szpitaliki;filiżanka=filiżanki|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|deser=desery;szkoła=szkoły;butelka=butelki|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|wieża=wieże;pasek=paski;przejście=przejścia|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|serce=serca;cukiernik=cukiernicy;łańcuch=łańcuchy|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|pisklę=pisklęta;kurtka=kurtki;córka=córki|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|trener=trenerzy;komputer=komputery;koperta=koperty|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|wędrowiec=wędrowcy;okładka=okładki;hutnik=hutnicy|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|kartka=kartki;podróżniczka=podróżniczki;osa=osy|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|materac=materace;brzoza=brzozy;kamizelka=kamizelki|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|melodia=melodie;marynarz=marynarze;fortepian=fortepiany|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|kołnierz=kołnierze;chwila=chwile;tancerz=tancerze|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|miasto=miasta;zabawa=zabawy;poduszka=poduszki|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|ścieżka=ścieżki;pianistka=pianistki;szczotka=szczotki|
rz|rodz|4|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|szuflada=szuflady;pomysł=pomysły;drużyna=drużyny|
rz|rodz|2|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|rytm=rytmy;podwórko=podwórka;hotel=hotele|
rz|rodz|3|Połącz mianownik liczby pojedynczej z mianownikiem liczby mnogiej.|zagadka=zagadki;podróż=podróże;turysta=turyści|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „stary most” do przypadków w liczbie pojedynczej.|starym=narzędnik;stary=mianownik;starego=dopełniacz|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „ciężki plecak” do przypadków w liczbie pojedynczej.|ciężki=mianownik;ciężkim=narzędnik;ciężkiego=dopełniacz|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „piękny widok” do przypadków w liczbie pojedynczej.|pięknego=dopełniacz;piękny=mianownik;pięknym=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „cichy pokój” do przypadków w liczbie pojedynczej.|cichym=narzędnik;cichego=dopełniacz;cichy=mianownik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „mały statek” do przypadków w liczbie pojedynczej.|mały=mianownik;małego=dopełniacz;małym=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „wielki dom” do przypadków w liczbie pojedynczej.|wielki=mianownik;wielkim=narzędnik;wielkiego=dopełniacz|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „czerwony autobus” do przypadków w liczbie pojedynczej.|czerwony=mianownik;czerwonego=dopełniacz;czerwonym=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „zielony park” do przypadków w liczbie pojedynczej.|zielonym=narzędnik;zielonego=dopełniacz;zielony=mianownik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „mokry ręcznik” do przypadków w liczbie pojedynczej.|mokry=mianownik;mokrym=narzędnik;mokrego=dopełniacz|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „duży port” do przypadków w liczbie pojedynczej.|duży=mianownik;dużego=dopełniacz;dużym=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „letni deszcz” do przypadków w liczbie pojedynczej.|letniego=dopełniacz;letnim=narzędnik;letni=mianownik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „wełniany sweter” do przypadków w liczbie pojedynczej.|wełniany=mianownik;wełnianym=narzędnik;wełnianego=dopełniacz|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „długi list” do przypadków w liczbie pojedynczej.|długi=mianownik;długiego=dopełniacz;długim=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „czarna owca” do przypadków w liczbie pojedynczej.|czarnej=dopełniacz;czarną=narzędnik;czarna=mianownik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „piękna piosenka” do przypadków w liczbie pojedynczej.|piękna=mianownik;pięknej=dopełniacz;piękną=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „pełna torba” do przypadków w liczbie pojedynczej.|pełna=mianownik;pełnej=dopełniacz;pełną=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „cicha ulica” do przypadków w liczbie pojedynczej.|cichej=dopełniacz;cicha=mianownik;cichą=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „lekka piłka” do przypadków w liczbie pojedynczej.|lekkiej=dopełniacz;lekka=mianownik;lekką=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „zimowa czapka” do przypadków w liczbie pojedynczej.|zimowej=dopełniacz;zimową=narzędnik;zimowa=mianownik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „błękitna wstążka” do przypadków w liczbie pojedynczej.|błękitnej=dopełniacz;błękitna=mianownik;błękitną=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „jasna gwiazda” do przypadków w liczbie pojedynczej.|jasna=mianownik;jasną=narzędnik;jasnej=dopełniacz|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „wąska ławka” do przypadków w liczbie pojedynczej.|wąska=mianownik;wąskiej=dopełniacz;wąską=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „zabawna historia” do przypadków w liczbie pojedynczej.|zabawnej=dopełniacz;zabawną=narzędnik;zabawna=mianownik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „szkolna wycieczka” do przypadków w liczbie pojedynczej.|szkolna=mianownik;szkolnej=dopełniacz;szkolną=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „drewniana łódka” do przypadków w liczbie pojedynczej.|drewniana=mianownik;drewnianej=dopełniacz;drewnianą=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „poranna mgła” do przypadków w liczbie pojedynczej.|poranna=mianownik;porannej=dopełniacz;poranną=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „wysokie drzewo” do przypadków w liczbie pojedynczej.|wysokie=mianownik;wysokiego=dopełniacz;wysokim=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „spokojne morze” do przypadków w liczbie pojedynczej.|spokojnego=dopełniacz;spokojne=mianownik;spokojnym=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „wygodne krzesło” do przypadków w liczbie pojedynczej.|wygodne=mianownik;wygodnego=dopełniacz;wygodnym=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „nowe radio” do przypadków w liczbie pojedynczej.|nowe=mianownik;nowego=dopełniacz;nowym=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „smaczne ciasto” do przypadków w liczbie pojedynczej.|smaczne=mianownik;smacznego=dopełniacz;smacznym=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „krótkie zdanie” do przypadków w liczbie pojedynczej.|krótkie=mianownik;krótkim=narzędnik;krótkiego=dopełniacz|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „duże miasto” do przypadków w liczbie pojedynczej.|duże=mianownik;dużego=dopełniacz;dużym=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „świeże masło” do przypadków w liczbie pojedynczej.|świeże=mianownik;świeżym=narzędnik;świeżego=dopełniacz|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „okrągłe wiadro” do przypadków w liczbie pojedynczej.|okrągłe=mianownik;okrągłego=dopełniacz;okrągłym=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „jasne światło” do przypadków w liczbie pojedynczej.|jasne=mianownik;jasnego=dopełniacz;jasnym=narzędnik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „sportowe wydarzenie” do przypadków w liczbie pojedynczej.|sportowe=mianownik;sportowego=dopełniacz;sportowym=narzędnik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „wiosenne słońce” do przypadków w liczbie pojedynczej.|wiosennego=dopełniacz;wiosennym=narzędnik;wiosenne=mianownik|
pm|rozp|4|Dopasuj formy przymiotnika z połączenia „ciemne mieszkanie” do przypadków w liczbie pojedynczej.|ciemnego=dopełniacz;ciemnym=narzędnik;ciemne=mianownik|
pm|rozp|5|Dopasuj formy przymiotnika z połączenia „ptasie gniazdo” do przypadków w liczbie pojedynczej.|ptasim=narzędnik;ptasie=mianownik;ptasiego=dopełniacz|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|wczesny=wcześnie;zabawny=zabawnie;wyraźny=wyraźnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|zwinny=zwinnie;wytrwały=wytrwale;przyjemny=przyjemnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|wąski=wąsko;gorzki=gorzko;wesoły=wesoło|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|silny=silnie;gęsty=gęsto;sprawny=sprawnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|wspólny=wspólnie;mądry=mądrze;płytki=płytko|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|późny=późno;zły=źle;szybki=szybko|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|serdeczny=serdecznie;wysoki=wysoko;pilny=pilnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|kwaśny=kwaśno;słodki=słodko;szczery=szczerze|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|długi=długo;daleki=daleko;wygodny=wygodnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|trwały=trwale;płynny=płynnie;solidny=solidnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|dokładny=dokładnie;spokojny=spokojnie;śmieszny=śmiesznie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|pewny=pewnie;cierpliwy=cierpliwie;ostry=ostro|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|dumny=dumnie;lekki=lekko;jasny=jasno|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|ciekawy=ciekawie;ciepły=ciepło;punktualny=punktualnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|krótki=krótko;niski=nisko;szeroki=szeroko|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|trudny=trudno;głęboki=głęboko;ładny=ładnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|ciemny=ciemno;ciężki=ciężko;delikatny=delikatnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|bliski=blisko;odważny=odważnie;poprawny=poprawnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|powolny=powoli;dobry=dobrze;staranny=starannie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|dziwny=dziwnie;smutny=smutno;gładki=gładko|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|słuszny=słusznie;grzeczny=grzecznie;słaby=słabo|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|piękny=pięknie;uprzejmy=uprzejmie;ostrożny=ostrożnie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|głośny=głośno;uważny=uważnie;pracowity=pracowicie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|skromny=skromnie;radosny=radośnie;równy=równo|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|dzielny=dzielnie;krzywy=krzywo;wolny=wolno|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|bezpieczny=bezpiecznie;uczciwy=uczciwie;smaczny=smacznie|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|śmiały=śmiało;zdrowy=zdrowo;głupi=głupio|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|życzliwy=życzliwie;łatwy=łatwo;wspaniały=wspaniale|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|zimny=zimno;miły=miło;prosty=prosto|
ps|pp|3|Połącz przymiotnik z odpowiadającym mu przysłówkiem.|cichy=cicho;wyjątkowy=wyjątkowo;chętny=chętnie|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|biegną szybko=biegną;wysokie drzewo=drzewo;zazdrości talentu=zazdrości|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|rośnie powoli=rośnie;pragnie ciszy=pragnie;małe okno=okno|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|słoneczne lato=lato;uczy się wiersza=uczy się;świeci jasno=świeci|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|żałuje decyzji=żałuje;pracuje sprawnie=pracuje;spokojne morze=morze|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|żąda wyjaśnień=żąda;odpowiada poprawnie=odpowiada;głębokie jezioro=jezioro|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|zachowuje się grzecznie=zachowuje;jasne niebo=niebo;potrzebuję rady=potrzebuję|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|szukam okularów=szukam;wygodne krzesło=krzesło;prosi uprzejmie=prosi|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|zielone jabłko=jabłko;słucham koncertu=słucham;skacze wysoko=skacze|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|jeździ ostrożnie=jeździ;pilnuję bagażu=pilnuję;stare lustro=lustro|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|pisze czytelnie=pisze;nowe radio=radio;unikam korków=unikam|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|doradza klientce=doradza;kolorowe pudełko=pudełko;gra dokładnie=gra|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|słucha uważnie=słucha;przeszkadza uczniom=przeszkadza;zimne mleko=mleko|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|ocenia sprawiedliwie=ocenia;smaczne ciasto=ciasto;zaprzecza plotkom=zaprzecza|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|ćwiczy pilnie=ćwiczy;trudne pytanie=pytanie;przeciwstawia się przemocy=przeciwstawia się|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|walczy dzielnie=walczy;piękne imię=imię;przyglądam się ptakom=przyglądam się|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|krótkie zdanie=zdanie;śpi spokojnie=śpi;dziękuję trenerce=dziękuję|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|szkolne boisko=boisko;myśli logicznie=myśli;pomagam dziadkowi=pomagam|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|tańczy rytmicznie=tańczy;miękkie łóżko=łóżko;kibicuję zawodnikom=kibicuję|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|śpiewa donośnie=śpiewa;duże miasto=miasto;ufam lekarce=ufam|
zw|nad@6-8|4|Wskaż człon nadrzędny każdego połączenia.|szuka wytrwale=szuka;drewniane biurko=biurko;gratulujemy rodzicom=gratulujemy|
fo|syl|2|Dopasuj słowo do liczby sylab.|zapłacić=3;brzeg=1;słaby=2|
fo|syl|3|Dopasuj słowo do liczby sylab.|jeść=1;pagórek=3;deser=2|
fo|syl|4|Dopasuj słowo do liczby sylab.|prasować=3;prosto=2;tekst=1|
fo|syl|2|Dopasuj słowo do liczby sylab.|zatańczyć=3;pchnąć=1;zdrowy=2|
fo|syl|3|Dopasuj słowo do liczby sylab.|apteka=3;wyjść=1;gorzko=2|
fo|syl|4|Dopasuj słowo do liczby sylab.|gorzki=2;spódnica=3;mróz=1|
fo|syl|2|Dopasuj słowo do liczby sylab.|podkreślić=3;palma=2;wnuk=1|
fo|syl|3|Dopasuj słowo do liczby sylab.|dno=1;ostro=2;łopata=3|
fo|syl|4|Dopasuj słowo do liczby sylab.|czesać=2;klucz=1;filmować=3|
fo|syl|2|Dopasuj słowo do liczby sylab.|kolarz=2;próbować=3;głos=1|
fo|syl|3|Dopasuj słowo do liczby sylab.|szlak=1;filmowy=3;skała=2|
fo|syl|4|Dopasuj słowo do liczby sylab.|powolny=3;płytko=2;iść=1|
fo|syl|2|Dopasuj słowo do liczby sylab.|posadzić=3;wstać=1;mapa=2|
fo|syl|3|Dopasuj słowo do liczby sylab.|but=1;lądować=3;plakat=2|
fo|syl|4|Dopasuj słowo do liczby sylab.|dać=1;przyjemny=3;chodnik=2|
fo|syl|2|Dopasuj słowo do liczby sylab.|sprzątać=2;błąd=1;zbudować=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|pchać=1;pszczoła=2;startować=3|
fo|syl|4|Dopasuj słowo do liczby sylab.|morski=2;wzór=1;odkrywca=3|
fo|syl|2|Dopasuj słowo do liczby sylab.|liść=1;dostrzec=2;nacisnąć=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|gęś=1;wichura=3;puchar=2|
fo|syl|4|Dopasuj słowo do liczby sylab.|trener=2;rytm=1;podkreślać=3|
fo|syl|2|Dopasuj słowo do liczby sylab.|widz=1;chwila=2;oglądać=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|zdjąć=1;zgrabić=2;pokazać=3|
fo|syl|4|Dopasuj słowo do liczby sylab.|wyleczyć=3;pukać=2;kask=1|
fo|syl|2|Dopasuj słowo do liczby sylab.|syty=2;chleb=1;przegrywać=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|łąka=2;park=1;gazeta=3|
fo|syl|4|Dopasuj słowo do liczby sylab.|szum=1;wolność=2;butelka=3|
fo|syl|2|Dopasuj słowo do liczby sylab.|port=1;szklany=2;aparat=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|zmywać=2;aptekarz=3;dąb=1|
fo|syl|4|Dopasuj słowo do liczby sylab.|hutnik=2;dach=1;pracować=3|
fo|syl|2|Dopasuj słowo do liczby sylab.|pożyczać=3;chwycić=2;sprzęt=1|
fo|syl|3|Dopasuj słowo do liczby sylab.|znać=1;duży=2;parasol=3|
fo|syl|4|Dopasuj słowo do liczby sylab.|dobro=2;majsterkować=4;parkować=3|
fo|syl|2|Dopasuj słowo do liczby sylab.|językowy=4;zjechać=2;zapraszać=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|obliczyć=3;szybko=2;rozpoczynać=4|
fo|syl|4|Dopasuj słowo do liczby sylab.|fontanna=3;szkolny=2;zapisywać=4|
fo|syl|2|Dopasuj słowo do liczby sylab.|lubić=2;odgadywać=4;walizka=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|śliwka=2;decydować=4;pogodny=3|
fo|syl|4|Dopasuj słowo do liczby sylab.|złoty=2;zabawny=3;odpoczynek=4|
fo|syl|2|Dopasuj słowo do liczby sylab.|jaszczurka=3;córka=2;wystartować=4|
fo|syl|3|Dopasuj słowo do liczby sylab.|ugotować=4;skrzydło=2;pochmurny=3|
fo|syl|4|Dopasuj słowo do liczby sylab.|górnik=2;sportowy=3;zahamować=4|
fo|syl|2|Dopasuj słowo do liczby sylab.|podręcznik=3;porównywać=4;zebra=2|
fo|syl|3|Dopasuj słowo do liczby sylab.|pracowity=4;własny=2;marchewka=3|
fo|syl|4|Dopasuj słowo do liczby sylab.|lekki=2;rowerzysta=4;wysyłać=3|
fo|syl|2|Dopasuj słowo do liczby sylab.|sarna=2;naśladować=4;artykuł=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|gitarzysta=4;malina=3;gasić=2|
fo|syl|4|Dopasuj słowo do liczby sylab.|opuścić=3;szorstki=2;gospodarstwo=4|
fo|syl|2|Dopasuj słowo do liczby sylab.|wygrać=2;cebula=3;ceramiczny=4|
fo|syl|3|Dopasuj słowo do liczby sylab.|mały=2;tancerka=3;podpisywać=4|
fo|syl|4|Dopasuj słowo do liczby sylab.|gardło=2;kapusta=3;budowniczy=4|
fo|syl|2|Dopasuj słowo do liczby sylab.|wykopać=3;drewno=2;historyczny=4|
fo|syl|3|Dopasuj słowo do liczby sylab.|recytować=4;zawołać=3;latać=2|
fo|syl|4|Dopasuj słowo do liczby sylab.|równo=2;maleńki=3;gratulować=4|
fo|syl|2|Dopasuj słowo do liczby sylab.|miska=2;odnajdywać=4;odważny=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|głęboko=3;odpoczywać=4;pałac=2|
fo|syl|4|Dopasuj słowo do liczby sylab.|ogrodowy=4;torba=2;trenować=3|
fo|syl|2|Dopasuj słowo do liczby sylab.|projektować=4;motor=2;deszczowy=3|
fo|syl|3|Dopasuj słowo do liczby sylab.|pokazywać=4;zima=2;przyklejać=3|
fo|syl|4|Dopasuj słowo do liczby sylab.|wyjątkowo=4;dostarczać=3;trening=2|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|wysuszyć=8;uszyć=5;odpowiedzieć=12|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|uporządkować=12;stworzyć=8;szal=4|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|morze=5;przygotowywać=13;dach=4|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|ciasteczko=10;życzenie=8;zetrzeć=7|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|skrzypek=8;przykleić=9;przetłumaczyć=13|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|szukać=6;szum=4;odpocząć=8|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|marzenie=8;mecz=4;szepnąć=7|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|opowiedzieć=11;przedstawienie=14;szary=5|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|porządkować=11;działanie=9;nauczycielka=12|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|bezpieczeństwo=14;widz=4;wierzyć=7|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|matematyczny=12;puchar=6;wręczać=7|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|warsztat=8;badacz=6;cicho=5|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|przystanek=10;szyć=4;szybki=6|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|budowniczy=10;przygotować=11;dobrze=6|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|ruch=4;historyczny=11;szafka=6|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|ogrzewać=8;przerwa=7;rozpocząć=9|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|tańczyć=7;dostarczać=10;chusta=6|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|kochać=6;przyjemny=9;wieczór=7|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|jedzenie=8;zawodniczka=11;zwierzę=7|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|rzeźbiarz=9;świąteczny=10;przeskoczyć=11|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|tłumaczyć=9;pomarańczowy=12;przegrywać=10|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|cisza=5;przyjęcie=9;przychodzić=11|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|mierzyć=7;burza=5;milczenie=9|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|zatańczyć=9;krzywy=6;uśmiech=7|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|chleb=5;pchnąć=6;pożyczać=8|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|sprzęt=6;rowerzysta=10;uczennica=9|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|nauczyciel=10;zapraszać=9;skrzyżowanie=12|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|uczesać=7;podróżniczka=12;pożyczyć=8|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|tęcza=5;szklanka=8;dostrzegać=10|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|niedziela=9;poniedziałek=12;sprzedawać=10|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|ogłaszać=8;teczka=6;sznurować=9|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|przyjechać=10;bezpiecznie=11;chwytać=7|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|uczeń=5;mechanik=8;dzwonić=7|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|podziękować=11;ćwiczyć=7;cichy=5|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|wcześnie=8;podzielić=9;rozpoczynać=11|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|chodzić=7;chłopiec=8;zegarmistrz=11|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|naszkicować=11;szlak=5;szklany=7|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|popatrzeć=9;klucz=5;tydzień=7|
fo|gl|1|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|suchy=5;odwiedzać=9;wjechać=7|
fo|gl|3|Dopasuj wyraz do liczby liter. W dwuznaku policz obie litery.|pobudzić=8;puszcza=7;posprzątać=10|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|pełny=przymiotnik;występować=czasownik;wichura=rzeczownik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|tancerka=rzeczownik;powolny=przymiotnik;wjechać=czasownik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|znaleźć=czasownik;lodowy=przymiotnik;radio=rzeczownik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|uważny=przymiotnik;dodawać=czasownik;hulajnoga=rzeczownik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|blask=rzeczownik;powiedzieć=czasownik;dziwny=przymiotnik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|podpisać=czasownik;malarz=rzeczownik;wesoły=przymiotnik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|śpiewać=czasownik;metalowy=przymiotnik;gumka=rzeczownik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|złożyć=czasownik;kuchenny=przymiotnik;chłopiec=rzeczownik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|opowiedzieć=czasownik;deska=rzeczownik;zdolny=przymiotnik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|kamień=rzeczownik;zbierać=czasownik;śnieżny=przymiotnik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|historyczny=przymiotnik;gardło=rzeczownik;zawrócić=czasownik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|bajka=rzeczownik;staranny=przymiotnik;siekać=czasownik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|dodać=czasownik;naukowiec=rzeczownik;okrągły=przymiotnik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|niski=przymiotnik;planować=czasownik;piłkarz=rzeczownik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|suchy=przymiotnik;bilet=rzeczownik;skoczyć=czasownik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|sosna=rzeczownik;kwaśny=przymiotnik;bezpiecznie=przysłówek|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|świetny=przymiotnik;miód=rzeczownik;równo=przysłówek|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|gąbka=rzeczownik;słoneczny=przymiotnik;zabawnie=przysłówek|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|głośny=przymiotnik;autor=rzeczownik;słusznie=przysłówek|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|drzewo=rzeczownik;ważny=przymiotnik;ostro=przysłówek|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|pomysłowy=przymiotnik;patelnia=rzeczownik;uczciwie=przysłówek|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|serdecznie=przysłówek;teatralny=przymiotnik;fontanna=rzeczownik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|papier=rzeczownik;krótko=przysłówek;szeroki=przymiotnik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|grzecznie=przysłówek;gumowy=przymiotnik;pałac=rzeczownik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|głęboko=przysłówek;wujek=rzeczownik;urodzinowy=przymiotnik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|delikatnie=przysłówek;malarka=rzeczownik;muzyczny=przymiotnik|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|śmiesznie=przysłówek;owalny=przymiotnik;zło=rzeczownik|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|godzina=rzeczownik;pracowity=przymiotnik;dumnie=przysłówek|
cm|rozp|1|Połącz wyraz z nazwą części mowy.|słaby=przymiotnik;nazwisko=rzeczownik;smacznie=przysłówek|
cm|rozp|3|Połącz wyraz z nazwą części mowy.|szorstki=przymiotnik;wygodnie=przysłówek;koza=rzeczownik|
`;

export const X12_SORT = `
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|ułożę:2;porządkujemy:1;odebrał:0;leżeli:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|wybrała:0;rozumiesz:1;rzucę:2;milczymy:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|odbierało:0;zaprojektują:2;wyjmie:2;widzą:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|wędrujecie:1;zamykał:0;klęczało:0;zamówi:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|dzielił:0;owijają:1;uszyje:2;przyklejamy:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|ćwiczę:1;chwytali:0;nakarmię:2;podasz:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|pożyczała:0;zamknę:2;pilnujecie:1;dodawała:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|czesze:1;poczekają:2;kocha:1;gwizdał:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|organizujesz:1;zadzwoni:2;zabrało:0;zawiezie:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|zgadujecie:1;posiekał:0;nauczę:2;powtórzyli:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|recytujecie:1;ubierzemy:2;owijam:1;spakowała:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|ciągnęła:0;podkreśla:1;przegramy:2;usłyszy:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|zahamujecie:2;narysowała:0;ląduję:1;zdejmowała:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|wyskoczę:2;opowiada:1;oddychał:0;sortujemy:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|wyjdą:2;wycinamy:1;dostarczył:0;wjedzie:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|chronili:0;żeglowali:0;zbieram:1;zawieziemy:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|dopłynęli:0;oblicza:1;wyjdziemy:2;czekają:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|zgrabię:2;ozdobili:0;rzuci:2;wymieniają:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|dzwonimy:1;usmażymy:2;opowiedzieli:0;schylał:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|zapamiętacie:2;pokazuję:1;zapalacie:1;wyrośli:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|wrócicie:2;wysyłała:0;uwierzę:2;przynoszę:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|zawrócisz:2;dostarczasz:1;zaczynał:0;urosła:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|zorganizowali:0;poprawiamy:1;dotkniecie:2;maluje:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|spróbował:0;obliczamy:1;położą:2;zaparkują:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|wyniosło:0;klęczę:1;kierowali:0;wytniecie:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|projektuje:1;porównał:0;zgadujemy:1;odpowiedzą:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|majsterkowali:0;podkreślają:1;wywiercicie:2;ugotujecie:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|ogrzeję:2;pchnęło:0;sortował:0;pędzimy:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|ogrzewała:0;wspieram:1;grabisz:1;ułożymy:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|leciała:0;zapłacisz:2;poi:1;uwierzysz:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|latał:0;żeglujemy:1;przegrasz:2;rozwiązywał:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|obieram:1;wykąpiecie:2;wycięła:0;tłumaczą:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|wyciągamy:1;wyprasujecie:2;podkreślił:0;naszkicuje:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|rzeźbią:1;rozpoznał:0;zahamuję:2;zasnęli:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|ogrzewasz:1;ogrzewacie:1;sznurowała:0;pomaluje:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|słucha:1;schłodzimy:2;obierzecie:2;czekał:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|nalewają:1;nacisnęła:0;dostarczy:2;zdobiło:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|poprosimy:2;puka:1;zapraszał:0;maszeruję:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|wystąpicie:2;odgaduje:1;sfotografuje:2;nazywało:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|biegało:0;wystartowała:0;powtórzą:2;wiążę:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|grało:0;wymieszają:2;obserwuje:1;czyści:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|ruszymy:2;zgadł:0;skręcają:1;dotknę:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|zapamiętała:0;klasnęła:0;idę:1;zgadnę:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|rozpoznawał:0;rysuje:1;biegają:1;zamkniesz:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|posiekają:2;pamięta:1;prali:0;złapiesz:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|kochacie:1;wjedziecie:2;podnosiło:0;wkładała:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|przygotowuję:1;pożyczysz:2;wspieracie:1;przegrywał:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|zakwitniemy:2;porównujesz:1;skręcił:0;ozdobisz:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|rozumiecie:1;przykleili:0;usmażył:0;schłodzi:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|skręcam:1;bada:1;milczał:0;przyjedziesz:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|pływamy:1;zamawiało:0;krzyknie:2;zapytacie:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|wożę:1;szkicował:0;wyszła:0;odstawi:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|jeździsz:1;ubierzesz:2;liczą:1;wybrało:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|dziękuje:1;wysuszę:2;zawiozę:2;notował:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|ozdobiła:0;odpoczniecie:2;wjeżdżają:1;podlewało:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|powtarzasz:1;zapytało:0;posprzątasz:2;budujemy:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|odbierze:2;wołał:0;wybierzecie:2;obieramy:1|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|złożymy:2;napisała:0;oddycham:1;woził:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|4|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|układają:1;podlewamy:1;zawrócą:2;ustawiali:0|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
cz|czas|5|Rozdziel formy według czasu.|przeszły;teraźniejszy;przyszły|naprawi:2;zdejmujecie:1;przyszła:0;napiszę:2|Porównaj „rysowała” (przeszłość), „rysuje” (teraźniejszość) i „narysuje” (przyszłość). Sprawdź też, czy czasownik jest dokonany.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|liczb (lm.):1;uczennicom (lm.):0;osy (lp.):1;fotografowi (lp.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|wyjazdami (lm.):1;szalikowi (lp.):0;talerzem (lp.):1;koncertom (lm.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|kajakami (lm.):0;banków (lm.):1;farby (lp.):1;gospodarstwem (lp.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|kościółkom (lm.):0;wujkiem (lp.):1;stolarzowi (lp.):0;tunelami (lm.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|pudełka (lp.):0;czwartkami (lm.):1;silników (lm.):0;magnesem (lp.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|promem (lp.):1;rysunkowi (lp.):0;krzakami (lm.):1;marchewkom (lm.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;celownik|rozwiązań (lm.):0;ławki (lp.):0;wydarzeniom (lm.):1;badaczowi (lp.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|łopatą (lp.):1;sekundom (lm.):0;wnuczkami (lm.):1;tańcowi (lp.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|brzegów (lm.):0;gitarzysty (lp.):0;łódkami (lm.):1;kuzynką (lp.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|latu (lp.):0;statków (lm.):1;noża (lp.):1;kuzynkom (lm.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|odpoczynkom (lm.):0;rybki (lp.):1;drzewu (lp.):0;płaszczy (lm.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;celownik|reflektorom (lm.):1;talerzowi (lp.):1;radiów (lm.):0;pamiętnika (lp.):0|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|zeszytów (lm.):0;piórnika (lp.):0;fotografiami (lm.):1;dworcem (lp.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|wiatrem (lp.):0;jabłek (lm.):1;paltami (lm.):0;notesu (lp.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;celownik|leśnikowi (lp.):1;fletów (lm.):0;lunety (lp.):0;okładkom (lm.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|lekcjom (lm.):0;dźwiękiem (lp.):1;linami (lm.):1;treningowi (lp.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;celownik|chodników (lm.):0;malarzom (lm.):1;hałasu (lp.):0;tekstowi (lp.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|kasków (lm.):1;podróżniczki (lp.):1;jesienią (lp.):0;plakatami (lm.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|rozdziałami (lm.):0;łyżką (lp.):0;much (lm.):1;trąbki (lp.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|skarpetą (lp.):1;jabłoniami (lm.):1;kartkom (lm.):0;szkłu (lp.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|miodowi (lp.):1;koncertem (lp.):0;krowami (lm.):0;skokom (lm.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|samochodom (lm.):1;stadionami (lm.):0;czwartkowi (lp.):1;odkrywcą (lp.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|poniedziałkiem (lp.):1;ciasteczkom (lm.):0;szkicownikami (lm.):1;błędowi (lp.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|pociągów (lm.):1;picia (lp.):1;chwilą (lp.):0;sofami (lm.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;celownik|pustyń (lm.):0;rozwiązania (lp.):0;oknu (lp.):1;warsztatom (lm.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|biblioteką (lp.):0;książkom (lm.):1;harcerzowi (lp.):1;pisarkami (lm.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|burzami (lm.):0;drewna (lp.):1;sklepem (lp.):0;okien (lm.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|kamizelki (lp.):0;poniedziałków (lm.):0;skrzyżowaniami (lm.):1;księgarnią (lp.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|kurczętami (lm.):1;znaczkowi (lp.):0;podwórkom (lm.):0;poetą (lp.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|pszczół (lm.):1;koncertowi (lp.):0;swetra (lp.):1;mostom (lm.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|balonowi (lp.):1;papierami (lm.):0;ciałom (lm.):1;tancerzem (lp.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|pomysłów (lm.):0;kierowcą (lp.):1;szafki (lp.):0;pandami (lm.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|kapeluszom (lm.):1;obiadem (lp.):0;skrzydłu (lp.):1;mostami (lm.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|stronami (lm.):0;teatrom (lm.):1;kuzynowi (lp.):1;pościelą (lp.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|biletom (lm.):0;hukowi (lp.):0;strumienia (lp.):1;sióstr (lm.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;celownik|przedstawienia (lp.):0;gniazdom (lm.):1;kelnerowi (lp.):1;teatrów (lm.):0|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;celownik|pił (lm.):0;plakatowi (lp.):1;schodkom (lm.):1;nagrody (lp.):0|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|statkiem (lp.):1;zimy (lp.):0;gąbkami (lm.):1;szafek (lm.):0|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|nożem (lp.):0;kurami (lm.):0;reflektorowi (lp.):1;pytaniom (lm.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|kuzynek (lm.):1;farbom (lm.):0;miesiąca (lp.):1;kołu (lp.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|poniedziałkom (lm.):0;bram (lm.):1;czajnikowi (lp.):0;gitary (lp.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|rzeki (lp.):0;biurkiem (lp.):1;kapeluszy (lm.):0;półkami (lm.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|czapek (lm.):1;mostu (lp.):1;piłkarzowi (lp.):0;ciastom (lm.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|wnukowi (lp.):0;kubkom (lm.):0;kołdrą (lp.):1;bluzami (lm.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|roślinami (lm.):0;autobusu (lp.):1;sportowcem (lp.):0;nazwisk (lm.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|miast (lm.):0;pandą (lp.):1;sceny (lp.):0;domami (lm.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|cukiernikom (lm.):0;planów (lm.):1;namiotowi (lp.):0;wody (lp.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|lotniskom (lm.):0;wyrazowi (lp.):0;paczką (lp.):1;jagniętami (lm.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|ogrodnikowi (lp.):0;słowników (lm.):1;rękawiczkom (lm.):0;mięsa (lp.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|fortepianowi (lp.):1;lekarzom (lm.):1;zebrą (lp.):0;wichurami (lm.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|okładki (lp.):1;ogrodami (lm.):0;kościołów (lm.):1;dyrygentem (lp.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|farb (lm.):1;chleba (lp.):1;dzbankowi (lp.):0;różom (lm.):0|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|pamiętnikami (lm.):0;kluczem (lp.):0;mundurowi (lp.):1;planom (lm.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|smutkowi (lp.):1;chmurami (lm.):0;bajkom (lm.):1;chmurą (lp.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|kurtkami (lm.):0;lotniskiem (lp.):0;poduszkom (lm.):1;blaskowi (lp.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|koronami (lm.):1;kolegom (lm.):0;rybakowi (lp.):0;rakietą (lp.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|bagien (lm.):0;jaszczurki (lp.):0;rytmami (lm.):1;kajakiem (lp.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|opowiadania (lp.):1;łyżkami (lm.):0;przewodów (lm.):1;rzeźbiarzem (lp.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;celownik|wnuczek (lm.):0;wyścigom (lm.):1;muzyki (lp.):0;sprzętowi (lp.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|wynikowi (lp.):0;budki (lp.):1;stadionom (lm.):0;ławek (lm.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|zabawkami (lm.):1;rękawiczki (lp.):0;książek (lm.):0;pagórkiem (lp.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|dróg (lm.):1;liny (lp.):1;brzegiem (lp.):0;spacerami (lm.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|koleżankom (lm.):1;obrazkiem (lp.):0;miesiącami (lm.):0;cieniowi (lp.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;celownik|odkryciom (lm.):1;drogi (lp.):0;ratownikowi (lp.):1;plakatów (lm.):0|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|sofy (lp.):1;wyprawom (lm.):0;ogrodowi (lp.):0;kół (lm.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|parasolowi (lp.):0;pamiętnikom (lm.):0;podróżami (lm.):1;różą (lp.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;narzędnik|szalem (lp.):1;światłu (lp.):0;odkrywcom (lm.):0;łopatami (lm.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|notesom (lm.):0;butelki (lp.):1;siodłu (lp.):0;drzew (lm.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|punktów (lm.):0;łańcucha (lp.):0;słowem (lp.):1;samochodami (lm.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|sekundy (lp.):0;pałaców (lm.):0;rośliną (lp.):1;bibliotekami (lm.):1|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|celownik;dopełniacz|ratownikom (lm.):0;pisarzowi (lp.):0;samolotów (lm.):1;nuty (lp.):1|Pierwsza grupa odpowiada na pytania „komu? czemu?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|uczennic (lm.):1;piętrem (lp.):0;chlebami (lm.):0;koła (lp.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|dopełniacz;narzędnik|widokiem (lp.):1;ciasteczka (lp.):0;orkiestrami (lm.):1;motorów (lm.):0|Pierwsza grupa odpowiada na pytania „kogo? czego?”, druga na „z kim? z czym?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;celownik|patelniami (lm.):0;błędom (lm.):1;balkonem (lp.):0;zwycięstwu (lp.):1|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „komu? czemu?”. Sprawdź końcówki w obu liczbach.
prz|formy|5|Rozpoznaj przypadek. W każdej grupie są formy obu liczb.|narzędnik;dopełniacz|apteką (lp.):0;pianistek (lm.):1;szczenięcia (lp.):1;zupami (lm.):0|Pierwsza grupa odpowiada na pytania „z kim? z czym?”, druga na „kogo? czego?”. Sprawdź końcówki w obu liczbach.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|lotnik:0;niemowlę:2;bluza:1;puszcza:1;brzeg:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|pogoda:1;rano:2;harcerz:0;silnik:0;jaszczurka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|nuta:1;tramwaj:0;piórnik:0;cukiernia:1;rozwiązanie:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|boisko:2;gitara:1;krzak:0;kropla:1;mechanik:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|wiatrak:0;kamień:0;lotnisko:2;koleżanka:1;koperta:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|aktorka:1;szkicownik:0;warsztat:0;pościel:1;odkrycie:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|miasto:2;księżyc:0;śnieg:0;cebula:1;gumka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|koszyk:0;klasa:1;siodło:2;przewód:0;historia:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|przejście:2;kuchnia:1;pomysł:0;rybka:1;sweter:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|motor:0;praca:1;zagadka:1;złoto:2;rowerzysta:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|miód:0;wiertarka:1;ulica:1;most:0;palto:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|zdanie:2;kartka:1;rozdział:0;liść:0;zebra:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|skała:1;obiad:0;drzewko:2;ruch:0;stodoła:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|wiosna:1;minuta:1;statek:0;imię:2;worek:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|chwila:1;strój:0;stolarka:1;powietrze:2;szczyt:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|górnik:0;pustynia:1;plecak:0;poczta:1;mydło:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|ciekawość:1;rycerz:0;kościółek:0;auto:2;wiewiórka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|skok:0;parasolka:1;ołówek:0;liczba:1;jagnię:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|litera:1;szalik:0;ogród:0;fasola:1;życie:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|cień:0;hulajnoga:1;bilet:0;nauczycielka:1;krzesło:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|nagroda:1;słońce:2;dąb:0;mróz:0;koszula:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|lina:1;stół:0;widok:0;kolano:2;sukienka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|list:0;herbata:1;sprzęt:0;korona:1;ciasteczko:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|obliczenie:2;kieszeń:1;taniec:0;wstążka:1;komin:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|film:0;wydarzenie:2;apteka:1;łąka:1;wzór:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|mucha:1;szklanka:1;spacer:0;mieszkanie:2;słownik:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|bieg:0;kanapa:1;zaufanie:2;powrót:0;wyprawa:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|mecz:0;torba:1;rolnik:0;pióro:2;ławka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|kask:0;mięso:2;lekarz:0;kaczka:1;biblioteka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|panda:1;czwartek:0;szczenię:2;las:0;drużyna:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|pociąg:0;czajnik:0;gniazdo:2;nadzieja:1;cisza:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|piękno:2;przedmiot:0;radość:1;kościół:0;koza:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|piłkarz:0;ratownik:0;sosna:1;baśń:1;ogłoszenie:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|piła:1;ogień:0;melodia:1;zdjęcie:2;gitarzysta:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|paczka:1;dyrygent:0;zawodnik:0;odwaga:1;szczęście:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|mgła:1;kajak:0;mama:1;źródło:2;rower:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|malarz:0;mądrość:1;szkło:2;napis:0;bajka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|błyskawica:1;picie:2;tata:0;burza:1;aptekarz:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|krowa:1;muzyk:0;fala:1;dywan:0;miejsce:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|odpoczynek:0;woda:1;wieża:1;tydzień:0;bagno:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|palma:1;gardło:2;naukowiec:0;huk:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|ubranie:2;pokrzywa:1;plakat:0;śliwka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|pytanie:2;ryż:0;wyraz:0;gałąź:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|pisarka:1;trener:0;zima:1;lustro:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|dobro:2;tekst:0;paleta:1;obrazek:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|obłok:0;farba:1;słowo:2;półka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|cielę:2;sprzedawca:0;piątek:0;podłoga:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|wtorek:0;stacja:1;ciepło:2;łódka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|park:0;światło:2;wiersz:0;droga:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|potok:0;dziecko:2;okładka:1;wichura:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|szczotka:1;trening:0;skrzyżowanie:2;piec:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|morze:2;kanapka:1;gwiazda:1;skrzypek:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|budowniczy:0;ręcznik:0;kino:2;lampka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|zdrowie:2;trąbka:1;polana:1;hutnik:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|ser:0;żelazo:2;cierpliwość:1;sportowiec:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|jezioro:2;linia:1;kubek:0;tablica:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|ramię:2;parasol:0;zupa:1;punkt:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|podwórko:2;plan:0;szafka:1;marchewka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|leśnik:0;pisklę:2;siostra:1;strumień:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|malina:1;zadanie:2;żyrafa:1;smutek:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|mur:0;lato:2;pasażer:0;lalka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|papryka:1;prom:0;skrzydło:2;fabryka:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|przystanek:0;doniczka:1;bogactwo:2;piekarnik:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|rzeka:1;wzgórze:2;gęś:1;cukier:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|czapka:1;chłopiec:0;milczenie:2;pagórek:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|gruszka:1;telefon:0;godzina:1;kurczę:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|sznurek:0;łopata:1;opowiadanie:2;aktor:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|miska:1;gąbka:1;zwycięstwo:2;pędzel:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|drzewo:2;stadion:0;skarpeta:1;słuchacz:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|okno:2;luneta:1;hotel:0;księgarnia:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|wiadro:2;przygoda:1;kucharz:0;ekran:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|popołudnie:2;rybak:0;czapeczka:1;bateria:1|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|południe:2;kolarz:0;jaskinia:1;turysta:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|3|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|chatka:1;zabawka:1;znak:0;zwierzę:2|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|1|Określ rodzaj gramatyczny rzeczowników w liczbie pojedynczej.|męski;żeński;nijaki|osiedle:2;poduszka:1;łańcuch:0;rzeźbiarz:0|Sprawdź połączenie z zaimkiem. Mówimy „ten” w rodzaju męskim, „ta” w żeńskim i „to” w nijakim.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|malarze:1;zabawka:0;autobusy:1;papryka:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|szlaki:1;fale:1;wiertarka:0;szczenię:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|kurczęta:1;gitary:1;żyrafa:0;kaczka:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|rybki:1;kieszeń:0;bułki:1;wzór:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|wagon:0;kelnerzy:1;maski:1;młotek:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|kierowcy:1;aparat:0;widelce:1;kolano:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|ołówki:1;bramka:0;malarki:1;kościółek:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|teczki:1;piętra:1;muzyk:0;piórnik:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|wycieczka:0;legenda:0;rysunki:1;chodniki:1|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|wyjazdy:1;babcie:1;telefon:0;sarna:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|liczby:1;lata:1;przygoda:0;dach:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|mecze:1;wzgórze:0;okna:1;bank:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|klucz:0;park:0;garnki:1;rybacy:1|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|notes:0;róże:1;słowniki:1;miska:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|brzegi:1;historia:0;schodki:1;wyspa:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|reflektor:0;plaża:0;piątki:1;siodła:1|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|warsztat:0;nóż:0;bagna:1;pisarki:1|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|przewód:0;pokoje:1;ciasteczko:0;mgły:1|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|szczyty:1;treningi:1;plakat:0;pisarz:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|zdjęcia:1;ogród:0;truskawka:0;pola:1|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|gazety:1;gwoździe:1;łopata:0;posiłek:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|silniki:1;budki:1;kolega:0;ogrodzenie:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|farba:0;piłki:1;zebra:0;parasole:1|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|3|Podziel formy mianownika według liczby.|pojedyncza;mnoga|spacer:0;tata:0;krzaki:1;łódki:1|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
rz|rodz|2|Podziel formy mianownika według liczby.|pojedyncza;mnoga|lodówka:0;znaczki:1;uczniowie:1;lotnisko:0|W mianowniku liczby pojedynczej możesz dodać „ten”, „ta” albo „to”. W mnogiej pasują „ci” lub „te”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|duża:0;wcześnie:1;wyraźnie:1;mała:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|niska:0;wysoka:0;przyjemnie:1;zabawnie:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|krótka:0;zwinnie:1;wytrwale:1;długa:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|wąska:0;szeroka:0;wąsko:1;gorzko:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|gęsto:1;cienka:0;gruba:0;wesoło:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|głęboka:0;pochmurna:0;wspólnie:1;sprawnie:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|ciężka:0;lekka:0;późno:1;mądrze:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|pilnie:1;jasna:0;niebieskawa:0;źle:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|serdecznie:1;różnobarwna:0;wysoko:1;wietrzna:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|słodko:1;chłodna:0;życzliwa:0;kwaśno:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|miękka:0;daleko:1;twarda:0;długo:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|trwale:1;wygodnie:1;szorstka:0;gładka:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|fioletowa:0;solidnie:1;uważna:0;płynnie:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|kwadratowa:0;śmiesznie:1;okrągła:0;dokładnie:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|pusta:0;spokojnie:1;pełna:0;cierpliwie:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|pewnie:1;cierpliwa:0;ostro:1;wytrwała:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|świeża:0;przyjazna:0;dumnie:1;jasno:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|sucha:0;ciekawie:1;wielopiętrowa:0;lekko:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|brudna:0;błotnista:0;szeroko:1;punktualnie:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|cicha:0;głośna:0;krótko:1;nisko:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|biała:0;głęboko:1;trudno:1;czarna:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|ładnie:1;szara:0;delikatnie:1;wesoła:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|poprawnie:1;ciężko:1;zielona:0;żółta:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|odważnie:1;brązowa:0;blisko:1;niebieska:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|fioletowa:0;dobrze:1;różowa:0;powoli:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|śnieżna:0;dziwnie:1;srebrna:0;starannie:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|gładko:1;błękitna:0;granatowa:0;smutno:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|słusznie:1;kolorowa:0;pomarańczowa:0;grzecznie:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|3|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|słabo:1;uprzejmie:1;barwna:0;tęczowa:0|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
ps|pp|4|Oddziel przymiotniki w rodzaju żeńskim od przysłówków.|przymiotnik;przysłówek|świąteczna:0;uważnie:1;blada:0;pracowicie:1|Przymiotnik w tej grupie odpowiada na pytanie „jaka?”, a przysłówek na pytanie „jak?”.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|potrzebuje czasu:1;zazdrości talentu:1;wiosennej burzy:0;biegnie żwawo:2|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|szuka kluczyka:1;czarnej owcy:0;śpiewa czysto:2;wąskim tunelu:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|pragnie ciszy:1;zielonej trawy:0;rysuje starannie:2;pilnuje ogniska:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|czyta płynnie:2;silnym wietrze:0;leśnej ścieżki:0;unika hałasu:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|tańczy lekko:2;uczy się wiersza:1;używa nożyczek:1;pięknej piosenki:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|pracuje wytrwale:2;ciężkim plecaku:0;dotyka szyby:1;głębokiej rzeki:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|klaszcze głośno:2;miękkiej poduszki:0;słucha wykładu:1;żałuje decyzji:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|przestrzega regulaminu:1;lekkim szaliku:0;pełnej torby:0;szepcze cicho:2|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|broni twierdzy:1;wysokiej wieży:0;przechodzi ostrożnie:2;żąda wyjaśnień:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|niskim murze:0;oddycha miarowo:2;oczekuje odpowiedzi:1;małej wyspy:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|potrzebuję rady:1;płynie wolno:2;pomaga sąsiadce:1;cichej ulicy:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|dziękuje koledze:1;cichym pokoju:0;idzie szybko:2;słodkiej gruszki:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|nowej klasy:0;szukam okularów:1;śmieje się radośnie:2;ufa przewodnikowi:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|lekkiej piłki:0;grubym zeszycie:0;patrzy uważnie:2;kibicuje drużynie:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|niebieskiej kurtki:0;przygląda się obrazowi:1;odpowiada śmiało:2;słucham koncertu:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|kolorowej kredki:0;gratuluję zwycięzcy:1;górskim szlaku:0;pisze równo:2|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|gra pięknie:2;pilnuję bagażu:1;zimowej czapki:0;wierzę siostrze:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|starej mapy:0;przysłuchuję się rozmowie:1;wielkim domu:0;czeka cierpliwie:2|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|ćwiczy regularnie:2;unikam korków:1;dokucza bratu:1;dużej walizki:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|wstaje wcześnie:2;sprzyja rolnikom:1;błękitnej wstążki:0;szkolnym konkursie:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|wrócę jutro:2;doradza klientce:1;kieruje ruchem:1;krótkiej bajki:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|okrągłym talerzu:0;szarej chmury:0;przyszedł wczoraj:2;zarządza hotelem:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|jasnej gwiazdy:0;opiekuje się kotem:1;wyjechali dzisiaj:2;przeszkadza uczniom:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|zielonym parku:0;przyjdzie później:2;interesuje się historią:1;wakacyjnej przygody:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|białej koszuli:0;wystartował wcześnie:2;zajmuje się muzyką:1;zaprzecza plotkom:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|dowodzi załogą:1;wąskiej ławki:0;głośnym koncercie:0;przybył przedwczoraj:2|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|zaczął niedawno:2;przeciwstawia się przemocy:1;steruje statkiem:1;odważnej dziewczynki:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|ciemnym lesie:0;dyryguje orkiestrą:1;świeżej bułki:0;przyleci wkrótce:2|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|dotarł późno:2;zabawnej historii:0;włada językiem:1;przyglądam się ptakom:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|złotej korony:0;dużym porcie:0;zachwyca się widokiem:1;odpoczniemy potem:2|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|suchej gałęzi:0;czyta legendę:1;bardzo daleki:2;dziękuję trenerce:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|dobrym pomyśle:0;podnosi ciężar:1;szkolnej wycieczki:0;niezwykle ciepły:2|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|pomagam dziadkowi:1;łapie piłkę:1;całkiem nowy:2;długiej przerwy:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|sportowej drużyny:0;otwiera szafę:1;wyjątkowo trudny:2;rodzinnym spacerze:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|kibicuję zawodnikom:1;podaje herbatę:1;drewnianej łódki:0;zbyt mały:2|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|wełnianym swetrze:0;zdejmuje kurtkę:1;niezwykle ciężki:2;trudnej zagadki:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|kamiennej bramy:0;niezwykle wysoki:2;piecze ciasto:1;ufam lekarce:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|bardzo słodki:2;porannej mgły:0;odwiedza babcię:1;szybkim pociągu:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|podlewa kwiaty:1;wyjątkowo długi:2;smacznej zupy:0;gratulujemy rodzicom:1|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
zw|typ@7-8|5|Rozpoznaj rodzaj związku wyrazowego.|zgoda;rząd;przynależność|naprawia latarkę:1;zbyt ciasny:2;ostrym nożu:0;okrągłej tarczy:0|W zgodzie przymiotnik dostosowuje formę do rzeczownika. W rządzie wyraz nadrzędny wymaga przypadku. W przynależności określenie jest tutaj przysłówkiem.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|powtarzać:1;posiłek:1;cicho:0;młotek:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. cicho → i + o, młotek → o + e, posiłek → o + i + e, powtarzać → o + a + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|wyczyścić:1;smutny:0;balkon:0;kapelusz:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. balkon → a + o, smutny → u + y, wyczyścić → y + y + i, kapelusz → a + e + u.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|piłkarz:0;zniknąć:0;błękitny:1;stolarka:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. piłkarz → i + a, zniknąć → i + ą, stolarka → o + a + a, błękitny → ę + i + y.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|poprawić:1;przeczytać:1;poznać:0;gładki:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. poznać → o + a, gładki → a + i, poprawić → o + a + i, przeczytać → e + y + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|skakać:0;artysta:1;zimowy:1;krótki:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. krótki → ó + i, skakać → a + a, artysta → a + y + a, zimowy → i + o + y.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|poduszka:1;wyjazd:0;gęsto:0;serdeczny:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. gęsto → ę + o, wyjazd → y + a, serdeczny → e + e + y, poduszka → o + u + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|podwórko:1;prosty:0;bilet:0;ustawić:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. prosty → o + y, bilet → i + e, ustawić → u + a + i, podwórko → o + ó + o.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|uważny:1;warsztat:0;drzewo:0;ostrożny:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. warsztat → a + a, drzewo → e + o, uważny → u + a + y, ostrożny → o + o + y.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|oddychać:1;uczesać:1;grabić:0;barwny:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. grabić → a + i, barwny → a + y, oddychać → o + y + a, uczesać → u + e + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|nazwisko:1;zapukać:1;rzeźbić:0;zacząć:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. rzeźbić → e + i, zacząć → a + ą, zapukać → a + u + a, nazwisko → a + i + o.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|pogoda:1;potok:0;statek:0;sortować:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. statek → a + e, potok → o + o, pogoda → o + o + a, sortować → o + o + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|okno:0;nagroda:1;legenda:1;pokój:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. okno → o + o, pokój → o + ó, legenda → e + e + a, nagroda → a + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|zagadka:1;czapka:0;szybki:0;zadzwonić:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. szybki → y + i, czapka → a + a, zadzwonić → a + o + i, zagadka → a + a + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|gumka:0;słońce:0;rysować:1;różowy:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. gumka → u + a, słońce → o + e, różowy → ó + o + y, rysować → y + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|drobny:0;uprzejmy:1;ławka:0;zabawa:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. ławka → a + a, drobny → o + y, zabawa → a + a + a, uprzejmy → u + e + y.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|klasowy:1;silnik:0;kawałek:1;łatwy:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. silnik → i + i, łatwy → a + y, klasowy → a + o + y, kawałek → a + a + e.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|kajak:0;odkrywać:1;owinąć:1;uszyć:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. kajak → a + a, uszyć → u + y, owinąć → o + i + ą, odkrywać → o + y + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|wołać:0;ogrodnik:1;cisza:0;głęboki:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. cisza → i + a, wołać → o + a, głęboki → ę + o + i, ogrodnik → o + o + i.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|zegarek:1;pomóc:0;klaskać:0;poranek:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. klaskać → a + a, pomóc → o + ó, zegarek → e + a + e, poranek → o + a + e.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|zawodnik:1;chodzić:0;przeskoczyć:1;łapać:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. chodzić → o + i, łapać → a + a, zawodnik → a + o + i, przeskoczyć → e + o + y.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|zajęty:1;dostrzegać:1;gruby:0;rybka:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. gruby → u + y, rybka → y + a, dostrzegać → o + e + a, zajęty → a + ę + y.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|wolno:0;krótko:0;wyjmować:1;kolejarz:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. krótko → ó + o, wolno → o + o, kolejarz → o + e + a, wyjmować → y + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|zakwitnąć:1;rzeka:0;podnosić:1;prosić:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. prosić → o + i, rzeka → e + a, podnosić → o + o + i, zakwitnąć → a + i + ą.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|spakować:1;ćwiczyć:0;ratować:1;smutek:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. ćwiczyć → i + y, smutek → u + e, spakować → a + o + a, ratować → a + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|papryka:1;odwaga:1;widok:0;deska:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. deska → e + a, widok → i + o, papryka → a + y + a, odwaga → o + a + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|skromny:0;zapalić:1;napinać:1;dumny:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. skromny → o + y, dumny → u + y, zapalić → a + a + i, napinać → a + i + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|tęcza:0;posprzątać:1;zagwizdać:1;palto:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. palto → a + o, tęcza → ę + a, zagwizdać → a + i + a, posprzątać → o + ą + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|herbata:1;lekko:0;koło:0;malować:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. lekko → e + o, koło → o + o, herbata → e + a + a, malować → a + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|schronisko:1;obrazek:1;odejść:0;wstążka:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. wstążka → ą + a, odejść → o + e, schronisko → o + i + o, obrazek → o + a + e.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|rozpocząć:1;życzliwy:1;serce:0;hotel:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. serce → e + e, hotel → o + e, rozpocząć → o + o + ą, życzliwy → y + i + y.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|wnuczka:0;zakładać:1;włożyć:0;wytrwale:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. włożyć → o + y, wnuczka → u + a, wytrwale → y + a + e, zakładać → a + a + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|milczeć:0;pilny:0;jagoda:1;zapisać:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. pilny → i + y, milczeć → i + e, zapisać → a + i + a, jagoda → a + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|teczka:0;wynik:0;uczciwy:1;marynarz:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. teczka → e + a, wynik → y + i, marynarz → a + y + a, uczciwy → u + i + y.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|ułożyć:1;pilnować:1;bramkarz:0;strażak:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. strażak → a + a, bramkarz → a + a, ułożyć → u + o + y, pilnować → i + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|obraz:0;czajnik:0;odkręcać:1;przyjechać:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. obraz → o + a, czajnik → a + i, przyjechać → y + e + a, odkręcać → o + ę + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|kupować:1;polana:1;trwale:0;radość:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. trwale → a + e, radość → a + o, kupować → u + o + a, polana → o + a + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|kuchenny:1;fala:0;popatrzeć:1;lalka:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. fala → a + a, lalka → a + a, kuchenny → u + e + y, popatrzeć → o + a + e.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|połamać:1;szary:0;bułka:0;czytelnik:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. szary → a + y, bułka → u + a, połamać → o + a + a, czytelnik → y + e + i.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|powrót:0;płacić:0;przeliczać:1;komputer:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. powrót → o + ó, płacić → a + i, przeliczać → e + i + a, komputer → o + u + e.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|gąbka:0;obejrzeć:1;koncert:0;założyć:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. gąbka → ą + a, koncert → o + e, założyć → a + o + y, obejrzeć → o + e + e.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|rozłożyć:1;kubek:0;garaż:0;ozdobić:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. kubek → u + e, garaż → a + a, ozdobić → o + o + i, rozłożyć → o + o + y.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|odpocząć:1;dotknąć:0;leśnik:0;poczekać:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. dotknąć → o + ą, leśnik → e + i, odpocząć → o + o + ą, poczekać → o + e + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|porównać:1;słownik:0;gotowy:1;zdrowo:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. zdrowo → o + o, słownik → o + i, gotowy → o + o + y, porównać → o + ó + a.
fo|syl|4|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|dyrygent:1;praca:0;krzywy:0;nazywać:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. praca → a + a, krzywy → y + y, dyrygent → y + y + e, nazywać → a + y + a.
fo|syl|3|Posortuj słowa według liczby sylab.|2 sylaby;3 sylaby|rzucać:0;piła:0;zawrócić:1;odnaleźć:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. piła → i + a, rzucać → u + a, odnaleźć → o + a + e, zawrócić → a + ó + i.
fo|syl|4|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|bogactwo:0;segregować:1;filiżanka:1;stokrotka:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. bogactwo → o + a + o, stokrotka → o + o + a, filiżanka → i + i + a + a, segregować → e + e + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|turysta:0;nagrywać:0;kamizelka:1;wakacyjny:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. nagrywać → a + y + a, turysta → u + y + a, wakacyjny → a + a + y + y, kamizelka → a + i + e + a.
fo|syl|4|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|rodzinny:0;kolorowy:1;narysować:1;stalowy:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. stalowy → a + o + y, rodzinny → o + i + y, narysować → a + y + o + a, kolorowy → o + o + o + y.
fo|syl|3|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|koleżanka:1;wyskoczyć:0;podróżniczka:1;długopis:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. długopis → u + o + i, wyskoczyć → y + o + y, podróżniczka → o + ó + i + a, koleżanka → o + e + a + a.
fo|syl|4|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|dopilnować:1;układać:0;zawodniczka:1;sprzedawca:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. układać → u + a + a, sprzedawca → e + a + a, dopilnować → o + i + o + a, zawodniczka → a + o + i + a.
fo|syl|3|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|litera:0;rozpoznawać:1;łagodny:0;kibicować:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. litera → i + e + a, łagodny → a + o + y, rozpoznawać → o + o + a + a, kibicować → i + i + o + a.
fo|syl|4|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|położyć:0;prostokątny:1;peleryna:1;spokojny:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. spokojny → o + o + y, położyć → o + o + y, peleryna → e + e + y + a, prostokątny → o + o + ą + y.
fo|syl|3|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|spróbować:0;zaprosić:0;doskonały:1;parasolka:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. spróbować → ó + o + a, zaprosić → a + o + i, doskonały → o + o + a + y, parasolka → a + a + o + a.
fo|syl|4|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|fotograf:0;hulajnoga:1;zdecydować:1;okrągły:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. okrągły → o + ą + y, fotograf → o + o + a, zdecydować → e + y + o + a, hulajnoga → u + a + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|zaplanować:1;wyjaśnić:0;potrzebny:0;zanotować:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. wyjaśnić → y + a + i, potrzebny → o + e + y, zaplanować → a + a + o + a, zanotować → a + o + o + a.
fo|syl|4|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|przetłumaczyć:1;muzyczny:0;przygotować:1;pojechać:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. muzyczny → u + y + y, pojechać → o + e + a, przetłumaczyć → e + u + a + y, przygotować → y + o + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|pomysłowy:1;obserwować:1;otworzyć:0;pisarka:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. pisarka → i + a + a, otworzyć → o + o + y, pomysłowy → o + y + o + y, obserwować → o + e + o + a.
fo|syl|4|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|kanapka:0;żelazo:0;zanurkować:1;uratować:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. kanapka → a + a + a, żelazo → e + a + o, uratować → u + a + o + a, zanurkować → a + u + o + a.
fo|syl|3|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|ołówek:0;rękawiczka:1;błyskawica:1;luneta:0|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. ołówek → o + ó + e, luneta → u + e + a, błyskawica → y + a + i + a, rękawiczka → ę + a + i + a.
fo|syl|4|Posortuj słowa według liczby sylab.|3 sylaby;4 sylaby|odebrać:0;oznaczać:0;odejmować:1;plastikowy:1|W tych słowach każda litera samogłoskowa wyznacza jedną sylabę. oznaczać → o + a + a, odebrać → o + e + a, plastikowy → a + i + o + y, odejmować → o + e + o + a.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|poprosić:1;wyprasować:0;poranek:1;wybrać:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to w, a bezdźwięczne to p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|poprawić:1;wyciągnąć:0;posegregować:1;dać:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, w, a bezdźwięczne to p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|pasek:1;pomyśleć:1;zapytać:0;dąb:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, z, a bezdźwięczne to p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|sąsiadka:1;wyjechać:0;zamykać:0;kuzyn:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to w, z, a bezdźwięczne to k, s.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|podręcznik:1;pole:1;dumnie:0;doskonały:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, a bezdźwięczne to p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|tańczyć:1;porównywać:1;zawołać:0;zegar:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to z, a bezdźwięczne to p, t.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|torba:1;wagon:0;but:0;fortepian:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to b, w, a bezdźwięczne to f, t.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|kartka:1;dynia:0;zegarek:0;ser:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, z, a bezdźwięczne to k, s.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|wygrywać:0;papierowy:1;pobudzić:1;dywan:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, w, a bezdźwięczne to p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|wykopać:0;fotografować:1;boisko:0;polana:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to b, w, a bezdźwięczne to f, p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|dawać:0;punkt:1;wędrować:0;tancerz:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, w, a bezdźwięczne to p, t.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|bogactwo:0;punktualny:1;zapisywać:0;fotograf:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to b, z, a bezdźwięczne to f, p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|balon:0;powrót:1;turniej:1;godzina:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to b, g, a bezdźwięczne to p, t.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|gumka:0;dobrze:0;pobiec:1;sok:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, g, a bezdźwięczne to p, s.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|gotować:0;sałata:1;gorzki:0;kawałek:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to g, a bezdźwięczne to k, s.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|dopasowywać:0;wyścig:0;kończyć:1;poduszka:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, w, a bezdźwięczne to k, p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|wydrukować:0;dyrygent:0;podpisywać:1;koza:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, w, a bezdźwięczne to k, p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|sowa:1;poranny:1;wymienić:0;wejść:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to w, a bezdźwięczne to p, s.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|poczta:1;wełniany:0;podkreślać:1;dotykać:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, w, a bezdźwięczne to p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|taniec:1;wynik:0;decydować:0;kościółek:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, w, a bezdźwięczne to k, t.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|pogratulować:1;wykąpać:0;sortować:1;dobry:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, w, a bezdźwięczne to p, s.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|wygodnie:0;sąsiad:1;wolno:0;kuzynka:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to w, a bezdźwięczne to k, s.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|deszczowy:0;posprzątać:1;zakwitnąć:0;poznać:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, z, a bezdźwięczne to p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|waga:0;bezpieczeństwo:0;kamienny:1;sadzić:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to b, w, a bezdźwięczne to k, s.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|koncert:1;gotowy:0;półka:1;dopłynąć:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, g, a bezdźwięczne to k, p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|położyć:1;zobaczyć:0;zebrać:0;kanapa:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to z, a bezdźwięczne to k, p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|wakacyjny:0;poprawiać:1;zapukać:0;podzielić:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to w, z, a bezdźwięczne to p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|gorzko:0;wujek:0;kura:1;poczekać:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to g, w, a bezdźwięczne to k, p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|patelnia:1;korona:1;zawodniczka:0;zabawa:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to z, a bezdźwięczne to k, p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|zaprosić:0;pomnożyć:1;kubek:1;gorący:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to g, z, a bezdźwięczne to k, p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|konkurs:1;zawieźć:0;badacz:0;pożyczać:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to b, z, a bezdźwięczne to k, p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|pomocny:1;wyjąć:0;wybrzeże:0;talerz:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to w, a bezdźwięczne to p, t.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|bagno:0;popatrzeć:1;wyraz:0;punktualnie:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to b, w, a bezdźwięczne to p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|posłuchać:1;zasiać:0;gasić:0;kuchenny:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to g, z, a bezdźwięczne to k, p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|kapusta:1;zanieść:0;pukać:1;gąbka:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to g, z, a bezdźwięczne to k, p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|panda:1;babcia:0;podlać:1;wystartować:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to b, w, a bezdźwięczne to p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|palma:1;wymieszać:0;wolność:0;podziękować:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to w, a bezdźwięczne to p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|wypić:0;górski:0;kajak:1;pogłaskać:1|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to g, w, a bezdźwięczne to k, p.
fo|dzw|3|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|pewnie:1;kanapka:1;dopasować:0;buk:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to b, d, a bezdźwięczne to k, p.
fo|dzw|4|Jaka jest pierwsza spółgłoska w każdym słowie?|dźwięczna;bezdźwięczna|domowy:0;pytać:1;posiłek:1;zatańczyć:0|Wypowiedz początkową spółgłoskę. Dźwięczne w tym zestawie to d, z, a bezdźwięczne to p.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|cebula:0;sprawnie:3;rzeźbić:1;dumny:2|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|barwny:2;skręcać:1;życzliwie:3;krzesło:0|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|długo:3;popatrzeć:1;łatwy:2;mięso:0|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|decydować:1;serdeczny:2;gładko:3;lotnisko:0|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|trudny:2;zbudować:1;odważnie:3;miesiąc:0|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|przynieść:1;sala:0;ciężki:2;wytrwale:3|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|wspólnie:3;równy:2;mnożyć:1;tęsknota:0|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|żółty:2;gęsto:3;chatka:0;ogrzać:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|zdrowo:3;sprytny:2;narciarz:0;schłodzić:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|świeca:0;książkowy:2;zapisywać:1;nisko:3|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|naprawić:1;spokojnie:3;łyżka:0;tęczowy:2|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|miejski:2;połamać:1;dzielnie:3;śnieg:0|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|gorzko:3;wietrzny:2;wyrosnąć:1;słuchacz:0|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|ogrodowy:2;przygotowywać:1;rozdział:0;płynnie:3|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|zdobić:1;wiejski:2;turniej:0;mądrze:3|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|lekcja:0;plastikowy:2;starannie:3;kibicować:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|cierpliwie:3;pilny:2;obraz:0;pokazywać:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|uprzejmy:2;naczynie:0;ogłosić:1;wyraźnie:3|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|letni:2;grabić:1;niemowlę:0;wyjątkowo:3|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|wymieniać:1;punktualnie:3;krzywy:2;kurtka:0|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|jedwabny:2;późno:3;sałata:0;zanurkować:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|smaczny:2;pisklę:0;radośnie:3;zebrać:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|wołać:1;wiatr:0;cicho:3;lekki:2|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|kopać:1;ciekawie:3;wakacyjny:2;ręcznik:0|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik;przysłówek|trudno:3;pogoda:0;mglisty:2;pchnąć:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|dom:0;chłodny:2;wyjąć:1;podlać:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|prać:1;pochmurny:2;łąka:0;dzielny:2|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|reflektor:0;leżeć:1;garnek:0;papierowy:2|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|zjeść:1;piaskowy:2;pisarz:0;mieszać:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|bezpieczny:2;marynarz:0;świąteczny:2;marzyć:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|zorganizować:1;podłoga:0;dolina:0;mądry:2|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|krawiec:0;pchać:1;ciekawy:2;wędrować:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|maleńki:2;sok:0;szklany:2;ważyć:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|zegarek:0;dobroć:0;gotować:1;ostry:2|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|śledzić:1;aktorka:0;zimny:2;wykopać:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|punktualny:2;wąski:2;światło:0;zanotować:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|zgadywać:1;wtorek:0;dźwięk:0;sportowy:2|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|nagrać:1;błękitny:2;chwila:0;zawołać:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|2|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|płacić:1;nuta:0;przyjemny:2;wieczorny:2|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
cm|rozp|3|Określ części mowy podanych słów.|rzeczownik;czasownik;przymiotnik|grzeczny:2;cukiernia:0;rzeka:0;odlecieć:1|Rzeczownik coś nazywa, czasownik wskazuje czynność lub stan. Przymiotnik nazywa cechę rzeczownika, przysłówek może określać sposób wykonania czynności.
`;

export const X12_CHOICE = `
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „król”?|chmurka*;królewski;królowa;królestwo|Z wyrazem „król” łączą się znaczeniem i budową słowa królowa, królewski, królestwo. Wyraz „chmurka” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „zamek”?|podzamcze;zameczek;zamkowy;szkolny*|Z wyrazem „zamek” łączą się znaczeniem i budową słowa zameczek, zamkowy, podzamcze. Wyraz „szkolny” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „sport”?|dębowy*;sportowo;sportowy;sportowiec|Z wyrazem „sport” łączą się znaczeniem i budową słowa sportowy, sportowiec, sportowo. Wyraz „dębowy” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „góra”?|góral;górski;chlebek*;górka|Z wyrazem „góra” łączą się znaczeniem i budową słowa górski, góral, górka. Wyraz „chlebek” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „ryba”?|rybny;rybak;rybka;miodek*|Z wyrazem „ryba” łączą się znaczeniem i budową słowa rybka, rybak, rybny. Wyraz „miodek” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „kot”?|kociak;kotek;lodowy*;kocica|Z wyrazem „kot” łączą się znaczeniem i budową słowa kotek, kociak, kocica. Wyraz „lodowy” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „kwiat”?|śnieżny*;kwiatowy;kwiatek;kwiaciarnia|Z wyrazem „kwiat” łączą się znaczeniem i budową słowa kwiatek, kwiatowy, kwiaciarnia. Wyraz „śnieżny” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „chmura”?|zachmurzenie;ogrodnik*;chmurka;pochmurny|Z wyrazem „chmura” łączą się znaczeniem i budową słowa chmurka, pochmurny, zachmurzenie. Wyraz „ogrodnik” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „szkoła”?|ręczny*;szkolny;szkolnictwo;szkółka|Z wyrazem „szkoła” łączą się znaczeniem i budową słowa szkolny, szkółka, szkolnictwo. Wyraz „ręczny” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „dąb”?|dąbrowa;nóżka*;dąbek;dębowy|Z wyrazem „dąb” łączą się znaczeniem i budową słowa dębowy, dąbek, dąbrowa. Wyraz „nóżka” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „chleb”?|polny*;chlebak;chlebowy;chlebek|Z wyrazem „chleb” łączą się znaczeniem i budową słowa chlebek, chlebowy, chlebak. Wyraz „polny” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „miód”?|miodowy;miodek;serowy*;miodownik|Z wyrazem „miód” łączą się znaczeniem i budową słowa miodek, miodowy, miodownik. Wyraz „serowy” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „lód”?|sadownik*;lodowy;lodówka;lodowiec|Z wyrazem „lód” łączą się znaczeniem i budową słowa lodowy, lodowiec, lodówka. Wyraz „sadownik” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „śnieg”?|cukrowy*;śnieżek;śnieżny;śnieżyca|Z wyrazem „śnieg” łączą się znaczeniem i budową słowa śnieżny, śnieżek, śnieżyca. Wyraz „cukrowy” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „ogród”?|papierek*;ogrodnik;ogrodowy;ogródek|Z wyrazem „ogród” łączą się znaczeniem i budową słowa ogrodnik, ogródek, ogrodowy. Wyraz „papierek” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „ręka”?|rączka;rękaw;wietrzny*;ręczny|Z wyrazem „ręka” łączą się znaczeniem i budową słowa ręczny, rączka, rękaw. Wyraz „wietrzny” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „noga”?|podnóżek;nożny;piesek*;nóżka|Z wyrazem „noga” łączą się znaczeniem i budową słowa nóżka, nożny, podnóżek. Wyraz „piesek” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „pole”?|polny;kamyk*;polowy;pólko|Z wyrazem „pole” łączą się znaczeniem i budową słowa polny, pólko, polowy. Wyraz „kamyk” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „ser”?|dróżka*;serek;sernik;serowy|Z wyrazem „ser” łączą się znaczeniem i budową słowa serowy, serek, sernik. Wyraz „dróżka” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „sad”?|sadownik;sadownictwo;sadowniczy;zimowy*|Z wyrazem „sad” łączą się znaczeniem i budową słowa sadownik, sadownictwo, sadowniczy. Wyraz „zimowy” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „cukier”?|deszczowy*;cukrowy;cukiernia;cukierek|Z wyrazem „cukier” łączą się znaczeniem i budową słowa cukrowy, cukierek, cukiernia. Wyraz „deszczowy” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „papier”?|słoneczny*;papiernia;papierowy;papierek|Z wyrazem „papier” łączą się znaczeniem i budową słowa papierek, papierowy, papiernia. Wyraz „słoneczny” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „wiatr”?|miejski*;wietrzny;wiaterek;wiatrak|Z wyrazem „wiatr” łączą się znaczeniem i budową słowa wietrzny, wiaterek, wiatrak. Wyraz „miejski” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „pies”?|psi;królowa*;piesek;psiak|Z wyrazem „pies” łączą się znaczeniem i budową słowa piesek, psi, psiak. Wyraz „królowa” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „kamień”?|kamyk;zameczek*;kamienisty;kamienny|Z wyrazem „kamień” łączą się znaczeniem i budową słowa kamyk, kamienny, kamienisty. Wyraz „zameczek” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „droga”?|dróżka;drogowiec;sportowy*;drogowy|Z wyrazem „droga” łączą się znaczeniem i budową słowa dróżka, drogowy, drogowiec. Wyraz „sportowy” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „zima”?|górski*;zimować;zimowy;zimowisko|Z wyrazem „zima” łączą się znaczeniem i budową słowa zimowy, zimować, zimowisko. Wyraz „górski” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „deszcz”?|rybka*;deszczowy;deszczyk;deszczomierz|Z wyrazem „deszcz” łączą się znaczeniem i budową słowa deszczowy, deszczyk, deszczomierz. Wyraz „rybka” należy do innej rodziny.
sl|rodz|3|Który wyraz NIE należy do rodziny wyrazu „słońce”?|słoneczny;słonecznik;słoneczko;kotek*|Z wyrazem „słońce” łączą się znaczeniem i budową słowa słoneczny, słoneczko, słonecznik. Wyraz „kotek” należy do innej rodziny.
sl|rodz|4|Który wyraz NIE należy do rodziny wyrazu „miasto”?|przedmieście;miejski;kwiatek*;miasteczko|Z wyrazem „miasto” łączą się znaczeniem i budową słowa miejski, miasteczko, przedmieście. Wyraz „kwiatek” należy do innej rodziny.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „tunelu” (dopełniacz lp.)?|wąskiego*;wąskim;wąskiemu;wąski|Poprawna para to „wąskiego tunelu”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „płot” (mianownik lp.)?|wysoki*;wysokiemu;wysokim;wysokiego|Poprawna para to „wysoki płot”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „szaliku” (miejscownik lp.)?|lekki;lekkim*;lekkiemu;lekkiego|Poprawna para to „lekkim szaliku”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „stołem” (narzędnik lp.)?|drewnianym*;drewniany;drewnianego;drewnianemu|Poprawna para to „drewnianym stołem”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „zeszytowi” (celownik lp.)?|gruby;grubego;grubym;grubemu*|Poprawna para to „grubemu zeszytowi”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „medalu” (dopełniacz lp.)?|złotemu;złoty;złotego*;złotym|Poprawna para to „złotego medalu”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „konkurs” (mianownik lp.)?|szkolnego;szkolnemu;szkolny*;szkolnym|Poprawna para to „szkolny konkurs”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „kocu” (miejscownik lp.)?|ciepłego;ciepłym*;ciepłemu;ciepły|Poprawna para to „ciepłym kocu”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „koncertem” (narzędnik lp.)?|głośnemu;głośny;głośnego;głośnym*|Poprawna para to „głośnym koncertem”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „liściowi” (celownik lp.)?|żółtym;żółtego;żółtemu*;żółty|Poprawna para to „żółtemu liściowi”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „pomysłu” (dopełniacz lp.)?|dobrego*;dobry;dobremu;dobrym|Poprawna para to „dobrego pomysłu”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „samolot” (mianownik lp.)?|papierowym;papierowego;papierowemu;papierowy*|Poprawna para to „papierowy samolot”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „pociągu” (miejscownik lp.)?|szybkim*;szybkiemu;szybki;szybkiego|Poprawna para to „szybkim pociągu”. Zgadza się przypadek i liczba, a rodzaj jest męski.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „burzą” (narzędnik lp.)?|wiosennej;wiosenna;wiosenną*|Poprawna para to „wiosenną burzą”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „ścieżce” (celownik lp.)?|leśną;leśnej*;leśna|Poprawna para to „leśnej ścieżce”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „poduszki” (dopełniacz lp.)?|miękką;miękka;miękkiej*|Poprawna para to „miękkiej poduszki”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „wyspa” (mianownik lp.)?|małą;małej;mała*|Poprawna para to „mała wyspa”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „klasie” (miejscownik lp.)?|nową;nowej*;nowa|Poprawna para to „nowej klasie”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „kredką” (narzędnik lp.)?|kolorową*;kolorowej;kolorowa|Poprawna para to „kolorową kredką”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „walizce” (celownik lp.)?|dużą;dużej*;duża|Poprawna para to „dużej walizce”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „chmury” (dopełniacz lp.)?|szarą;szarej*;szara|Poprawna para to „szarej chmury”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „koszula” (mianownik lp.)?|biała*;białą;białej|Poprawna para to „biała koszula”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „bułce” (miejscownik lp.)?|świeża;świeżą;świeżej*|Poprawna para to „świeżej bułce”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „gałęzią” (narzędnik lp.)?|sucha;suchą*;suchej|Poprawna para to „suchą gałęzią”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „drużynie” (celownik lp.)?|sportowa;sportowej*;sportową|Poprawna para to „sportowej drużynie”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „bramy” (dopełniacz lp.)?|kamiennej*;kamienna;kamienną|Poprawna para to „kamiennej bramy”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „tarcza” (mianownik lp.)?|okrągłą;okrągła*;okrągłej|Poprawna para to „okrągła tarcza”. Zgadza się przypadek i liczba, a rodzaj jest żeński.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „lecie” (miejscownik lp.)?|słonecznym*;słonecznego;słoneczne;słonecznemu|Poprawna para to „słonecznym lecie”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „niebem” (narzędnik lp.)?|jasnego;jasnym*;jasnemu;jasne|Poprawna para to „jasnym niebem”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „lustru” (celownik lp.)?|stare;starego;starym;staremu*|Poprawna para to „staremu lustru”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „mleka” (dopełniacz lp.)?|zimnego*;zimnemu;zimne;zimnym|Poprawna para to „zimnego mleka”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „imię” (mianownik lp.)?|pięknemu;piękne*;pięknego;pięknym|Poprawna para to „piękne imię”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „łóżku” (miejscownik lp.)?|miękkim*;miękkiego;miękkiemu;miękkie|Poprawna para to „miękkim łóżku”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „kołem” (narzędnik lp.)?|wielkiego;wielkiemu;wielkim*;wielkie|Poprawna para to „wielkim kołem”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „zdjęciu” (celownik lp.)?|rodzinne;rodzinnemu*;rodzinnym;rodzinnego|Poprawna para to „rodzinnemu zdjęciu”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „przejścia” (dopełniacz lp.)?|bezpiecznym;bezpieczne;bezpiecznemu;bezpiecznego*|Poprawna para to „bezpiecznego przejścia”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „zwierzę” (mianownik lp.)?|rzadkiemu;rzadkie*;rzadkim;rzadkiego|Poprawna para to „rzadkie zwierzę”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „źródle” (miejscownik lp.)?|małym*;małego;małemu;małe|Poprawna para to „małym źródle”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „zadaniem” (narzędnik lp.)?|ważnym*;ważnemu;ważnego;ważne|Poprawna para to „ważnym zadaniem”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
pm|rozp|4|Która forma przymiotnika pasuje do słowa „miejscu” (celownik lp.)?|bezpiecznego;bezpieczne;bezpiecznym;bezpiecznemu*|Poprawna para to „bezpiecznemu miejscu”. Zgadza się przypadek i liczba, a rodzaj jest nijaki.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… długopisy” (długopis).|dwa*;dwie;dwóch;dwaj|„długopis” ma rodzaj męski. Poprawne połączenie to „dwa długopisy”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… piosenkarki” (piosenkarka).|dwóch;dwa;dwaj;dwie*|„piosenkarka” ma rodzaj żeński. Poprawne połączenie to „dwie piosenkarki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… sznurki” (sznurek).|dwaj;dwie;dwóch;dwa*|„sznurek” ma rodzaj męski. Poprawne połączenie to „dwa sznurki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… małpy” (małpa).|dwa;dwie*;dwaj;dwóch|„małpa” ma rodzaj żeński. Poprawne połączenie to „dwie małpy”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… plany” (plan).|dwa*;dwóch;dwie;dwaj|„plan” ma rodzaj męski. Poprawne połączenie to „dwa plany”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… litery” (litera).|dwóch;dwie*;dwaj;dwa|„litera” ma rodzaj żeński. Poprawne połączenie to „dwie litery”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… marchewki” (marchewka).|dwie*;dwaj;dwa;dwóch|„marchewka” ma rodzaj żeński. Poprawne połączenie to „dwie marchewki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… miarki” (miarka).|dwa;dwaj;dwóch;dwie*|„miarka” ma rodzaj żeński. Poprawne połączenie to „dwie miarki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… gruszki” (gruszka).|dwie*;dwa;dwóch;dwaj|„gruszka” ma rodzaj żeński. Poprawne połączenie to „dwie gruszki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… gwiazdy” (gwiazda).|dwaj;dwóch;dwa;dwie*|„gwiazda” ma rodzaj żeński. Poprawne połączenie to „dwie gwiazdy”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… kościoły” (kościół).|dwaj;dwa*;dwóch;dwie|„kościół” ma rodzaj męski. Poprawne połączenie to „dwa kościoły”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… szafki” (szafka).|dwie*;dwa;dwóch;dwaj|„szafka” ma rodzaj żeński. Poprawne połączenie to „dwie szafki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… teatry” (teatr).|dwóch;dwie;dwa*;dwaj|„teatr” ma rodzaj męski. Poprawne połączenie to „dwa teatry”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… doniczki” (doniczka).|dwa;dwóch;dwaj;dwie*|„doniczka” ma rodzaj żeński. Poprawne połączenie to „dwie doniczki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… kury” (kura).|dwa;dwóch;dwaj;dwie*|„kura” ma rodzaj żeński. Poprawne połączenie to „dwie kury”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… piece” (piec).|dwa*;dwaj;dwie;dwóch|„piec” ma rodzaj męski. Poprawne połączenie to „dwa piece”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… radia” (radio).|dwóch;dwaj;dwie;dwa*|„radio” ma rodzaj nijaki. Poprawne połączenie to „dwa radia”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… guziki” (guzik).|dwóch;dwa*;dwaj;dwie|„guzik” ma rodzaj męski. Poprawne połączenie to „dwa guziki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… zadania” (zadanie).|dwie;dwa*;dwóch;dwaj|„zadanie” ma rodzaj nijaki. Poprawne połączenie to „dwa zadania”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… wiersze” (wiersz).|dwie;dwóch;dwa*;dwaj|„wiersz” ma rodzaj męski. Poprawne połączenie to „dwa wiersze”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… doliny” (dolina).|dwa;dwie*;dwaj;dwóch|„dolina” ma rodzaj żeński. Poprawne połączenie to „dwie doliny”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… stokrotki” (stokrotka).|dwaj;dwóch;dwa;dwie*|„stokrotka” ma rodzaj żeński. Poprawne połączenie to „dwie stokrotki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… wiewiórki” (wiewiórka).|dwie*;dwaj;dwa;dwóch|„wiewiórka” ma rodzaj żeński. Poprawne połączenie to „dwie wiewiórki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… magnesy” (magnes).|dwie;dwaj;dwóch;dwa*|„magnes” ma rodzaj męski. Poprawne połączenie to „dwa magnesy”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… rowery” (rower).|dwóch;dwie;dwa*;dwaj|„rower” ma rodzaj męski. Poprawne połączenie to „dwa rowery”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… krowy” (krowa).|dwa;dwaj;dwóch;dwie*|„krowa” ma rodzaj żeński. Poprawne połączenie to „dwie krowy”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… poniedziałki” (poniedziałek).|dwa*;dwóch;dwaj;dwie|„poniedziałek” ma rodzaj męski. Poprawne połączenie to „dwa poniedziałki”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… ramiona” (ramię).|dwa*;dwie;dwaj;dwóch|„ramię” ma rodzaj nijaki. Poprawne połączenie to „dwa ramiona”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… mieszkania” (mieszkanie).|dwóch;dwie;dwaj;dwa*|„mieszkanie” ma rodzaj nijaki. Poprawne połączenie to „dwa mieszkania”.
lb|form|2|Wybierz zapis liczby 2 w mianowniku. „… place” (plac).|dwóch;dwie;dwa*;dwaj|„plac” ma rodzaj męski. Poprawne połączenie to „dwa place”.
sk|zl@7-8|5|Ponieważ mocno wiało, zamknęliśmy okno. Jakie to zdanie podrzędne okolicznikowe?|przyczyny*;warunku;czasu;przyzwolenia;celu|Zadaj pytanie „dlaczego?”. To zdanie okolicznikowe przyczyny.
sk|zl@7-8|5|Zabraliśmy kalosze, bo padał deszcz. Jakie to zdanie podrzędne okolicznikowe?|czasu;celu;przyczyny*;warunku;przyzwolenia|Zadaj pytanie „dlaczego?”. To zdanie okolicznikowe przyczyny.
sk|zl@7-8|5|Ogród odżył, ponieważ wróciło słońce. Jakie to zdanie podrzędne okolicznikowe?|przyczyny*;czasu;celu;warunku;przyzwolenia|Zadaj pytanie „dlaczego?”. To zdanie okolicznikowe przyczyny.
sk|zl@7-8|5|Zatrzymaliśmy się, gdyż droga była zamknięta. Jakie to zdanie podrzędne okolicznikowe?|czasu;przyczyny*;warunku;celu;przyzwolenia|Zadaj pytanie „dlaczego?”. To zdanie okolicznikowe przyczyny.
sk|zl@7-8|5|Spóźniłem się, bo uciekł mi autobus. Jakie to zdanie podrzędne okolicznikowe?|czasu;celu;przyczyny*;warunku;przyzwolenia|Zadaj pytanie „dlaczego?”. To zdanie okolicznikowe przyczyny.
sk|zl@7-8|5|Gdy zabrzmiał gong, podniosła się kurtyna. Jakie to zdanie podrzędne okolicznikowe?|przyzwolenia;czasu*;warunku;przyczyny;celu|Zadaj pytanie „kiedy?”. To zdanie okolicznikowe czasu.
sk|zl@7-8|5|Wrócę, kiedy skończę trening. Jakie to zdanie podrzędne okolicznikowe?|czasu*;przyzwolenia;warunku;celu;przyczyny|Zadaj pytanie „kiedy?”. To zdanie okolicznikowe czasu.
sk|zl@7-8|5|Zanim zaśniesz, przewietrz pokój. Jakie to zdanie podrzędne okolicznikowe?|czasu*;przyzwolenia;celu;przyczyny;warunku|Zadaj pytanie „kiedy?”. To zdanie okolicznikowe czasu.
sk|zl@7-8|5|Czekaliśmy, aż opadnie mgła. Jakie to zdanie podrzędne okolicznikowe?|przyczyny;czasu*;przyzwolenia;celu;warunku|Zadaj pytanie „kiedy?”. To zdanie okolicznikowe czasu.
sk|zl@7-8|5|Kiedy wstało słońce, rybacy wypłynęli z portu. Jakie to zdanie podrzędne okolicznikowe?|warunku;przyczyny;czasu*;przyzwolenia;celu|Zadaj pytanie „kiedy?”. To zdanie okolicznikowe czasu.
sk|zl@7-8|5|Jeśli zdążymy, obejrzymy zachód słońca. Jakie to zdanie podrzędne okolicznikowe?|czasu;przyczyny;przyzwolenia;celu;warunku*|Zadaj pytanie „pod jakim warunkiem?”. To zdanie okolicznikowe warunku.
sk|zl@7-8|5|Wyruszymy, jeżeli ścieżka wyschnie. Jakie to zdanie podrzędne okolicznikowe?|przyczyny;przyzwolenia;warunku*;celu;czasu|Zadaj pytanie „pod jakim warunkiem?”. To zdanie okolicznikowe warunku.
sk|zl@7-8|5|Gdyby jutro padało, zostalibyśmy w domu. Jakie to zdanie podrzędne okolicznikowe?|warunku*;przyzwolenia;przyczyny;czasu;celu|Zadaj pytanie „pod jakim warunkiem?”. To zdanie okolicznikowe warunku.
sk|zl@7-8|5|Jeżeli zapukasz, otworzę drzwi. Jakie to zdanie podrzędne okolicznikowe?|warunku*;celu;przyczyny;czasu;przyzwolenia|Zadaj pytanie „pod jakim warunkiem?”. To zdanie okolicznikowe warunku.
sk|zl@7-8|5|Pomogę ci, jeśli mnie poprosisz. Jakie to zdanie podrzędne okolicznikowe?|czasu;przyczyny;warunku*;celu;przyzwolenia|Zadaj pytanie „pod jakim warunkiem?”. To zdanie okolicznikowe warunku.
sk|zl@7-8|5|Chociaż było zimno, pływacy weszli do wody. Jakie to zdanie podrzędne okolicznikowe?|warunku;przyczyny;czasu;przyzwolenia*;celu|Zadaj pytanie „mimo czego?”. To zdanie okolicznikowe przyzwolenia.
sk|zl@7-8|5|Mimo że była późna pora, nikt nie ziewał. Jakie to zdanie podrzędne okolicznikowe?|przyczyny;czasu;przyzwolenia*;warunku;celu|Zadaj pytanie „mimo czego?”. To zdanie okolicznikowe przyzwolenia.
sk|zl@7-8|5|Choć boli mnie noga, idę dalej. Jakie to zdanie podrzędne okolicznikowe?|przyzwolenia*;celu;przyczyny;czasu;warunku|Zadaj pytanie „mimo czego?”. To zdanie okolicznikowe przyzwolenia.
sk|zl@7-8|5|Wygrała, chociaż startowała po raz pierwszy. Jakie to zdanie podrzędne okolicznikowe?|przyzwolenia*;celu;przyczyny;warunku;czasu|Zadaj pytanie „mimo czego?”. To zdanie okolicznikowe przyzwolenia.
sk|zl@7-8|5|Chociaż klucz pasował, zamek nie ustąpił. Jakie to zdanie podrzędne okolicznikowe?|czasu;celu;przyczyny;warunku;przyzwolenia*|Zadaj pytanie „mimo czego?”. To zdanie okolicznikowe przyzwolenia.
sk|zl@7-8|5|Ściszyłem muzykę, żeby brat zasnął. Jakie to zdanie podrzędne okolicznikowe?|przyzwolenia;warunku;celu*;przyczyny;czasu|Zadaj pytanie „w jakim celu?”. To zdanie okolicznikowe celu.
sk|zl@7-8|5|Naładowaliśmy baterie, aby latarka działała. Jakie to zdanie podrzędne okolicznikowe?|czasu;przyczyny;warunku;celu*;przyzwolenia|Zadaj pytanie „w jakim celu?”. To zdanie okolicznikowe celu.
sk|zl@7-8|5|Ćwiczę regularnie, żeby poprawić kondycję. Jakie to zdanie podrzędne okolicznikowe?|przyczyny;celu*;czasu;warunku;przyzwolenia|Zadaj pytanie „w jakim celu?”. To zdanie okolicznikowe celu.
sk|zl@7-8|5|Zatrzymałem rower, by przepuścić pieszych. Jakie to zdanie podrzędne okolicznikowe?|warunku;celu*;przyzwolenia;przyczyny;czasu|Zadaj pytanie „w jakim celu?”. To zdanie okolicznikowe celu.
sk|zl@7-8|5|Wstała wcześnie, aby zdążyć na pociąg. Jakie to zdanie podrzędne okolicznikowe?|przyczyny;warunku;przyzwolenia;celu*;czasu|Zadaj pytanie „w jakim celu?”. To zdanie okolicznikowe celu.
sk|zl@7-8|5|Słońce zaszło i zapadła cisza. Jak połączono zdania współrzędne?|wynikowe;przeciwstawne;rozłączne;łączne*|Oba zdarzenia są połączone. Poprawna odpowiedź to „łączne”.
sk|zl@7-8|5|Wiatr ustał i morze się uspokoiło. Jak połączono zdania współrzędne?|wynikowe;rozłączne;przeciwstawne;łączne*|Oba zdarzenia są połączone. Poprawna odpowiedź to „łączne”.
sk|zl@7-8|5|Mama piecze chleb i tata gotuje zupę. Jak połączono zdania współrzędne?|łączne*;wynikowe;przeciwstawne;rozłączne|Oba zdarzenia są połączone. Poprawna odpowiedź to „łączne”.
sk|zl@7-8|5|Strumień szumiał i ptaki śpiewały. Jak połączono zdania współrzędne?|rozłączne;przeciwstawne;łączne*;wynikowe|Oba zdarzenia są połączone. Poprawna odpowiedź to „łączne”.
sk|zl@7-8|5|Zgasły światła i rozpoczął się spektakl. Jak połączono zdania współrzędne?|łączne*;wynikowe;rozłączne;przeciwstawne|Oba zdarzenia są połączone. Poprawna odpowiedź to „łączne”.
sk|zl@7-8|5|Było gorąco, ale woda pozostała chłodna. Jak połączono zdania współrzędne?|rozłączne;wynikowe;przeciwstawne*;łączne|Druga treść kontrastuje z pierwszą. Poprawna odpowiedź to „przeciwstawne”.
sk|zl@7-8|5|Chciałem wejść, lecz drzwi były zamknięte. Jak połączono zdania współrzędne?|rozłączne;łączne;wynikowe;przeciwstawne*|Druga treść kontrastuje z pierwszą. Poprawna odpowiedź to „przeciwstawne”.
sk|zl@7-8|5|Padało, jednak mecz się odbył. Jak połączono zdania współrzędne?|łączne;rozłączne;wynikowe;przeciwstawne*|Druga treść kontrastuje z pierwszą. Poprawna odpowiedź to „przeciwstawne”.
sk|zl@7-8|5|Biegłam szybko, ale autobus odjechał. Jak połączono zdania współrzędne?|przeciwstawne*;rozłączne;wynikowe;łączne|Druga treść kontrastuje z pierwszą. Poprawna odpowiedź to „przeciwstawne”.
sk|zl@7-8|5|Szukaliśmy długo, lecz skarb zniknął. Jak połączono zdania współrzędne?|wynikowe;przeciwstawne*;rozłączne;łączne|Druga treść kontrastuje z pierwszą. Poprawna odpowiedź to „przeciwstawne”.
sk|zl@7-8|5|Pojedziemy koleją albo wujek nas zawiezie. Jak połączono zdania współrzędne?|rozłączne*;przeciwstawne;wynikowe;łączne|Są dwie możliwości do wyboru. Poprawna odpowiedź to „rozłączne”.
sk|zl@7-8|5|Pójdę na basen lub kuzyn zaprosi mnie na spacer. Jak połączono zdania współrzędne?|przeciwstawne;rozłączne*;wynikowe;łączne|Są dwie możliwości do wyboru. Poprawna odpowiedź to „rozłączne”.
sk|zl@7-8|5|Albo ty zapłacisz, albo ja kupię bilety. Jak połączono zdania współrzędne?|rozłączne*;łączne;wynikowe;przeciwstawne|Są dwie możliwości do wyboru. Poprawna odpowiedź to „rozłączne”.
sk|zl@7-8|5|Wrócisz sam czy ktoś po ciebie przyjedzie? Jak połączono zdania współrzędne?|wynikowe;łączne;rozłączne*;przeciwstawne|Są dwie możliwości do wyboru. Poprawna odpowiedź to „rozłączne”.
sk|zl@7-8|5|Dziś ty gotujesz albo brat zamówi pizzę. Jak połączono zdania współrzędne?|łączne;rozłączne*;przeciwstawne;wynikowe|Są dwie możliwości do wyboru. Poprawna odpowiedź to „rozłączne”.
sk|zl@7-8|5|Zrobiło się ciemno, więc włączyłem lampę. Jak połączono zdania współrzędne?|wynikowe*;przeciwstawne;łączne;rozłączne|Druga część podaje skutek. Poprawna odpowiedź to „wynikowe”.
sk|zl@7-8|5|Autobus odjechał, zatem wrócimy pieszo. Jak połączono zdania współrzędne?|rozłączne;wynikowe*;łączne;przeciwstawne|Druga część podaje skutek. Poprawna odpowiedź to „wynikowe”.
sk|zl@7-8|5|Zatrzasnąłem drzwi, więc musiałem zadzwonić. Jak połączono zdania współrzędne?|rozłączne;łączne;przeciwstawne;wynikowe*|Druga część podaje skutek. Poprawna odpowiedź to „wynikowe”.
sk|zl@7-8|5|Zabrakło chleba, dlatego poszliśmy do piekarni. Jak połączono zdania współrzędne?|rozłączne;wynikowe*;przeciwstawne;łączne|Druga część podaje skutek. Poprawna odpowiedź to „wynikowe”.
sk|zl@7-8|5|Skończyła się przerwa, więc uczniowie weszli do klasy. Jak połączono zdania współrzędne?|łączne;rozłączne;przeciwstawne;wynikowe*|Druga część podaje skutek. Poprawna odpowiedź to „wynikowe”.
sk|zl@7-8|5|Wiem, gdzie zimują bociany. Jaki jest rodzaj zdania podrzędnego?|okolicznikowe celu;dopełnieniowe*;przydawkowe|Zdanie odpowiada na pytanie „co?” od czasownika. Poprawna odpowiedź to „dopełnieniowe”.
sk|zl@7-8|5|Powiedz, kto wygrał zawody. Jaki jest rodzaj zdania podrzędnego?|okolicznikowe celu;dopełnieniowe*;przydawkowe|Zdanie odpowiada na pytanie „co?” od czasownika. Poprawna odpowiedź to „dopełnieniowe”.
sk|zl@7-8|5|Pamiętam, jak pachniał sad. Jaki jest rodzaj zdania podrzędnego?|okolicznikowe celu;dopełnieniowe*;przydawkowe|Zdanie odpowiada na pytanie „co?” od czasownika. Poprawna odpowiedź to „dopełnieniowe”.
sk|zl@7-8|5|Zauważyłam, że śnieg stopniał. Jaki jest rodzaj zdania podrzędnego?|dopełnieniowe*;przydawkowe;okolicznikowe celu|Zdanie odpowiada na pytanie „co?” od czasownika. Poprawna odpowiedź to „dopełnieniowe”.
sk|zl@7-8|5|Czuję, że nadchodzi burza. Jaki jest rodzaj zdania podrzędnego?|przydawkowe;okolicznikowe celu;dopełnieniowe*|Zdanie odpowiada na pytanie „co?” od czasownika. Poprawna odpowiedź to „dopełnieniowe”.
sk|zl@7-8|5|To jest rower, który wygrałem. Jaki jest rodzaj zdania podrzędnego?|okolicznikowe celu;przydawkowe*;dopełnieniowe|Zdanie określa rzeczownik. Poprawna odpowiedź to „przydawkowe”.
sk|zl@7-8|5|Znalazłam muszlę, którą zgubiłeś. Jaki jest rodzaj zdania podrzędnego?|dopełnieniowe;okolicznikowe celu;przydawkowe*|Zdanie określa rzeczownik. Poprawna odpowiedź to „przydawkowe”.
sk|zl@7-8|5|Poznaliśmy człowieka, który zbudował tę łódź. Jaki jest rodzaj zdania podrzędnego?|okolicznikowe celu;dopełnieniowe;przydawkowe*|Zdanie określa rzeczownik. Poprawna odpowiedź to „przydawkowe”.
sk|zl@7-8|5|Zwiedziliśmy dom, w którym mieszkał poeta. Jaki jest rodzaj zdania podrzędnego?|przydawkowe*;dopełnieniowe;okolicznikowe celu|Zdanie określa rzeczownik. Poprawna odpowiedź to „przydawkowe”.
sk|zl@7-8|5|Zatrzymaliśmy zegar, który spieszył się o minutę. Jaki jest rodzaj zdania podrzędnego?|okolicznikowe celu;dopełnieniowe;przydawkowe*|Zdanie określa rzeczownik. Poprawna odpowiedź to „przydawkowe”.
sk|rown|2|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Zakaz fotografowania” i „Zakładamy kaski”.|Zakładamy kaski;Zakaz fotografowania*|„Zakładamy kaski” zawiera orzeczenie. W wypowiedzeniu „Zakaz fotografowania” go nie ma.
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Kto dzwoni” i „Wejście od podwórza”.|Kto dzwoni;Wejście od podwórza*|„Kto dzwoni” zawiera orzeczenie. W wypowiedzeniu „Wejście od podwórza” go nie ma.
sk|rown|4|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Uważaj na rowery” i „Uwaga na mokrą podłogę”.|Uwaga na mokrą podłogę*;Uważaj na rowery|„Uważaj na rowery” zawiera orzeczenie. W wypowiedzeniu „Uwaga na mokrą podłogę” go nie ma.
sk|rown|2|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Koniec meczu” i „Kot mruczy”.|Koniec meczu*;Kot mruczy|„Kot mruczy” zawiera orzeczenie. W wypowiedzeniu „Koniec meczu” go nie ma.
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Odjazd za pięć minut” i „Spotkamy się jutro”.|Odjazd za pięć minut*;Spotkamy się jutro|„Spotkamy się jutro” zawiera orzeczenie. W wypowiedzeniu „Odjazd za pięć minut” go nie ma.
sk|rown|4|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Bilety do kontroli” i „Otwórz zeszyt”.|Bilety do kontroli*;Otwórz zeszyt|„Otwórz zeszyt” zawiera orzeczenie. W wypowiedzeniu „Bilety do kontroli” go nie ma.
sk|rown|2|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Cisza na korytarzu” i „Wracamy natychmiast”.|Cisza na korytarzu*;Wracamy natychmiast|„Wracamy natychmiast” zawiera orzeczenie. W wypowiedzeniu „Cisza na korytarzu” go nie ma.
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Przerwa na obiad” i „Pachnie chlebem”.|Przerwa na obiad*;Pachnie chlebem|„Pachnie chlebem” zawiera orzeczenie. W wypowiedzeniu „Przerwa na obiad” go nie ma.
sk|rown|4|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Proszę usiąść” i „Kto przy tablicy”.|Proszę usiąść;Kto przy tablicy*|„Proszę usiąść” zawiera orzeczenie. W wypowiedzeniu „Kto przy tablicy” go nie ma.
sk|rown|2|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „O której zbiórka” i „Zaczynamy”.|Zaczynamy;O której zbiórka*|„Zaczynamy” zawiera orzeczenie. W wypowiedzeniu „O której zbiórka” go nie ma.
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Parking przy boisku” i „Pojedziemy nad jezioro”.|Parking przy boisku*;Pojedziemy nad jezioro|„Pojedziemy nad jezioro” zawiera orzeczenie. W wypowiedzeniu „Parking przy boisku” go nie ma.
sk|rown|4|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Zapisy do piątku” i „Zamknij furtkę”.|Zapisy do piątku*;Zamknij furtkę|„Zamknij furtkę” zawiera orzeczenie. W wypowiedzeniu „Zapisy do piątku” go nie ma.
sk|rown|2|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Gdzie mieszkasz” i „Wyjście awaryjne”.|Wyjście awaryjne*;Gdzie mieszkasz|„Gdzie mieszkasz” zawiera orzeczenie. W wypowiedzeniu „Wyjście awaryjne” go nie ma.
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Pobudka o świcie” i „Poczekaj chwilę”.|Poczekaj chwilę;Pobudka o świcie*|„Poczekaj chwilę” zawiera orzeczenie. W wypowiedzeniu „Pobudka o świcie” go nie ma.
sk|rown|4|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Ucichły rozmowy” i „Za chwilę finał”.|Za chwilę finał*;Ucichły rozmowy|„Ucichły rozmowy” zawiera orzeczenie. W wypowiedzeniu „Za chwilę finał” go nie ma.
sk|rown|2|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Ostatni przystanek” i „Trenujemy rzuty”.|Trenujemy rzuty;Ostatni przystanek*|„Trenujemy rzuty” zawiera orzeczenie. W wypowiedzeniu „Ostatni przystanek” go nie ma.
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Słyszysz burzę” i „Gdzie mój plecak”.|Gdzie mój plecak*;Słyszysz burzę|„Słyszysz burzę” zawiera orzeczenie. W wypowiedzeniu „Gdzie mój plecak” go nie ma.
sk|rown|4|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Zaraz wiadomości” i „Pamiętaj o wodzie”.|Zaraz wiadomości*;Pamiętaj o wodzie|„Pamiętaj o wodzie” zawiera orzeczenie. W wypowiedzeniu „Zaraz wiadomości” go nie ma.
sk|rown|2|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Dwa bilety do kina” i „Tutaj odpoczniemy”.|Tutaj odpoczniemy;Dwa bilety do kina*|„Tutaj odpoczniemy” zawiera orzeczenie. W wypowiedzeniu „Dwa bilety do kina” go nie ma.
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Zegar stanął” i „Pora na trening”.|Zegar stanął;Pora na trening*|„Zegar stanął” zawiera orzeczenie. W wypowiedzeniu „Pora na trening” go nie ma.
sk|rown|4|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Pilny komunikat dla pasażerów” i „Daj mi znak”.|Pilny komunikat dla pasażerów*;Daj mi znak|„Daj mi znak” zawiera orzeczenie. W wypowiedzeniu „Pilny komunikat dla pasażerów” go nie ma.
sk|rown|2|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Zgaście światło” i „Ręce do góry”.|Zgaście światło;Ręce do góry*|„Zgaście światło” zawiera orzeczenie. W wypowiedzeniu „Ręce do góry” go nie ma.
sk|rown|3|Które wypowiedzenie jest równoważnikiem zdania? Porównaj „Start o dziewiątej” i „Deszcz pada”.|Start o dziewiątej*;Deszcz pada|„Deszcz pada” zawiera orzeczenie. W wypowiedzeniu „Start o dziewiątej” go nie ma.
sk|rown|4|Które wypowiedzenie jest zdaniem? Porównaj „Wstaje dzień” i „Powrót wieczorem”.|Wstaje dzień*;Powrót wieczorem|„Wstaje dzień” zawiera orzeczenie. W wypowiedzeniu „Powrót wieczorem” go nie ma.
sk|rown|2|Które wypowiedzenie jest zdaniem? Porównaj „Wstęp wolny” i „Bibliotekarz otworzył czytelnię”.|Wstęp wolny;Bibliotekarz otworzył czytelnię*|„Bibliotekarz otworzył czytelnię” zawiera orzeczenie. W wypowiedzeniu „Wstęp wolny” go nie ma.
sk|rown|3|Które wypowiedzenie jest zdaniem? Porównaj „Prośba o spokój” i „Ściemnia się”.|Ściemnia się*;Prośba o spokój|„Ściemnia się” zawiera orzeczenie. W wypowiedzeniu „Prośba o spokój” go nie ma.
sk|rown|4|Które wypowiedzenie jest zdaniem? Porównaj „Wolne miejsca z tyłu” i „Zrobimy przerwę”.|Wolne miejsca z tyłu;Zrobimy przerwę*|„Zrobimy przerwę” zawiera orzeczenie. W wypowiedzeniu „Wolne miejsca z tyłu” go nie ma.
sk|rown|2|Które wypowiedzenie jest zdaniem? Porównaj „Skąd wracasz” i „W lewo za mostem”.|Skąd wracasz*;W lewo za mostem|„Skąd wracasz” zawiera orzeczenie. W wypowiedzeniu „W lewo za mostem” go nie ma.
sk|rown|3|Które wypowiedzenie jest zdaniem? Porównaj „Pada śnieg” i „Niespodzianka dla babci”.|Niespodzianka dla babci;Pada śnieg*|„Pada śnieg” zawiera orzeczenie. W wypowiedzeniu „Niespodzianka dla babci” go nie ma.
sk|rown|4|Które wypowiedzenie jest zdaniem? Porównaj „Uśmiechnij się” i „Jutro sprawdzian”.|Uśmiechnij się*;Jutro sprawdzian|„Uśmiechnij się” zawiera orzeczenie. W wypowiedzeniu „Jutro sprawdzian” go nie ma.
sk|rown|2|Które wypowiedzenie jest zdaniem? Porównaj „Jest chłodno” i „Zamknięcie wystawy w sobotę”.|Zamknięcie wystawy w sobotę;Jest chłodno*|„Jest chłodno” zawiera orzeczenie. W wypowiedzeniu „Zamknięcie wystawy w sobotę” go nie ma.
sk|rown|3|Które wypowiedzenie jest zdaniem? Porównaj „Przesuń krzesło” i „Koniec lekcji”.|Koniec lekcji;Przesuń krzesło*|„Przesuń krzesło” zawiera orzeczenie. W wypowiedzeniu „Koniec lekcji” go nie ma.
sk|rown|4|Które wypowiedzenie jest zdaniem? Porównaj „Tędy biegnie szlak” i „Przejście drugą stroną”.|Tędy biegnie szlak*;Przejście drugą stroną|„Tędy biegnie szlak” zawiera orzeczenie. W wypowiedzeniu „Przejście drugą stroną” go nie ma.
sk|rown|2|Które wypowiedzenie jest zdaniem? Porównaj „Wjazd od ulicy” i „Spadnie deszcz”.|Wjazd od ulicy;Spadnie deszcz*|„Spadnie deszcz” zawiera orzeczenie. W wypowiedzeniu „Wjazd od ulicy” go nie ma.
sk|rown|3|Które wypowiedzenie jest zdaniem? Porównaj „Dziś uroczyste otwarcie” i „Zgubili czapkę”.|Zgubili czapkę*;Dziś uroczyste otwarcie|„Zgubili czapkę” zawiera orzeczenie. W wypowiedzeniu „Dziś uroczyste otwarcie” go nie ma.
sk|rown|4|Które wypowiedzenie jest zdaniem? Porównaj „Zbiórka przy bramie” i „Podziwiam góry”.|Podziwiam góry*;Zbiórka przy bramie|„Podziwiam góry” zawiera orzeczenie. W wypowiedzeniu „Zbiórka przy bramie” go nie ma.
sk|rown|2|Które wypowiedzenie jest zdaniem? Porównaj „Paczka dla pana” i „Nie rozmawiajcie”.|Nie rozmawiajcie*;Paczka dla pana|„Nie rozmawiajcie” zawiera orzeczenie. W wypowiedzeniu „Paczka dla pana” go nie ma.
sk|rown|3|Które wypowiedzenie jest zdaniem? Porównaj „Kończymy zajęcia” i „Następna próba w środę”.|Następna próba w środę;Kończymy zajęcia*|„Kończymy zajęcia” zawiera orzeczenie. W wypowiedzeniu „Następna próba w środę” go nie ma.
sk|rown|4|Które wypowiedzenie jest zdaniem? Porównaj „Bądź ostrożny” i „Wycieczka w góry”.|Bądź ostrożny*;Wycieczka w góry|„Bądź ostrożny” zawiera orzeczenie. W wypowiedzeniu „Wycieczka w góry” go nie ma.
sk|rown|2|Które wypowiedzenie jest zdaniem? Porównaj „Trwa koncert” i „Za rogiem apteka”.|Za rogiem apteka;Trwa koncert*|„Trwa koncert” zawiera orzeczenie. W wypowiedzeniu „Za rogiem apteka” go nie ma.
sk|rown|3|Które wypowiedzenie jest zdaniem? Porównaj „To jest nasz dom” i „Ostrożnie na schodach”.|To jest nasz dom*;Ostrożnie na schodach|„To jest nasz dom” zawiera orzeczenie. W wypowiedzeniu „Ostrożnie na schodach” go nie ma.
sk|rown|4|Które wypowiedzenie jest zdaniem? Porównaj „Gdzie rośnie dąb” i „Co za widok”.|Co za widok;Gdzie rośnie dąb*|„Gdzie rośnie dąb” zawiera orzeczenie. W wypowiedzeniu „Co za widok” go nie ma.
sk|rown|2|Które wypowiedzenie jest zdaniem? Porównaj „Umyj ręce” i „Pierwszy dzień wakacji”.|Umyj ręce*;Pierwszy dzień wakacji|„Umyj ręce” zawiera orzeczenie. W wypowiedzeniu „Pierwszy dzień wakacji” go nie ma.
sk|rown|3|Które wypowiedzenie jest zdaniem? Porównaj „Gdzie klucze” i „Słuchamy radia”.|Gdzie klucze;Słuchamy radia*|„Słuchamy radia” zawiera orzeczenie. W wypowiedzeniu „Gdzie klucze” go nie ma.
sk|rown|4|Które wypowiedzenie jest zdaniem? Porównaj „Naprawię lampkę” i „Kawa czy herbata”.|Naprawię lampkę*;Kawa czy herbata|„Naprawię lampkę” zawiera orzeczenie. W wypowiedzeniu „Kawa czy herbata” go nie ma.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „bez parasola”.|miejscownik;celownik;narzędnik;dopełniacz*|„bez” łączy się tutaj z formą „parasola”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „od sąsiada”.|miejscownik;dopełniacz*;narzędnik;celownik|„od” łączy się tutaj z formą „sąsiada”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „do lasu”.|biernik;dopełniacz*;miejscownik;celownik|„do” łączy się tutaj z formą „lasu”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „dla rodziny”.|biernik;dopełniacz*;celownik;miejscownik|„dla” łączy się tutaj z formą „rodziny”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „obok szkoły”.|dopełniacz*;celownik;narzędnik;biernik|„obok” łączy się tutaj z formą „szkoły”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „wokół jeziora”.|miejscownik;narzędnik;dopełniacz*;celownik|„wokół” łączy się tutaj z formą „jeziora”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „zza drzewa”.|biernik;miejscownik;dopełniacz*;celownik|„zza” łączy się tutaj z formą „drzewa”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „spod mostu”.|narzędnik;biernik;dopełniacz*;miejscownik|„spod” łączy się tutaj z formą „mostu”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „wzdłuż brzegu”.|celownik;biernik;miejscownik;dopełniacz*|„wzdłuż” łączy się tutaj z formą „brzegu”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „zamiast cukru”.|dopełniacz*;miejscownik;biernik;celownik|„zamiast” łączy się tutaj z formą „cukru”. Jest to dopełniacz. Pytania pomocnicze to „kogo? czego?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „przez most”.|dopełniacz;celownik;narzędnik;biernik*|„przez” łączy się tutaj z formą „most”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „na wyspę”.|narzędnik;miejscownik;biernik*;celownik|„na” łączy się tutaj z formą „wyspę”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „pod ławkę”.|miejscownik;narzędnik;celownik;biernik*|„pod” łączy się tutaj z formą „ławkę”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „za bramę”.|dopełniacz;biernik*;narzędnik;celownik|„za” łączy się tutaj z formą „bramę”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „przed dom”.|biernik*;dopełniacz;narzędnik;celownik|„przed” łączy się tutaj z formą „dom”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „nad rzekę”.|narzędnik;dopełniacz;celownik;biernik*|„nad” łączy się tutaj z formą „rzekę”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „w kieszeń”.|celownik;narzędnik;biernik*;dopełniacz|„w” łączy się tutaj z formą „kieszeń”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „po piłkę”.|dopełniacz;narzędnik;celownik;biernik*|„po” łączy się tutaj z formą „piłkę”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „na scenę”.|biernik*;narzędnik;celownik;dopełniacz|„na” łączy się tutaj z formą „scenę”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „przez furtkę”.|celownik;dopełniacz;miejscownik;biernik*|„przez” łączy się tutaj z formą „furtkę”. Jest to biernik. Pytania pomocnicze to „kogo? co?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „z gitarą”.|dopełniacz;celownik;biernik;narzędnik*|„z” łączy się tutaj z formą „gitarą”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „pod stołem”.|dopełniacz;celownik;narzędnik*;miejscownik|„pod” łączy się tutaj z formą „stołem”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „nad głową”.|miejscownik;dopełniacz;biernik;narzędnik*|„nad” łączy się tutaj z formą „głową”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „za płotem”.|biernik;miejscownik;celownik;narzędnik*|„za” łączy się tutaj z formą „płotem”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „przed wejściem”.|miejscownik;biernik;narzędnik*;dopełniacz|„przed” łączy się tutaj z formą „wejściem”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „między drzewami”.|biernik;miejscownik;narzędnik*;celownik|„między” łączy się tutaj z formą „drzewami”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „z uśmiechem”.|biernik;dopełniacz;narzędnik*;celownik|„z” łączy się tutaj z formą „uśmiechem”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „pod poduszką”.|celownik;miejscownik;narzędnik*;biernik|„pod” łączy się tutaj z formą „poduszką”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „nad oceanem”.|dopełniacz;biernik;narzędnik*;miejscownik|„nad” łączy się tutaj z formą „oceanem”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „za kurtyną”.|dopełniacz;narzędnik*;biernik;miejscownik|„za” łączy się tutaj z formą „kurtyną”. Jest to narzędnik. Pytania pomocnicze to „z kim? z czym?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „w parku”.|celownik;narzędnik;miejscownik*;biernik|„w” łączy się tutaj z formą „parku”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „na biurku”.|miejscownik*;biernik;narzędnik;dopełniacz|„na” łączy się tutaj z formą „biurku”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „przy szkole”.|dopełniacz;miejscownik*;narzędnik;celownik|„przy” łączy się tutaj z formą „szkole”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „po spacerze”.|biernik;narzędnik;miejscownik*;dopełniacz|„po” łączy się tutaj z formą „spacerze”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „o podróży”.|miejscownik*;narzędnik;celownik;biernik|„o” łączy się tutaj z formą „podróży”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „w autobusie”.|dopełniacz;biernik;miejscownik*;celownik|„w” łączy się tutaj z formą „autobusie”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „na podłodze”.|biernik;celownik;miejscownik*;narzędnik|„na” łączy się tutaj z formą „podłodze”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „przy kominku”.|dopełniacz;celownik;biernik;miejscownik*|„przy” łączy się tutaj z formą „kominku”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „po meczu”.|celownik;miejscownik*;narzędnik;dopełniacz|„po” łączy się tutaj z formą „meczu”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „o przygodzie”.|biernik;dopełniacz;miejscownik*;narzędnik|„o” łączy się tutaj z formą „przygodzie”. Jest to miejscownik. Pytania pomocnicze to „o kim? o czym?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „ku słońcu”.|narzędnik;celownik*;miejscownik;biernik|„ku” łączy się tutaj z formą „słońcu”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „dzięki trenerowi”.|celownik*;narzędnik;miejscownik;dopełniacz|„dzięki” łączy się tutaj z formą „trenerowi”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „wbrew zakazowi”.|narzędnik;biernik;dopełniacz;celownik*|„wbrew” łączy się tutaj z formą „zakazowi”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „przeciw wiatrowi”.|narzędnik;dopełniacz;miejscownik;celownik*|„przeciw” łączy się tutaj z formą „wiatrowi”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „ku rzece”.|celownik*;biernik;dopełniacz;narzędnik|„ku” łączy się tutaj z formą „rzece”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „dzięki pomocy”.|biernik;narzędnik;celownik*;dopełniacz|„dzięki” łączy się tutaj z formą „pomocy”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „wbrew pozorom”.|dopełniacz;biernik;miejscownik;celownik*|„wbrew” łączy się tutaj z formą „pozorom”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|pi|5|Jakiego przypadka wymaga tu przyimek? „ku wyjściu”.|dopełniacz;biernik;narzędnik;celownik*|„ku” łączy się tutaj z formą „wyjściu”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|pi|3|Jakiego przypadka wymaga tu przyimek? „dzięki przyjaciołom”.|dopełniacz;narzędnik;miejscownik;celownik*|„dzięki” łączy się tutaj z formą „przyjaciołom”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|pi|4|Jakiego przypadka wymaga tu przyimek? „wbrew zasadom”.|celownik*;biernik;dopełniacz;miejscownik|„wbrew” łączy się tutaj z formą „zasadom”. Jest to celownik. Pytania pomocnicze to „komu? czemu?”.
nd|sp@6-8|5|Zostałem w domu, [bo] miałem gorączkę. Co wprowadza wyróżniony spójnik?|cel;przyczynę*;przyzwolenie;czas;warunek|Poznajemy powód zdarzenia.
nd|sp@6-8|5|Nie otwieraj okna, [ponieważ] wieje. Co wprowadza wyróżniony spójnik?|czas;przyczynę*;cel;warunek;przyzwolenie|Poznajemy powód zdarzenia.
nd|sp@6-8|5|Wracamy, [gdyż] nadciąga burza. Co wprowadza wyróżniony spójnik?|przyzwolenie;warunek;przyczynę*;cel;czas|Poznajemy powód zdarzenia.
nd|sp@6-8|5|Zamówiliśmy pizzę, [bo] skończył się chleb. Co wprowadza wyróżniony spójnik?|czas;warunek;cel;przyczynę*;przyzwolenie|Poznajemy powód zdarzenia.
nd|sp@6-8|5|Załóż rękawiczki, [ponieważ] jest mróz. Co wprowadza wyróżniony spójnik?|przyczynę*;czas;warunek;przyzwolenie;cel|Poznajemy powód zdarzenia.
nd|sp@6-8|5|Przyjadę, [jeśli] zdążę na pociąg. Co wprowadza wyróżniony spójnik?|czas;warunek*;przyzwolenie;cel;przyczynę|Ta część wskazuje, od czego zależy druga sytuacja.
nd|sp@6-8|5|[Jeżeli] masz czas, zajrzyj do nas. Co wprowadza wyróżniony spójnik?|warunek*;czas;przyczynę;cel;przyzwolenie|Ta część wskazuje, od czego zależy druga sytuacja.
nd|sp@6-8|5|[Gdyby] świeciło słońce, poszlibyśmy na plażę. Co wprowadza wyróżniony spójnik?|przyczynę;czas;przyzwolenie;cel;warunek*|Ta część wskazuje, od czego zależy druga sytuacja.
nd|sp@6-8|5|Dam znać, [jeśli] coś znajdę. Co wprowadza wyróżniony spójnik?|przyzwolenie;czas;warunek*;przyczynę;cel|Ta część wskazuje, od czego zależy druga sytuacja.
nd|sp@6-8|5|[Jeżeli] wygrasz, otrzymasz puchar. Co wprowadza wyróżniony spójnik?|przyczynę;czas;przyzwolenie;cel;warunek*|Ta część wskazuje, od czego zależy druga sytuacja.
nd|sp@6-8|5|Zabrałem latarkę, [żeby] oświetlić ścieżkę. Co wprowadza wyróżniony spójnik?|przyzwolenie;warunek;przyczynę;cel*;czas|Sprawdź, po co ktoś coś robi.
nd|sp@6-8|5|[Aby] uniknąć tłoku, wyszliśmy wcześniej. Co wprowadza wyróżniony spójnik?|warunek;czas;przyzwolenie;cel*;przyczynę|Sprawdź, po co ktoś coś robi.
nd|sp@6-8|5|Zwolnij, [by] nie zgubić grupy. Co wprowadza wyróżniony spójnik?|przyczynę;cel*;czas;przyzwolenie;warunek|Sprawdź, po co ktoś coś robi.
nd|sp@6-8|5|Przyniosła kredki, [żeby] narysować plan. Co wprowadza wyróżniony spójnik?|czas;cel*;przyczynę;warunek;przyzwolenie|Sprawdź, po co ktoś coś robi.
nd|sp@6-8|5|Weszli na wzgórze, [aby] obejrzeć dolinę. Co wprowadza wyróżniony spójnik?|przyzwolenie;cel*;czas;przyczynę;warunek|Sprawdź, po co ktoś coś robi.
nd|sp@6-8|5|Pociąg ruszył, [zanim] zapadł zmrok. Co wprowadza wyróżniony spójnik?|przyczynę;przyzwolenie;warunek;cel;czas*|Określamy, kiedy coś się wydarzyło lub wydarzy.
nd|sp@6-8|5|[Kiedy] deszcz ucichł, wyszliśmy. Co wprowadza wyróżniony spójnik?|czas*;przyzwolenie;cel;przyczynę;warunek|Określamy, kiedy coś się wydarzyło lub wydarzy.
nd|sp@6-8|5|Zadzwonił budzik, [gdy] jeszcze spałem. Co wprowadza wyróżniony spójnik?|czas*;warunek;cel;przyzwolenie;przyczynę|Określamy, kiedy coś się wydarzyło lub wydarzy.
nd|sp@6-8|5|[Zanim] zaczniemy, sprawdźmy sprzęt. Co wprowadza wyróżniony spójnik?|przyczynę;czas*;warunek;cel;przyzwolenie|Określamy, kiedy coś się wydarzyło lub wydarzy.
nd|sp@6-8|5|Spotkaliśmy się, [kiedy] kwitły jabłonie. Co wprowadza wyróżniony spójnik?|warunek;czas*;przyzwolenie;cel;przyczynę|Określamy, kiedy coś się wydarzyło lub wydarzy.
nd|sp@6-8|5|[Choć] padało, nie otworzył parasola. Co wprowadza wyróżniony spójnik?|czas;cel;przyzwolenie*;warunek;przyczynę|Coś się dzieje mimo przeszkody.
nd|sp@6-8|5|Ukończyłam trasę, [chociaż] byłam zmęczona. Co wprowadza wyróżniony spójnik?|warunek;czas;przyczynę;cel;przyzwolenie*|Coś się dzieje mimo przeszkody.
nd|sp@6-8|5|[Chociaż] wokół panował hałas, dziecko spało. Co wprowadza wyróżniony spójnik?|czas;cel;przyzwolenie*;przyczynę;warunek|Coś się dzieje mimo przeszkody.
nd|sp@6-8|5|Nie poddał się, [choć] przegrywał. Co wprowadza wyróżniony spójnik?|cel;przyzwolenie*;czas;przyczynę;warunek|Coś się dzieje mimo przeszkody.
nd|sp@6-8|5|[Choć] była noc, ulice tętniły życiem. Co wprowadza wyróżniony spójnik?|czas;cel;przyczynę;warunek;przyzwolenie*|Coś się dzieje mimo przeszkody.
nd|pt|3|[Oby] jutro zaświeciło słońce! Co wyraża wyróżniona partykuła?|życzenie*;przeczenie;pytanie|„Oby” wskazuje, czego sobie życzymy.
nd|pt|3|[Oby] wystarczyło miejsc! Co wyraża wyróżniona partykuła?|przeczenie;życzenie*;pytanie|„Oby” wskazuje, czego sobie życzymy.
nd|pt|3|[Oby] spełniło się twoje marzenie! Co wyraża wyróżniona partykuła?|przeczenie;pytanie;życzenie*|„Oby” wskazuje, czego sobie życzymy.
nd|pt|3|[Oby] nam się udało! Co wyraża wyróżniona partykuła?|życzenie*;przeczenie;pytanie|„Oby” wskazuje, czego sobie życzymy.
nd|pt|3|[Oby] zdążyli przed nocą! Co wyraża wyróżniona partykuła?|pytanie;przeczenie;życzenie*|„Oby” wskazuje, czego sobie życzymy.
nd|pt|3|[Czy] znasz tę melodię? Co wyraża wyróżniona partykuła?|pytanie*;przeczenie;życzenie|„Czy” otwiera tu pytanie, na które można odpowiedzieć „tak” lub „nie”.
nd|pt|3|[Czy] mogę otworzyć drzwi? Co wyraża wyróżniona partykuła?|pytanie*;życzenie;przeczenie|„Czy” otwiera tu pytanie, na które można odpowiedzieć „tak” lub „nie”.
nd|pt|3|[Czy] zostaniesz na kolacji? Co wyraża wyróżniona partykuła?|przeczenie;życzenie;pytanie*|„Czy” otwiera tu pytanie, na które można odpowiedzieć „tak” lub „nie”.
nd|pt|3|[Czy] dobrze słyszę? Co wyraża wyróżniona partykuła?|życzenie;pytanie*;przeczenie|„Czy” otwiera tu pytanie, na które można odpowiedzieć „tak” lub „nie”.
nd|pt|3|[Czy] dotarła już przesyłka? Co wyraża wyróżniona partykuła?|pytanie*;przeczenie;życzenie|„Czy” otwiera tu pytanie, na które można odpowiedzieć „tak” lub „nie”.
nd|pt|3|[Nie] umiem jeszcze nurkować. Co wyraża wyróżniona partykuła?|przeczenie*;życzenie;pytanie|„Nie” zaprzecza treści wyrażonej przez czasownik.
nd|pt|3|Jutro [nie] mamy próby. Co wyraża wyróżniona partykuła?|przeczenie*;życzenie;pytanie|„Nie” zaprzecza treści wyrażonej przez czasownik.
nd|pt|3|Wcale [nie] pada. Co wyraża wyróżniona partykuła?|pytanie;życzenie;przeczenie*|„Nie” zaprzecza treści wyrażonej przez czasownik.
nd|pt|3|To [nie] był przypadek. Co wyraża wyróżniona partykuła?|życzenie;pytanie;przeczenie*|„Nie” zaprzecza treści wyrażonej przez czasownik.
nd|pt|3|Pies [nie] zjadł karmy. Co wyraża wyróżniona partykuła?|pytanie;przeczenie*;życzenie|„Nie” zaprzecza treści wyrażonej przez czasownik.
nd|wy|1|Hura! Wygraliśmy finał. Jaką częścią mowy jest „Hura”?|liczebnikiem;wykrzyknikiem*;spójnikiem;przyimkiem|„Hura!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
nd|wy|1|Brr! Ale lodowata woda! Jaką częścią mowy jest „Brr”?|spójnikiem;liczebnikiem;wykrzyknikiem*;przyimkiem|„Brr!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
nd|wy|1|Halo! Słyszycie mnie? Jaką częścią mowy jest „Halo”?|spójnikiem;wykrzyknikiem*;liczebnikiem;przyimkiem|„Halo!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
nd|wy|1|Au! Ukłuła mnie róża. Jaką częścią mowy jest „Au”?|wykrzyknikiem*;spójnikiem;liczebnikiem;przyimkiem|„Au!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
nd|wy|1|Brawo! Świetny skok! Jaką częścią mowy jest „Brawo”?|wykrzyknikiem*;liczebnikiem;spójnikiem;przyimkiem|„Brawo!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
nd|wy|1|Pst! Dziecko śpi. Jaką częścią mowy jest „Pst”?|liczebnikiem;wykrzyknikiem*;przyimkiem;spójnikiem|„Pst!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
nd|wy|1|Ojej! Zapomniałem kluczy. Jaką częścią mowy jest „Ojej”?|spójnikiem;wykrzyknikiem*;liczebnikiem;przyimkiem|„Ojej!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
nd|wy|1|Ach! Jaki piękny widok! Jaką częścią mowy jest „Ach”?|liczebnikiem;przyimkiem;wykrzyknikiem*;spójnikiem|„Ach!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
nd|wy|1|Hej! Poczekaj na nas. Jaką częścią mowy jest „Hej”?|wykrzyknikiem*;liczebnikiem;przyimkiem;spójnikiem|„Hej!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
nd|wy|1|Bum! Pękł balon. Jaką częścią mowy jest „Bum”?|przyimkiem;wykrzyknikiem*;liczebnikiem;spójnikiem|„Bum!” działa samodzielnie. Może tworzyć całe wypowiedzenie.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „potrzebuje czasu”.|biernik;dopełniacz*;narzędnik;celownik|Zapytaj od czasownika „potrzebuje”. Pasują pytania „kogo? czego?”. Forma „czasu” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „szuka kluczyka”.|biernik;dopełniacz*;narzędnik;celownik|Zapytaj od czasownika „szuka”. Pasują pytania „kogo? czego?”. Forma „kluczyka” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „pilnuje ogniska”.|narzędnik;celownik;dopełniacz*;biernik|Zapytaj od czasownika „pilnuje”. Pasują pytania „kogo? czego?”. Forma „ogniska” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „unika hałasu”.|narzędnik;biernik;celownik;dopełniacz*|Zapytaj od czasownika „unika”. Pasują pytania „kogo? czego?”. Forma „hałasu” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „używa nożyczek”.|narzędnik;biernik;celownik;dopełniacz*|Zapytaj od czasownika „używa”. Pasują pytania „kogo? czego?”. Forma „nożyczek” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „dotyka szyby”.|celownik;dopełniacz*;biernik;narzędnik|Zapytaj od czasownika „dotyka”. Pasują pytania „kogo? czego?”. Forma „szyby” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „słucha wykładu”.|celownik;biernik;dopełniacz*;narzędnik|Zapytaj od czasownika „słucha”. Pasują pytania „kogo? czego?”. Forma „wykładu” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „przestrzega regulaminu”.|celownik;dopełniacz*;narzędnik;biernik|Zapytaj od czasownika „przestrzega”. Pasują pytania „kogo? czego?”. Forma „regulaminu” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „broni twierdzy”.|celownik;biernik;narzędnik;dopełniacz*|Zapytaj od czasownika „broni”. Pasują pytania „kogo? czego?”. Forma „twierdzy” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „oczekuje odpowiedzi”.|celownik;narzędnik;dopełniacz*;biernik|Zapytaj od czasownika „oczekuje”. Pasują pytania „kogo? czego?”. Forma „odpowiedzi” to dopełniacz.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „pomaga sąsiadce”.|dopełniacz;narzędnik;celownik*;biernik|Zapytaj od czasownika „pomaga”. Pasują pytania „komu? czemu?”. Forma „sąsiadce” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „dziękuje koledze”.|dopełniacz;celownik*;narzędnik;biernik|Zapytaj od czasownika „dziękuje”. Pasują pytania „komu? czemu?”. Forma „koledze” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „ufa przewodnikowi”.|narzędnik;celownik*;biernik;dopełniacz|Zapytaj od czasownika „ufa”. Pasują pytania „komu? czemu?”. Forma „przewodnikowi” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „kibicuje drużynie”.|celownik*;narzędnik;dopełniacz;biernik|Zapytaj od czasownika „kibicuje”. Pasują pytania „komu? czemu?”. Forma „drużynie” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „przygląda się obrazowi”.|biernik;narzędnik;dopełniacz;celownik*|Zapytaj od czasownika „przygląda się”. Pasują pytania „komu? czemu?”. Forma „obrazowi” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „gratuluję zwycięzcy”.|biernik;celownik*;dopełniacz;narzędnik|Zapytaj od czasownika „gratuluję”. Pasują pytania „komu? czemu?”. Forma „zwycięzcy” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „wierzę siostrze”.|celownik*;dopełniacz;narzędnik;biernik|Zapytaj od czasownika „wierzę”. Pasują pytania „komu? czemu?”. Forma „siostrze” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „przysłuchuję się rozmowie”.|celownik*;narzędnik;biernik;dopełniacz|Zapytaj od czasownika „przysłuchuję się”. Pasują pytania „komu? czemu?”. Forma „rozmowie” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „dokucza bratu”.|dopełniacz;celownik*;biernik;narzędnik|Zapytaj od czasownika „dokucza”. Pasują pytania „komu? czemu?”. Forma „bratu” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „sprzyja rolnikom”.|narzędnik;biernik;celownik*;dopełniacz|Zapytaj od czasownika „sprzyja”. Pasują pytania „komu? czemu?”. Forma „rolnikom” to celownik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „kieruje ruchem”.|narzędnik*;dopełniacz;biernik;celownik|Zapytaj od czasownika „kieruje”. Pasują pytania „z kim? z czym?”. Forma „ruchem” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „zarządza hotelem”.|narzędnik*;celownik;dopełniacz;biernik|Zapytaj od czasownika „zarządza”. Pasują pytania „z kim? z czym?”. Forma „hotelem” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „opiekuje się kotem”.|narzędnik*;celownik;dopełniacz;biernik|Zapytaj od czasownika „opiekuje się”. Pasują pytania „z kim? z czym?”. Forma „kotem” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „interesuje się historią”.|dopełniacz;narzędnik*;biernik;celownik|Zapytaj od czasownika „interesuje się”. Pasują pytania „z kim? z czym?”. Forma „historią” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „zajmuje się muzyką”.|dopełniacz;narzędnik*;celownik;biernik|Zapytaj od czasownika „zajmuje się”. Pasują pytania „z kim? z czym?”. Forma „muzyką” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „dowodzi załogą”.|biernik;narzędnik*;celownik;dopełniacz|Zapytaj od czasownika „dowodzi”. Pasują pytania „z kim? z czym?”. Forma „załogą” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „steruje statkiem”.|celownik;narzędnik*;biernik;dopełniacz|Zapytaj od czasownika „steruje”. Pasują pytania „z kim? z czym?”. Forma „statkiem” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „dyryguje orkiestrą”.|dopełniacz;biernik;celownik;narzędnik*|Zapytaj od czasownika „dyryguje”. Pasują pytania „z kim? z czym?”. Forma „orkiestrą” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „włada językiem”.|narzędnik*;biernik;celownik;dopełniacz|Zapytaj od czasownika „włada”. Pasują pytania „z kim? z czym?”. Forma „językiem” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „zachwyca się widokiem”.|biernik;dopełniacz;narzędnik*;celownik|Zapytaj od czasownika „zachwyca się”. Pasują pytania „z kim? z czym?”. Forma „widokiem” to narzędnik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „czyta legendę”.|celownik;dopełniacz;narzędnik;biernik*|Zapytaj od czasownika „czyta”. Pasują pytania „kogo? co?”. Forma „legendę” to biernik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „podnosi ciężar”.|narzędnik;biernik*;dopełniacz;celownik|Zapytaj od czasownika „podnosi”. Pasują pytania „kogo? co?”. Forma „ciężar” to biernik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „łapie piłkę”.|biernik*;dopełniacz;celownik;narzędnik|Zapytaj od czasownika „łapie”. Pasują pytania „kogo? co?”. Forma „piłkę” to biernik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „otwiera szafę”.|narzędnik;dopełniacz;biernik*;celownik|Zapytaj od czasownika „otwiera”. Pasują pytania „kogo? co?”. Forma „szafę” to biernik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „podaje herbatę”.|celownik;dopełniacz;narzędnik;biernik*|Zapytaj od czasownika „podaje”. Pasują pytania „kogo? co?”. Forma „herbatę” to biernik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „zdejmuje kurtkę”.|biernik*;dopełniacz;narzędnik;celownik|Zapytaj od czasownika „zdejmuje”. Pasują pytania „kogo? co?”. Forma „kurtkę” to biernik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „piecze ciasto”.|narzędnik;biernik*;celownik;dopełniacz|Zapytaj od czasownika „piecze”. Pasują pytania „kogo? co?”. Forma „ciasto” to biernik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „odwiedza babcię”.|biernik*;narzędnik;celownik;dopełniacz|Zapytaj od czasownika „odwiedza”. Pasują pytania „kogo? co?”. Forma „babcię” to biernik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „podlewa kwiaty”.|narzędnik;celownik;biernik*;dopełniacz|Zapytaj od czasownika „podlewa”. Pasują pytania „kogo? co?”. Forma „kwiaty” to biernik.
zw|typ@7-8|5|Jakiego przypadka wymaga tu czasownik? „naprawia latarkę”.|dopełniacz;narzędnik;celownik;biernik*|Zapytaj od czasownika „naprawia”. Pasują pytania „kogo? co?”. Forma „latarkę” to biernik.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „miasto, flet, matematyczny, bagno”.|matematyczny*;miasto;bagno;flet|„matematyczny” to przymiotnik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „zaparkować, sfotografować, ciepły, polubić”.|polubić;zaparkować;sfotografować;ciepły*|„ciepły” to przymiotnik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „futro, kamizelka, poniedziałek, wycinać”.|poniedziałek;wycinać*;futro;kamizelka|„wycinać” to czasownik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „niedziela, pomnożyć, okładka, dobro”.|dobro;okładka;niedziela;pomnożyć*|„pomnożyć” to czasownik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „powtarzać, pomocny, mokry, ceramiczny”.|ceramiczny;mokry;powtarzać*;pomocny|„powtarzać” to czasownik. Pozostałe wyrazy to przymiotniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „językowy, miarka, babcia, kołnierz”.|babcia;kołnierz;miarka;językowy*|„językowy” to przymiotnik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „wspaniały, ruszać, przywieźć, sprawdzić”.|wspaniały*;sprawdzić;przywieźć;ruszać|„wspaniały” to przymiotnik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „skrzydło, zwycięstwo, pusty, jagoda”.|zwycięstwo;pusty*;jagoda;skrzydło|„pusty” to przymiotnik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „szlak, dzienny, półka, marchewka”.|szlak;marchewka;dzienny*;półka|„dzienny” to przymiotnik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „podwórko, żeglować, zagwizdać, wygrać”.|wygrać;żeglować;zagwizdać;podwórko*|„podwórko” to rzeczownik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „wyprasować, morski, gratulować, usłyszeć”.|wyprasować;morski*;usłyszeć;gratulować|„morski” to przymiotnik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „dolecieć, wiklinowy, kroić, zapłacić”.|wiklinowy*;kroić;zapłacić;dolecieć|„wiklinowy” to przymiotnik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „błąd, dotykać, pokój, sekunda”.|sekunda;błąd;dotykać*;pokój|„dotykać” to czasownik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „srebrny, nauczyciel, mewa, obłok”.|obłok;nauczyciel;srebrny*;mewa|„srebrny” to przymiotnik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „oddychać, odwiedzać, rycerz, organizować”.|odwiedzać;organizować;rycerz*;oddychać|„rycerz” to rzeczownik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „krótki, twardy, niewielki, tunel”.|krótki;niewielki;twardy;tunel*|„tunel” to rzeczownik. Pozostałe wyrazy to przymiotniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „osa, spacerować, kochać, nosić”.|nosić;kochać;spacerować;osa*|„osa” to rzeczownik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „brudny, krzak, lniany, własny”.|lniany;krzak*;własny;brudny|„krzak” to rzeczownik. Pozostałe wyrazy to przymiotniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „ustawiać, zważyć, wełniany, pożyczyć”.|pożyczyć;ustawiać;zważyć;wełniany*|„wełniany” to przymiotnik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „odkręcać, cienki, podziękować, owijać”.|cienki*;owijać;odkręcać;podziękować|„cienki” to przymiotnik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „pogłaskać, stadion, sportowiec, radość”.|radość;stadion;pogłaskać*;sportowiec|„pogłaskać” to czasownik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „filiżanka, wyrecytować, uśmiech, hutnik”.|uśmiech;wyrecytować*;hutnik;filiżanka|„wyrecytować” to czasownik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „cichy, gazeta, brama, stacja”.|gazeta;brama;cichy*;stacja|„cichy” to przymiotnik. Pozostałe wyrazy to rzeczowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „plecak, zakwitnąć, uczesać, klęczeć”.|zakwitnąć;plecak*;uczesać;klęczeć|„plecak” to rzeczownik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „plac, rodzinny, różowy, pomarańczowy”.|rodzinny;pomarańczowy;plac*;różowy|„plac” to rzeczownik. Pozostałe wyrazy to przymiotniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „biegać, czyścić, próbować, litera”.|próbować;czyścić;litera*;biegać|„litera” to rzeczownik. Pozostałe wyrazy to czasowniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „ogromny, nierówny, filmowy, ustawić”.|filmowy;ustawić*;ogromny;nierówny|„ustawić” to czasownik. Pozostałe wyrazy to przymiotniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „niezwykły, skórzany, troskliwy, rozmawiać”.|skórzany;rozmawiać*;troskliwy;niezwykły|„rozmawiać” to czasownik. Pozostałe wyrazy to przymiotniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „obliczać, brzydki, radosny, jesienny”.|obliczać*;jesienny;brzydki;radosny|„obliczać” to czasownik. Pozostałe wyrazy to przymiotniki.
cm|rozp|3|Który wyraz należy do innej części mowy niż pozostałe? Porównaj zestaw „ostrożny, doskonały, kończyć, prostokątny”.|prostokątny;kończyć*;ostrożny;doskonały|„kończyć” to czasownik. Pozostałe wyrazy to przymiotniki.
`;

export const X12_MAP = `
5|Na_polanie:ok smukła:przyd sarna:pod skubie:orz trawę:dop
5|O_świcie:ok portowy:przyd dźwig:pod uniósł:orz ładunek:dop
5|Pod_wodą:ok zwinna:przyd wydra:pod ściga:orz rybę:dop
5|Zimą:ok leśny:przyd strażnik:pod dokarmia:orz sikorki:dop
5|Przed_startem:ok młody:przyd pilot:pod sprawdza:orz silnik:dop
5|Uważna:przyd korektorka:pod dostrzegła:orz natychmiast:ok literówkę:dop
5|Zmęczony:przyd wędrowiec:pod odłożył:orz ostrożnie:ok plecak:dop
5|Złota:przyd rybka:pod poruszała:orz szybko:ok płetwami:dop
5|Młoda:przyd ilustratorka:pod szkicowała:orz cierpliwie:ok portret:dop
5|Górski:przyd potok:pod przecinał:orz ukośnie:ok ścieżkę:dop
5|Ogrodniczka:pod rano:ok podlała:orz zwiędłe:przyd tulipany:dop
5|Kucharz:pod starannie:ok posiekał:orz świeżą:przyd pietruszkę:dop
5|Fotograf:pod wczoraj:ok uchwycił:orz rzadkie:przyd zjawisko:dop
5|Rzemieślnik:pod ręcznie:ok wyrabia:orz gliniane:przyd dzbanki:dop
5|Strażniczka:pod co_wieczór:ok zamyka:orz ciężką:przyd bramę:dop
5|Po_próbie:ok reżyser:pod wręczył:orz aktorom:dop scenariusze:dop
5|Jesienią:ok sadownicy:pod dostarczają:orz sklepom:dop jabłka:dop
5|W_poniedziałek:ok listonosz:pod przyniósł:orz sąsiadce:dop paczkę:dop
5|Podczas_wyprawy:ok przewodniczka:pod pokazała:orz turystom:dop jaskinię:dop
5|Na_mecie:ok sędzia:pod rozdał:orz uczestnikom:dop medale:dop
3|Nad_miastem:ok zawisła:orz burzowa:przyd chmura:pod
3|W_dolinie:ok zakwitły:orz dzikie:przyd krokusy:pod
3|Zza_rogu:ok wyjechał:orz czerwony:przyd tramwaj:pod
3|Z_komina:ok unosił_się:orz szary:przyd dym:pod
3|Na_strychu:ok skrzypiała:orz luźna:przyd deska:pod
3|Lodowy:przyd sopel:pod błyszczał:orz w_słońcu:ok
3|Stary:przyd budzik:pod zadzwonił:orz o_świcie:ok
3|Szeroka:przyd rzeka:pod płynie:orz przez_równinę:ok
3|Samotna:przyd mewa:pod kołowała:orz nad_przystanią:ok
3|Papierowy:przyd wiatrak:pod obracał_się:orz powoli:ok
5|Drużyna:pod gospodarzy:przyd wygrała:orz wczoraj:ok mecz:dop
5|O_świcie:ok załoga:pod statku:przyd podniosła:orz kotwicę:dop
5|Autor:pod komiksu:przyd samodzielnie:ok zaprojektował:orz okładkę:dop
5|Na_scenie:ok kapitan:pod zespołu:przyd odebrał:orz puchar:dop
5|Właściciel:pod warsztatu:przyd kupuje:orz narzędzia:dop hurtowo:ok
5|Kierowca:pod autobusu:przyd zauważył:orz przeszkodę:dop w_porę:ok
5|Dyrektor:pod muzeum:przyd otworzył:orz wystawę:dop w_sobotę:ok
5|Opiekun:pod schroniska:przyd karmił:orz zwierzęta:dop codziennie:ok
5|Redaktorka:pod gazety:przyd poprawiała:orz artykuł:dop nocą:ok
5|Twórca:pod gry:przyd zaprezentował:orz zwiastun:dop wczoraj:ok
5|Po_deszczu:ok ślimaki:pod zostawiły:orz srebrne:przyd ślady:dop
5|Na_biwaku:ok harcerze:pod rozpalili:orz małe:przyd ognisko:dop
5|Przed_występem:ok skrzypaczka:pod stroiła:orz zabytkowe:przyd skrzypce:dop
5|Na_plaży:ok ratownik:pod wywiesił:orz białą:przyd flagę:dop
5|O_zmierzchu:ok latarnik:pod zapalił:orz pierwszą:przyd lampę:dop
5|Rowerzystka:pod wczoraj:ok ostrożnie:ok ominęła:orz kałużę:dop
5|Górnicy:pod dziś:ok wcześnie:ok rozpoczęli:orz pracę:dop
5|Badacze:pod nocą:ok uważnie:ok obserwowali:orz gwiazdy:dop
5|Wolontariusze:pod dzisiaj:ok wspólnie:ok posprzątali:orz podwórko:dop
5|Zegarmistrz:pod rano:ok cierpliwie:ok naprawiał:orz wahadło:dop
3|Żółw:pod je:orz soczystą:przyd sałatę:dop
3|Śpiewaczka:pod wykonuje:orz trudną:przyd arię:dop
3|Zając:pod zgubił:orz zimową:przyd sierść:dop
3|Bramkarz:pod obronił:orz decydujący:przyd strzał:dop
3|Rzeźbiarka:pod wygładziła:orz drewnianą:przyd półkę:dop
4|Nurkowie:pod odpoczywali:orz na_pokładzie:ok po_obiedzie:ok
4|Konie:pod galopowały:orz szybko:ok przez_łąkę:ok
4|Tancerze:pod ćwiczyli:orz wytrwale:ok do_wieczora:ok
4|Zawodniczka:pod pobiegła:orz błyskawicznie:ok do_mety:ok
4|Muszle:pod leżały:orz wczoraj:ok na_piasku:ok
5|Po_burzy:ok ogromna:przyd gałąź:pod spadła:orz na_jezdnię:ok
5|Przed_świtem:ok daleki:przyd grzmot:pod rozległ_się:orz nad_doliną:ok
5|Jesienią:ok szare:przyd żurawie:pod odlatują:orz na_południe:ok
5|Wczoraj:ok nowy:przyd sklep:pod powstał:orz obok_parku:ok
5|Nocą:ok jasny:przyd księżyc:pod świecił:orz nad_wzgórzami:ok
5|Pasażer:pod otworzył:orz okno:dop przedziału:przyd
5|Mechanik:pod wymienił:orz koło:dop roweru:przyd
5|Artystka:pod namalowała:orz portret:dop babci:przyd
5|Bibliotekarz:pod sprawdził:orz tytuł:dop książki:przyd
5|Geograf:pod obliczył:orz długość:dop rzeki:przyd
5|Wczoraj:ok trener:pod ogłosił:orz drużynie:dop wyniki:dop
5|Dziś:ok krawcowa:pod pokazała:orz klientce:dop materiał:dop
5|Zimą:ok wnuk:pod czyta:orz dziadkowi:dop bajki:dop
5|W_szkole:ok pielęgniarka:pod przypomniała:orz uczniom:dop zasady:dop
5|Po_koncercie:ok publiczność:pod wręczyła:orz muzykom:dop kwiaty:dop
5|Młody:przyd astronom:pod opowiadał:orz dzieciom:dop o_planetach:dop
5|Doświadczona:przyd lekarka:pod zaleciła:orz pacjentowi:dop odpoczynek:dop
5|Słynny:przyd podróżnik:pod podarował:orz muzeum:dop kompas:dop
5|Starsza:przyd siostra:pod pożyczyła:orz bratu:dop rolki:dop
5|Cierpliwa:przyd instruktorka:pod wyjaśniła:orz grupie:dop ćwiczenie:dop
4|Sowa:pod bezszelestnie:ok chwyciła:orz mysz:dop
4|Kowal:pod mocno:ok ścisnął:orz szczypce:dop
4|Publiczność:pod głośno:ok oklaskiwała:orz solistkę:dop
4|Wiewiórka:pod szybko:ok schowała:orz orzech:dop
4|Borsuk:pod wieczorem:ok opuścił:orz norę:dop
5|Rozległy:przyd las:pod jest_domem:orz zwierząt:przyd
5|Wiszący:przyd most:pod jest_atrakcją:orz miasta:przyd
5|Kamienna:przyd wieża:pod była_częścią:orz zamku:przyd
5|Wielki:przyd ocean:pod jest_środowiskiem:orz wielorybów:przyd
5|Drewniany:przyd smok:pod został_symbolem:orz festiwalu:przyd
5|O_poranku:ok śpiew:pod skowronka:przyd rozbrzmiewał:orz nad_polem:ok
5|Po_południu:ok zapach:pod ciasta:przyd rozchodził_się:orz po_kuchni:ok
5|Wiosną:ok pąki:pod kasztanowca:przyd pękają:orz powoli:ok
5|Nocą:ok światła:pod portu:przyd migotały:orz w_oddali:ok
5|Na_wietrze:ok liście:pod topoli:przyd drżały:orz delikatnie:ok
5|Nowoczesny:przyd robot:pod precyzyjnie:ok wycina:orz metalowe:przyd części:dop
5|Mała:przyd pszczoła:pod pracowicie:ok zbiera:orz kwiatowy:przyd pyłek:dop
5|Szkolny:przyd chór:pod jutro:ok zaśpiewa:orz nową:przyd piosenkę:dop
5|Czarny:przyd kot:pod leniwie:ok rozprostował:orz przednie:przyd łapy:dop
5|Wesołe:przyd dzieci:pod samodzielnie:ok zbudowały:orz drewniany:przyd szałas:dop
`;

export const X12_PICK = `
4|rz|Zwinny/pm pstrąg/rz zniknął/cz pod/pi kamieniem/rz .
4|rz|Biały/pm prom/rz dopływa/cz do/pi wyspy/rz .
4|rz|Ciepły/pm obiad/rz czeka/cz na/pi stole/rz .
4|rz|Kolorowy/pm latawiec/rz utknął/cz na/pi drzewie/rz .
4|rz|Mały/pm pająk/rz spaceruje/cz po/pi suficie/rz .
4|pm|Zielony/pm chrząszcz/rz znalazł/cz suchy/pm listek/rz .
4|pm|Złoty/pm medal/rz zdobi/cz szkolną/pm gablotę/rz .
4|pm|Ciepły/pm deszcz/rz obmywa/cz suche/pm chodniki/rz .
4|pm|Gęsta/pm mgła/rz zasłoniła/cz wysokie/pm wzgórza/rz .
4|pm|Zimny/pm podmuch/rz porwał/cz wełnianą/pm czapkę/rz .
3|cz|Ogień/rz trzaska/cz i/sp syczy/cz .
3|cz|Delfiny/rz skaczą/cz i/sp nurkują/cz .
3|cz|Pociąg/rz zwalnia/cz i/sp hamuje/cz .
3|cz|Motyle/rz siadają/cz i/sp odlatują/cz .
3|cz|Świerszcze/rz grają/cz i/sp cykają/cz .
5|ps|Dzisiaj/ps wiatr/rz mocno/ps wieje/cz .
5|ps|Wczoraj/ps orkiestra/rz pięknie/ps zagrała/cz .
5|ps|Rano/ps kogut/rz donośnie/ps zapiał/cz .
5|ps|Jutro/ps klasa/rz wcześnie/ps wyjeżdża/cz .
5|ps|Niedawno/ps deszcz/rz nagle/ps ustał/cz .
4|pi|Z/pi szuflady/rz wypadł/cz guzik/rz na/pi podłogę/rz .
4|pi|Na/pi szybie/rz błyszczy/cz szron/rz od/pi rana/rz .
4|pi|Kot/rz przeskoczył/cz przez/pi płot/rz do/pi ogrodu/rz .
4|pi|Nad/pi lasem/rz przeleciał/cz balon/rz z/pi koszem/rz .
4|pi|W/pi pudełku/rz leży/cz list/rz od/pi przyjaciela/rz .
4|lb|Dwie/lb ekipy/rz zbudowały/cz trzy/lb tratwy/rz .
4|lb|Cztery/lb kury/rz zniosły/cz dwa/lb jajka/rz .
4|lb|Trzy/lb grupy/rz rozwiązały/cz pięć/lb zagadek/rz .
4|lb|Dwa/lb statki/rz przewiozły/cz osiem/lb kontenerów/rz .
4|lb|Trzy/lb wiewiórki/rz zebrały/cz dziesięć/lb orzechów/rz .
5|sp|Dzieci/rz i/sp dorośli/rz czytają/cz lub/sp słuchają/cz .
5|sp|Brat/rz i/sp siostra/rz tańczą/cz lub/sp śpiewają/cz .
5|sp|Psy/rz i/sp koty/rz biegają/cz albo/sp odpoczywają/cz .
5|sp|Uczniowie/rz i/sp uczennice/rz piszą/cz lub/sp rysują/cz .
5|sp|Wróble/rz i/sp mazurki/rz skaczą/cz albo/sp fruwają/cz .
4|pm|Daj/cz ciepły/pm i/sp miękki/pm szalik/rz .
4|pm|Wybieram/cz jasne/pm oraz/sp przestronne/pm mieszkanie/rz .
4|pm|Znajduję/cz mokry/pm i/sp brudny/pm ręcznik/rz .
4|pm|Upiecz/cz cienkie/pm i/sp chrupiące/pm ciasteczka/rz .
4|pm|Malujemy/cz stare/pm i/sp niebieskie/pm krzesła/rz .
5|rz|Na/pi brzegu/rz jeziora/rz siedzi/cz rybak/rz z/pi wędką/rz .
5|rz|Pod/pi dachem/rz domu/rz wisi/cz koszyk/rz z/pi wikliny/rz .
5|rz|W/pi rogu/rz pokoju/rz stoi/cz lampa/rz z/pi abażurem/rz .
5|rz|W/pi oknie/rz sklepu/rz leży/cz pudełko/rz z/pi klockami/rz .
5|rz|U/pi stóp/rz wzgórza/rz płynie/cz strumień/rz przez/pi łąkę/rz .
3|cz|Nurek/rz potrafi/cz wstrzymać/cz oddech/rz .
3|cz|Widzowie/rz zaczęli/cz opuszczać/cz salę/rz .
3|cz|Tata/rz zamierza/cz odnowić/cz fotel/rz .
3|cz|Drużyna/rz postanowiła/cz zmienić/cz taktykę/rz .
3|cz|Uczennica/rz próbuje/cz rozwiązać/cz łamigłówkę/rz .
5|ps|Pszczoły/rz pracują/cz długo/ps i/sp wytrwale/ps .
5|ps|Serce/rz bije/cz wolno/ps i/sp miarowo/ps .
5|ps|Zawodnicy/rz walczyli/cz uczciwie/ps i/sp odważnie/ps .
5|ps|Flet/rz brzmi/cz czysto/ps i/sp delikatnie/ps .
5|ps|Kolarze/rz jechali/cz szybko/ps i/sp ostrożnie/ps .
5|zm|Ja/zm wyślę/cz ci/zm pocztówkę/rz .
5|zm|Ty/zm podasz/cz mi/zm linijkę/rz .
5|zm|Ona/zm pokaże/cz nam/zm drogę/rz .
5|zm|My/zm przyniesiemy/cz wam/zm koce/rz .
5|zm|Oni/zm opowiedzą/cz jej/zm bajkę/rz .
4|pi|Kajak/rz płynie/cz od/pi mostu/rz do/pi tamy/rz .
4|pi|Turyści/rz idą/cz przez/pi las/rz do/pi wodospadu/rz .
4|pi|Piłka/rz wpadła/cz przez/pi okno/rz do/pi kuchni/rz .
4|pi|Wędrowcy/rz ruszyli/cz ze/pi schroniska/rz na/pi przełęcz/rz .
4|pi|Dym/rz przenika/cz przez/pi szczeliny/rz do/pi pokoju/rz .
4|pm|Dwie/lb sowy/rz obserwują/cz leśną/pm polanę/rz .
4|pm|Trzy/lb łodzie/rz ominęły/cz skalisty/pm brzeg/rz .
4|pm|Cztery/lb uczennice/rz założyły/cz przyrodnicze/pm koło/rz .
4|pm|Dwa/lb młyny/rz mielą/cz złote/pm ziarno/rz .
4|pm|Trzy/lb pociągi/rz minęły/cz małą/pm stację/rz .
4|rz|Rzeźbiarz/rz przyniósł/cz dłuto/rz i/sp młotek/rz .
4|rz|Wichura/rz połamała/cz drzewa/rz i/sp krzewy/rz .
4|rz|Cukiernik/rz odważył/cz mąkę/rz oraz/sp cukier/rz .
4|rz|Trener/rz zaprosił/cz zawodników/rz i/sp rodziców/rz .
4|rz|Pianistka/rz ćwiczy/cz gamy/rz oraz/sp akordy/rz .
4|cz|Lekarka/rz zbadała/cz pacjenta/rz i/sp wypisała/cz receptę/rz .
4|cz|Ogrodnik/rz przekopał/cz grządkę/rz i/sp posiał/cz rzodkiewkę/rz .
4|cz|Burza/rz zerwała/cz dachówki/rz i/sp uszkodziła/cz komin/rz .
4|cz|Wiolonczelistka/rz odłożyła/cz smyczek/rz i/sp zamknęła/cz futerał/rz .
4|cz|Leśniczy/rz zauważył/cz tropy/rz i/sp zrobił/cz zdjęcie/rz .
5|ps|Bardzo/ps ciężka/pm skrzynia/rz powoli/ps opadała/cz .
5|ps|Wyjątkowo/ps silny/pm wiatr/rz gwałtownie/ps przyspieszył/cz .
5|ps|Niezwykle/ps bystry/pm uczeń/rz szybko/ps odpowiedział/cz .
5|ps|Zaskakująco/ps mały/pm głośnik/rz głośno/ps grał/cz .
5|ps|Całkiem/ps nowy/pm komputer/rz sprawnie/ps działał/cz .
5|pm|Młody/pm człowiek/rz w/pi zielonej/pm kurtce/rz niesie/cz plecak/rz .
5|pm|Starszy/pm pan/rz w/pi czarnym/pm kapeluszu/rz czyta/cz gazetę/rz .
5|pm|Ciekawska/pm dziewczynka/rz z/pi niebieskim/pm notesem/rz obserwuje/cz ptaki/rz .
5|pm|Wysoki/pm zawodnik/rz w/pi żółtej/pm koszulce/rz trzyma/cz piłkę/rz .
5|pm|Wesoły/pm klaun/rz z/pi czerwonym/pm nosem/rz rozdaje/cz balony/rz .
5|pi|Na/pi ławce/rz pod/pi drzewem/rz chłopiec/rz czyta/cz książkę/rz .
5|pi|W/pi chacie/rz nad/pi rzeką/rz babcia/rz piecze/cz chleb/rz .
5|pi|Przy/pi ścieżce/rz za/pi szkołą/rz dzieci/rz sadzą/cz kwiaty/rz .
5|pi|Na/pi scenie/rz przed/pi kurtyną/rz skrzypek/rz gra/cz melodię/rz .
5|pi|W/pi sadzie/rz obok/pi domu/rz ogrodnik/rz zbiera/cz śliwki/rz .
4|rz|Woda/rz spływa/cz kroplami/rz po/pi liściach/rz .
4|rz|Dziewczynka/rz rysuje/cz kredą/rz na/pi chodniku/rz .
4|rz|Kucharz/rz miesza/cz łyżką/rz w/pi garnku/rz .
4|rz|Sportowiec/rz rzucił/cz piłką/rz do/pi kosza/rz .
4|rz|Robot/rz porusza/cz ramieniem/rz nad/pi taśmą/rz .
`;

export const X12_FIX = `
test|mix|3|Ja *rysujecie* plan osiedla na kartce.|rysuję;rysują;rysujemy|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja rysuję plan osiedla na kartce”.
test|mix|3|Ty *liczycie* krople na szybie.|liczysz;liczy;liczę|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty liczysz krople na szybie”.
test|mix|3|My *zbiera* znaczki z ptakami.|zbieramy;zbierają;zbieram|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My zbieramy znaczki z ptakami”.
test|mix|3|Wy *naprawiają* rower w garażu.|naprawiacie;naprawiamy;naprawiam|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy naprawiacie rower w garażu”.
test|mix|3|Oni *oglądam* mapę nieba.|oglądają;oglądasz;oglądacie|Zaimek „oni” wymaga formy 3. os. lm. Poprawnie piszemy „Oni oglądają mapę nieba”.
test|mix|3|My *sadzą* pomidory w szklarni.|sadzimy;sadzę;sadzicie|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My sadzimy pomidory w szklarni”.
test|mix|3|Ja *grasz* na flecie poprzecznym.|gram;gramy;gra|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja gram na flecie poprzecznym”.
test|mix|3|Ty *obserwujemy* owady przez lupę.|obserwujesz;obserwuję;obserwuje|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty obserwujesz owady przez lupę”.
test|mix|3|Wy *trenujesz* rzuty do kosza.|trenujecie;trenuję;trenują|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy trenujecie rzuty do kosza”.
test|mix|3|One *układasz* puzzle na dywanie.|układają;układacie;układa|Zaimek „one” wymaga formy 3. os. lm. Poprawnie piszemy „One układają puzzle na dywanie”.
test|mix|3|Wy *mierzą* długość boiska.|mierzycie;mierzę;mierzysz|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy mierzycie długość boiska”.
test|mix|3|Ty *trzymają* koniec liny.|trzymasz;trzymacie;trzymam|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty trzymasz koniec liny”.
test|mix|3|Ja *szukasz* brakującego klocka.|szukam;szukacie;szukają|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja szukam brakującego klocka”.
test|mix|3|One *prowadzicie* szkolną gazetkę.|prowadzą;prowadzi;prowadzimy|Zaimek „one” wymaga formy 3. os. lm. Poprawnie piszemy „One prowadzą szkolną gazetkę”.
test|mix|3|My *rozmawiasz* o dinozaurach.|rozmawiamy;rozmawiam;rozmawia|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My rozmawiamy o dinozaurach”.
test|mix|3|Oni *wycina* gwiazdki z papieru.|wycinają;wycinacie;wycinam|Zaimek „oni” wymaga formy 3. os. lm. Poprawnie piszemy „Oni wycinają gwiazdki z papieru”.
test|mix|3|My *buduję* most z patyków.|budujemy;budujesz;buduje|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My budujemy most z patyków”.
test|mix|3|Ty *pomagamy* w schronisku.|pomagasz;pomagam;pomaga|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty pomagasz w schronisku”.
test|mix|3|Ja *pieczemy* bułeczki z makiem.|piekę;pieczecie;pieczesz|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja piekę bułeczki z makiem”.
test|mix|3|Wy *rozwiązujemy* zagadki logiczne.|rozwiązujecie;rozwiązuje;rozwiązujesz|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy rozwiązujecie zagadki logiczne”.
test|mix|3|Ty *jadą* na obóz żeglarski.|jedziesz;jedzie;jedziecie|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty jedziesz na obóz żeglarski”.
test|mix|3|Oni *organizujesz* zbiórkę książek.|organizują;organizuje;organizujecie|Zaimek „oni” wymaga formy 3. os. lm. Poprawnie piszemy „Oni organizują zbiórkę książek”.
test|mix|3|My *gotujecie* zupę dyniową.|gotujemy;gotują;gotuje|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My gotujemy zupę dyniową”.
test|mix|3|Wy *karmię* kozy w zagrodzie.|karmicie;karmi;karmią|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy karmicie kozy w zagrodzie”.
test|mix|3|Ja *zamawiacie* bilety na wystawę.|zamawiam;zamawiamy;zamawiają|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja zamawiam bilety na wystawę”.
test|mix|4|My *wybierzecie* wygodną trasę.|wybierzemy;wybiorę;wybiorą|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My wybierzemy wygodną trasę”.
test|mix|4|Ja *przyniesie* jutro lornetkę.|przyniosę;przyniosą;przyniesiemy|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja przyniosę jutro lornetkę”.
test|mix|4|Ty *ustawimy* krzesła w kręgu.|ustawisz;ustawicie;ustawi|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty ustawisz krzesła w kręgu”.
test|mix|4|Wy *zaproszę* gości na pokaz.|zaprosicie;zaproszą;zaprosisz|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy zaprosicie gości na pokaz”.
test|mix|4|Oni *przygotuje* dekoracje do przedstawienia.|przygotują;przygotujemy;przygotuję|Zaimek „oni” wymaga formy 3. os. lm. Poprawnie piszemy „Oni przygotują dekoracje do przedstawienia”.
test|mix|4|One *upieczesz* ciasto z owocami.|upieką;upiekę;upieczemy|Zaimek „one” wymaga formy 3. os. lm. Poprawnie piszemy „One upieką ciasto z owocami”.
test|mix|4|Ty *otworzą* drzwi do sali.|otworzysz;otworzymy;otworzycie|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty otworzysz drzwi do sali”.
test|mix|4|Ja *napiszą* list do redakcji.|napiszę;napisze;napiszemy|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja napiszę list do redakcji”.
test|mix|4|My *sfotografujesz* stare wiatraki.|sfotografujemy;sfotografuje;sfotografują|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My sfotografujemy stare wiatraki”.
test|mix|4|Wy *odgadniemy* tytuł filmu.|odgadniecie;odgadnie;odgadnę|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy odgadniecie tytuł filmu”.
test|mix|4|Ty *sprawdzi* wynik dzielenia.|sprawdzisz;sprawdzicie;sprawdzę|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty sprawdzisz wynik dzielenia”.
test|mix|4|Wy *zabiorą* prowiant na drogę.|zabierzecie;zabiorę;zabierzemy|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy zabierzecie prowiant na drogę”.
test|mix|4|Oni *posprzątamy* salę po zajęciach.|posprzątają;posprzątasz;posprzątam|Zaimek „oni” wymaga formy 3. os. lm. Poprawnie piszemy „Oni posprzątają salę po zajęciach”.
test|mix|4|My *wyjaśnią* reguły gry.|wyjaśnimy;wyjaśnicie;wyjaśni|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My wyjaśnimy reguły gry”.
test|mix|4|Ja *poda* piłkę do skrzydłowego.|podam;podacie;podasz|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja podam piłkę do skrzydłowego”.
test|mix|4|My *pojedzie* nad morze w lipcu.|pojedziemy;pojedziecie;pojadę|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My pojedziemy nad morze w lipcu”.
test|mix|4|One *opowiemy* o pracy w radiu.|opowiedzą;opowiem;opowiesz|Zaimek „one” wymaga formy 3. os. lm. Poprawnie piszemy „One opowiedzą o pracy w radiu”.
test|mix|4|Ty *wydrukujecie* kolorowy plakat.|wydrukujesz;wydrukuje;wydrukuję|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty wydrukujesz kolorowy plakat”.
test|mix|4|Ja *narysujecie* smoka na koszulce.|narysuję;narysujesz;narysują|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja narysuję smoka na koszulce”.
test|mix|4|Wy *zanurkujemy* przy rafie.|zanurkujecie;zanurkuję;zanurkują|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy zanurkujecie przy rafie”.
test|mix|4|Wy *zbuduje* karmnik dla sikorek.|zbudujecie;zbudują;zbudujemy|Zaimek „wy” wymaga formy 2. os. lm. Poprawnie piszemy „Wy zbudujecie karmnik dla sikorek”.
test|mix|4|Ja *obliczy* koszt wycieczki.|obliczę;obliczycie;obliczysz|Zaimek „ja” wymaga formy 1. os. lp. Poprawnie piszemy „Ja obliczę koszt wycieczki”.
test|mix|4|My *zobaczycie* wodospad z bliska.|zobaczymy;zobaczą;zobaczysz|Zaimek „my” wymaga formy 1. os. lm. Poprawnie piszemy „My zobaczymy wodospad z bliska”.
test|mix|4|Ty *przeczytacie* ostatni akapit.|przeczytasz;przeczytają;przeczytamy|Zaimek „ty” wymaga formy 2. os. lp. Poprawnie piszemy „Ty przeczytasz ostatni akapit”.
test|mix|4|Oni *zamknę* okna przed burzą.|zamkną;zamkniemy;zamkniesz|Zaimek „oni” wymaga formy 3. os. lm. Poprawnie piszemy „Oni zamkną okna przed burzą”.
`;

export const X12_BUILD = `
test|mix|4|zdolna;uczennica;rozwiązała;łamigłówkę|zdolnej;rozwiązali|.
test|mix|4|mała;żaba;przeskoczyła;kałużę|małej;przeskoczyli|.
test|mix|4|młoda;aktorka;zagrała;główną rolę|młodej;zagrali|.
test|mix|4|uważna;lekarka;zbadała;dziecko|uważnej;zbadali|.
test|mix|4|wesoła;dziewczynka;znalazła;muszelkę|wesołej;znaleźli|.
test|mix|4|szybka;zawodniczka;wygrała;wyścig|szybkiej;wygrali|.
test|mix|4|pomysłowa;siostra;uszyła;kostium|pomysłowej;uszyli|.
test|mix|4|nowa;sąsiadka;przyniosła;jabłka|nowej;przynieśli|.
test|mix|4|szkolna;drużyna;zdobyła;puchar|szkolnej;zdobyli|.
test|mix|4|odważna;podróżniczka;odkryła;jaskinię|odważnej;odkryli|.
test|mix|4|cierpliwa;nauczycielka;wyjaśniła;zadanie|cierpliwej;wyjaśnili|.
test|mix|4|mała;kaczka;przepłynęła;staw|małej;przepłynęli|.
test|mix|4|letnia;burza;złamała;drzewo|letniej;złamali|.
test|mix|4|głodna;koza;zjadła;marchewkę|głodnej;zjedli|.
test|mix|4|ciekawa;wiewiórka;zajrzała;do koszyka|ciekawej;zajrzeli|.
test|mix|4|znana;pisarka;podpisała;książkę|znanej;podpisali|.
test|mix|4|znakomita;pianistka;zakończyła;koncert|znakomitej;zakończyli|.
test|mix|4|czarna;chmura;zasłoniła;słońce|czarnej;zasłonili|.
test|mix|4|silna;fala;przewróciła;łódkę|silnej;przewrócili|.
test|mix|4|pracowita;mrówka;podniosła;okruszek|pracowitej;podnieśli|.
test|mix|5|młody;kucharz;przygotował;sałatkę|młodego;przygotowali|.
test|mix|5|doświadczony;kierowca;ominął;przeszkodę|doświadczonego;ominęli|.
test|mix|5|dzielny;strażak;uratował;kota|dzielnego;uratowali|.
test|mix|5|wesoły;listonosz;dostarczył;przesyłkę|wesołego;dostarczyli|.
test|mix|5|zdolny;uczeń;zaprojektował;robota|zdolnego;zaprojektowali|.
test|mix|5|stary;zegar;wybił;północ|starego;wybili|.
test|mix|5|silny;wiatr;porwał;gazetę|silnego;porwali|.
test|mix|5|mały;chłopiec;zbudował;wieżę|małego;zbudowali|.
test|mix|5|uważny;czytelnik;zauważył;pomyłkę|uważnego;zauważyli|.
test|mix|5|górski;potok;zalał;ścieżkę|górskiego;zalali|.
test|mix|5|znany;artysta;namalował;pejzaż|znanego;namalowali|.
test|mix|5|dobry;trener;pochwalił;zespół|dobrego;pochwalili|.
test|mix|5|zmęczony;turysta;odłożył;plecak|zmęczonego;odłożyli|.
test|mix|5|wysoki;mur;otoczył;ogród|wysokiego;otoczyli|.
test|mix|5|szkolny;autobus;przywiózł;uczniów|szkolnego;przywieźli|.
test|mix|5|nowy;komputer;zapisał;plik|nowego;zapisali|.
test|mix|5|sprawny;mechanik;wymienił;oponę|sprawnego;wymienili|.
test|mix|5|ostrożny;rowerzysta;zatrzymał;pojazd|ostrożnego;zatrzymali|.
test|mix|5|stary;rybak;złowił;szczupaka|starego;złowili|.
test|mix|5|złoty;liść;przykrył;kamyk|złotego;przykryli|.
test|mix|5|małe;dziecko;chwyciło;grzechotkę|małego;chwycili|.
test|mix|5|wysokie;drzewo;zasłoniło;okno|wysokiego;zasłonili|.
test|mix|5|ciepłe;słońce;ogrzało;piasek|ciepłego;ogrzali|.
test|mix|5|czerwone;jabłko;ozdobiło;koszyk|czerwonego;ozdobili|.
test|mix|5|jasne;światło;wypełniło;salę|jasnego;wypełnili|.
test|mix|5|nowe;kino;zaprosiło;widzów|nowego;zaprosili|.
test|mix|5|dzikie;zwierzę;przekroczyło;drogę|dzikiego;przekroczyli|.
test|mix|5|letnie;słońce;wysuszyło;pranie|letniego;wysuszyli|.
test|mix|5|małe;szczenię;przyniosło;pantofel|małego;przynieśli|.
test|mix|5|ogromne;koło;zablokowało;przejazd|ogromnego;zablokowali|.
`;
