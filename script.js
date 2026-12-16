const places = [
  { name: "Przyjemność", category: "pizza", cuisine: "Pizza neapolitańska", address: "Górna Wilda 82/84, Poznań", district: "Wilda", price: "środek", description: "Kolorowy, trochę szalony lokal na Wildzie. Dobry wybór, gdy pizza ma być wydarzeniem, a nie tylko obiadem." },
  { name: "Forni Rossi", category: "pizza", cuisine: "Pizza neapolitańska i Detroit style", address: "Niedziałkowskiego 28, Poznań", district: "Wilda", price: "środek", description: "Dwa style pizzy w jednym miejscu: klasyczna neapolitańska i grubsza, chrupiąca Detroit style." },
  { name: "Olio Pizza Napoletana", category: "pizza", cuisine: "Pizza neapolitańska", address: "Masztalarska 8A, Poznań", district: "Stare Miasto", price: "środek", description: "Klasyczna pizza neapolitańska w centrum, niedaleko Starego Rynku." },
  { name: "Konkret", category: "pizza", cuisine: "Pizza", address: "Szamarzewskiego 37, Poznań", district: "Jeżyce", price: "środek", description: "Jeżycka pizzeria na spokojny wieczór i pizzę bez wielkiej ceremonii." },
  { name: "LÊ LA VIETNAM", category: "azjatycka", cuisine: "Kuchnia wietnamska", address: "Jana Henryka Dąbrowskiego 39, Poznań", district: "Jeżyce", price: "środek", description: "Wietnamskie smaki na Jeżycach, gdy masz ochotę na coś aromatycznego i rozgrzewającego." },
  { name: "Việt Nam Quán", category: "azjatycka", cuisine: "Kuchnia wietnamska", address: "Rynek Jeżycki 3, Poznań", district: "Jeżyce", price: "tanio / środek", description: "Bardzo wysoko oceniany lokal przy Rynku Jeżyckim. Dobry kandydat na szybki, konkretny obiad." },
  { name: "BankCook Jeżyce", category: "azjatycka", cuisine: "Kuchnia tajska", address: "Szamarzewskiego 17, Poznań", district: "Jeżyce", price: "środek", description: "Pad thai, curry i Tom Yum w gastronomicznym sercu Jeżyc." },
  { name: "Tygryz", category: "azjatycka", cuisine: "Kuchnia azjatycka", address: "Ratajczaka 36, Poznań", district: "Centrum", price: "środek", description: "Azjatyckie dania w samym centrum, dobre na spontaniczną kolację po spacerze." },
  { name: "Owca Cała", category: "wege", cuisine: "Kuchnia wegańska i wegetariańska", address: "Szamarzewskiego 1, Poznań", district: "Jeżyce", price: "środek", description: "Jeden z najbardziej znanych roślinnych adresów w Poznaniu. Bez mięsa, ale zdecydowanie bez nudy." },
  { name: "Szczaw i Mirabelki", category: "wege", cuisine: "Kuchnia wegańska i wegetariańska", address: "Jaroczyńskiego 22a, Poznań", district: "Piątkowo", price: "środek", description: "Roślinna kuchnia na Piątkowie, dobra opcja poza ścisłym centrum." },
  { name: "Pyra Bar", category: "polska", cuisine: "Kuchnia wielkopolska", address: "Strzelecka 13, Poznań", district: "Stare Miasto", price: "środek", description: "Poznańska klasyka: pyry z gzikiem, szare kluchy i ziemniaki w niemal każdej możliwej formie." },
  { name: "Bar Tylko u Nas", category: "polska", cuisine: "Kuchnia polska", address: "Kościelna 17, Poznań", district: "Jeżyce", price: "tanio / środek", description: "Domowe jedzenie na Jeżycach, gdy wygrywa potrzeba normalnego obiadu." },
  { name: "Niezły Meksyk", category: "meksykanska", cuisine: "Kuchnia meksykańska", address: "Różana 15/2, Poznań", district: "Wilda", price: "środek", description: "Proste, wyraziste meksykańskie jedzenie na Wildzie. Dobry wybór na burrito i tacos." },
  { name: "Amigos Mexican Restaurant", category: "meksykanska", cuisine: "Kuchnia meksykańska", address: "Wielka 27/29, Poznań", district: "Stare Miasto", price: "środek", description: "Meksykańskie klasyki przy Starym Mieście, gdy decyzja ma zapaść szybko." },
  { name: "Bang Burrito", category: "meksykanska", cuisine: "Burrito", address: "Skotarska 5, Poznań", district: "Stare Miasto", price: "środek", description: "Konkretne burrito w centrum. Los mówi: nie kombinuj, jedz." },
  { name: "Fat Bob Burger", category: "burgery", cuisine: "Burgery", address: "Kramarska 21, Poznań", district: "Stare Miasto", price: "środek", description: "Burgery przy Starym Rynku, gdy dzisiejsza decyzja ma być prosta i sycąca." },
  { name: "Burger Lokalnie", category: "burgery", cuisine: "Burgery", address: "Głogowska 162, Poznań", district: "Łazarz", price: "środek", description: "Łazarski adres na burgera poza najbardziej oczywistymi szlakami centrum." }
  ,
  { name: "Zen On Ramen", category: "azjatycka", cuisine: "Ramen", address: "Święty Marcin 21, Poznań", district: "Centrum", price: "środek", description: "Jeden z najbardziej znanych ramenów w Poznaniu. Los każe wziąć dużą miskę i nie żałować." },
  { name: "Ichiban Ramen Shop", category: "azjatycka", cuisine: "Ramen", address: "Wroniecka 5, Poznań", district: "Stare Miasto", price: "środek", description: "Ramen przy Starym Mieście, dobry na chłodny dzień i konkretny głód." },
  { name: "Haru Sushi", category: "azjatycka", cuisine: "Sushi", address: "Katowicka 67B, Poznań", district: "Rataje", price: "środek / wyżej", description: "Bardzo wysoko oceniane sushi na Ratajach. Warto rozważyć rezerwację." },
  { name: "Drzewo Wiśni", category: "azjatycka", cuisine: "Sushi i kuchnia azjatycka", address: "Stary Rynek 93, Poznań", district: "Stary Rynek", price: "wyżej", description: "Sushi i azjatyckie dania przy Starym Rynku, bardziej na kolację niż szybki lunch." },
  { name: "Mozaika", category: "azjatycka", cuisine: "Kuchnia azjatycka", address: "Wrocławska 14, Poznań", district: "Stare Miasto", price: "środek", description: "Popularny azjatycki adres w centrum, dobry gdy nie możesz wybrać jednego kraju." },
  { name: "Orzo Olive", category: "pizza", cuisine: "Kuchnia włoska", address: "Garbary 67a, Poznań", district: "Stare Miasto", price: "środek", description: "Włoskie klasyki, pizza i makarony w dużym lokalu przy Garbarach." },
  { name: "Pansa Piena", category: "pizza", cuisine: "Kuchnia włoska", address: "Plac Wielkopolski, pawilon 8, Poznań", district: "Stare Miasto", price: "tanio / środek", description: "Mały włoski adres przy placu Wielkopolskim, dobry na szybki makaron lub pizzę." },
  { name: "A nóż widelec", category: "polska", cuisine: "Współczesna kuchnia polska", address: "Czechosłowacka 133, Poznań", district: "Dębiec", price: "wyżej", description: "Sezonowa, współczesna kuchnia polska z rekomendacją Michelin. To los na specjalną okazję." },
  { name: "Pierogi Jeżyckie", category: "polska", cuisine: "Pierogi", address: "Jana Henryka Dąbrowskiego 45, Poznań", district: "Jeżyce", price: "tanio", description: "Dużo smaków pierogów, także wege. Prosty i bardzo poznański wybór na obiad." },
  { name: "Bar Mleczny Pod Arkadami", category: "polska", cuisine: "Bar mleczny", address: "Plac Ratajskiego 10, Poznań", district: "Centrum", price: "tanio", description: "Klasyczny bar mleczny i domowe obiady bez zadęcia. Nostalgia w cenie." },
  { name: "Towarowa na Wodnej", category: "sniadania", cuisine: "Śniadania i kolacje", address: "Wodna 12, Poznań", district: "Stare Miasto", price: "środek", description: "Śniadania i kolacje przy Starym Rynku, gdy dzień ma zacząć się spokojnie." },
  { name: "ALEkosmos", category: "sniadania", cuisine: "Śniadania i kawiarnia", address: "Jackowskiego 43, Poznań", district: "Jeżyce", price: "środek", description: "Jeżycka śniadaniówka z kawą i słodkościami, także w wersjach roślinnych." },
  { name: "Trzecia Kawa", category: "sniadania", cuisine: "Kawiarnia i śniadania", address: "Polna 1, Poznań", district: "Jeżyce", price: "środek", description: "Kawa i śniadanie na Jeżycach. Dobry los na leniwy poranek." },
  { name: "Jaglana", category: "sniadania", cuisine: "Kawiarnia i śniadania", address: "Kramarska 1/5, Poznań", district: "Stare Miasto", price: "środek", description: "Śniadaniowy adres przy Starym Rynku, gdy kawa ma być równie ważna jak jedzenie." },
  { name: "Coś Breakfast & Prosecco", category: "sniadania", cuisine: "Śniadania", address: "Żydowska 33, Poznań", district: "Stare Miasto", price: "środek", description: "Popularne śniadania kilka kroków od Starego Rynku, z opcją prosecco dla chętnych." },
  { name: "Taj-India", category: "swiat", cuisine: "Kuchnia indyjska", address: "Wiankowa 3, Poznań", district: "Rataje", price: "środek", description: "Indyjskie curry i klasyki nad Wartą, po ratajskiej stronie miasta." },
  { name: "Thali Poznań", category: "swiat", cuisine: "Kuchnia indyjska i tajska", address: "Ratajczaka 30, Poznań", district: "Centrum", price: "środek", description: "Indyjskie i tajskie smaki w centrum, gdy los ma być aromatyczny." },
  { name: "Yummy Punjaby", category: "swiat", cuisine: "Kuchnia indyjska", address: "Kantaka 8/9, Poznań", district: "Centrum", price: "środek", description: "Curry, naan i zestawy lunchowe w centrum Poznania." },
  { name: "Chinkalnia", category: "swiat", cuisine: "Kuchnia gruzińska", address: "Klasztorna 26, Poznań", district: "Stare Miasto", price: "środek", description: "Chinkali i gruzińskie klasyki przy Starym Mieście." },
  { name: "Gruzińska Knajpka", category: "swiat", cuisine: "Kuchnia gruzińska", address: "Kwiatowa 6/2, Poznań", district: "Centrum", price: "środek", description: "Kameralny gruziński adres w centrum, dobry na chaczapuri." },
  { name: "Chmeli Suneli", category: "swiat", cuisine: "Kuchnia gruzińska", address: "Masztalarska 8, Poznań", district: "Stare Miasto", price: "środek / wyżej", description: "Gruzińska uczta i wino w bramie przy Masztalarskiej." },
  { name: "Turecka-Szama", category: "swiat", cuisine: "Kuchnia turecka i bliskowschodnia", address: "Głogowska 99A, Poznań", district: "Łazarz", price: "tanio / środek", description: "Tureckie i bliskowschodnie dania na Łazarzu, znane między innymi z kebabów." },
  { name: "Kuchnia PoWolność", category: "wege", cuisine: "Kuchnia roślinna", address: "Kanałowa 15, Poznań", district: "Łazarz", price: "środek", description: "Sezonowe roślinne obiady i comfort food niedaleko dworca." }
,
  { name: "Festa Napoli", category: "pizza", cuisine: "Pizza neapolitańska", address: "Murna 3A, Poznań", district: "Stare Miasto", price: "środek", description: "Neapolitańska pizza kilka kroków od Starego Rynku, gdy los ma smakować jak krótki wypad do Włoch." },
  { name: "Pizzeria Sicilia", category: "pizza", cuisine: "Pizza sycylijska", address: "Kościelna 56, Poznań", district: "Jeżyce", price: "środek", description: "Jeżycka pizzeria z sycylijskim charakterem i wierną ekipą stałych gości." },
  { name: "Bar a Boo", category: "pizza", cuisine: "Kuchnia włoska", address: "Taczaka 11/2, Poznań", district: "Centrum", price: "środek / wyżej", description: "Włoskie klasyki, pizza i makarony przy Taczaka. Dobry adres na kolację w centrum." },
  { name: "Yetztu", category: "azjatycka", cuisine: "Ramen", address: "Krysiewicza 6, Poznań", district: "Centrum", price: "środek", description: "Popularny ramen w centrum. Przyjdź głodny, wyjdź szczęśliwy." },
  { name: "Tonari", category: "azjatycka", cuisine: "Kuchnia japońska", address: "Jackowskiego 37, Poznań", district: "Jeżyce", price: "środek / wyżej", description: "Tradycyjna kuchnia japońska na Jeżycach, spokojniejsza alternatywa dla ramenowych kolejek." },
  { name: "Kyokai Sushi Bar", category: "azjatycka", cuisine: "Sushi", address: "Wojskowa 4, Poznań", district: "Grunwald", price: "środek / wyżej", description: "Wysoko oceniane sushi na Grunwaldzie, poza utartym szlakiem centrum." },
  { name: "Nadzieja", category: "wege", cuisine: "Kuchnia roślinna", address: "Zwierzyniecka 3/1, Poznań", district: "Jeżyce", price: "środek / wyżej", description: "Sezonowa kuchnia roślinna w podwórku Bałtyku. Pierogi, falafel i piękne wnętrze." },
  { name: "Co jak co", category: "wege", cuisine: "Śniadania wegetariańskie i wegańskie", address: "Taczaka 2, Poznań", district: "Centrum", price: "środek", description: "Roślinne śniadania przez cały dzień: szakszuka, tofucznica, bajgle i domowe ciasta." },
  { name: "Hyćka", category: "polska", cuisine: "Kuchnia wielkopolska", address: "Rynek Śródecki 17, Poznań", district: "Śródka", price: "środek", description: "Pyry z gzikiem, czernina, szagówki i kaczka z pyzami w sercu Śródki." },
  { name: "Bamberka", category: "polska", cuisine: "Kuchnia wielkopolska", address: "Stary Rynek 2, Poznań", district: "Stary Rynek", price: "środek / wyżej", description: "Wielkopolska klasyka przy Studzience Bamberki, w samym środku Starego Rynku." },
  { name: "The Mexican", category: "meksykanska", cuisine: "Kuchnia meksykańska", address: "Kramarska 19, Poznań", district: "Stare Miasto", price: "środek", description: "Duży, kolorowy Meksyk przy Starym Rynku: tacos, nachosy i klimat pueblo." },
  { name: "El Patio Tacos & Amigos", category: "meksykanska", cuisine: "Tacos", address: "Święty Marcin 28, Poznań", district: "Centrum", price: "środek", description: "Tacos w centrum, gdy decyzja ma być szybka, a smaki konkretne." },
  { name: "La Papaya", category: "meksykanska", cuisine: "Wegańska kuchnia meksykańska", address: "Szamarzewskiego 8, Poznań", district: "Jeżyce", price: "środek", description: "Wegański Meksyk na Jeżycach: burrito i tacos z roślinnym chorizo." },
  { name: "Smolny Burger", category: "burgery", cuisine: "Burgery", address: "Gwarna 10, Poznań", district: "Centrum", price: "środek", description: "Burgery w centrum, wysoko oceniane i bez zbędnej ceremonii." },
  { name: "MyBurger", category: "burgery", cuisine: "Burgery", address: "Wrocławska 5, Poznań", district: "Stare Miasto", price: "środek", description: "Burger przy Wrocławskiej, dobry przystanek podczas spaceru po Starym Mieście." },
  { name: "Fabryka Burgerów", category: "burgery", cuisine: "Burgery", address: "Piątkowska 84E, Poznań", district: "Piątkowo", price: "środek", description: "Burgerowa opcja na północy miasta, gdy centrum jest za daleko." },
  { name: "Bo.", category: "sniadania", cuisine: "Śniadania", address: "Kościuszki 84, Poznań", district: "Centrum", price: "środek", description: "Kultowe poznańskie śniadania przy Zamku Cesarskim, z ogródkiem na ciepłe dni." },
  { name: "Bajzel", category: "sniadania", cuisine: "Śniadania i bajgle", address: "Taczaka 23, Poznań", district: "Centrum", price: "środek", description: "Bajgle i śniadania przy Taczaka. Los mówi: zacznij dzień porządnie." },
  { name: "Bajgle Króla Jana", category: "sniadania", cuisine: "Bajgle i śniadania", address: "Kraszewskiego 15, Poznań", district: "Jeżyce", price: "środek", description: "Jeżyckie bajgle z charakterem, dobre na śniadanie i lunch." },
  { name: "Pitagoras", category: "swiat", cuisine: "Kuchnia grecka", address: "Wawrzyniaka 19, Poznań", district: "Jeżyce", price: "środek", description: "Grecki street food na Jeżycach: pita, tzatziki i talerz Pitagorasa." },
  { name: "Pasodobre", category: "swiat", cuisine: "Kuchnia hiszpańska i tapas", address: "Śniadeckich 25, Poznań", district: "Łazarz", price: "środek / wyżej", description: "Hiszpańskie tapas przy targach. Najlepiej smakuje w większym gronie." },
  { name: "Santé!", category: "swiat", cuisine: "Kuchnia śródziemnomorska", address: "Żydowska 28, Poznań", district: "Stare Miasto", price: "wyżej", description: "Francja, Hiszpania i Włochy na jednym talerzu, z ogródkiem przy Żydowskiej." },
  { name: "Carla Trattoria Moderna", category: "pizza", cuisine: "Kuchnia włoska: pasta fresca i pizza", address: "Święty Marcin 34, Poznań", district: "Stare Miasto", price: "środek / wyżej", description: "Współczesna trattoria w centrum: ręcznie robiony makaron na oczach gości, pizza rzymska i lody z oliwą i solą." },
  { name: "Fantazja Noodle Bar", category: "azjatycka", cuisine: "Kuchnia chińska, noodle bar bezmięsny", address: "Kościelna 56, Poznań", district: "Jeżyce", price: "środek", description: "Ręcznie robione chińskie noodle w bezmięsnym wydaniu, z biang biang na czele. Dla odważnych: stuletnie jajo." },
  { name: "Czarnomorka", category: "swiat", cuisine: "Ryby i owoce morza", address: "Stary Rynek 62, Poznań", district: "Stare Miasto", price: "środek / wyżej", description: "Luźne bistro z rybami i owocami morza na Starym Rynku: smażone filety, mule, krewetki i ostrygi." },
  { name: "Romans", category: "sniadania", cuisine: "Śniadania polskie", address: "Jackowskiego 36/4, Poznań", district: "Jeżyce", price: "środek", description: "Kameralna śniadaniownia na piętrze jeżyckiej kamienicy: polskie śniadania do skomponowania i karpatka na deser." },
  { name: "Tłusta Kaczka", category: "polska", cuisine: "Kuchnia polska i wielkopolska", address: "Wojskowa 4, Poznań", district: "Grunwald", price: "środek / wyżej", description: "Nowość w Starych Koszarach: polska kuchnia Ernesta Jagodzińskiego, z pieczoną kaczką dla dwojga i pyrą z gzikiem." }
];

places.forEach((place) => { place.city = "poznan"; });

places.push(
  { name: "Oliwa i Ogień", city: "wroclaw", category: "pizza", cuisine: "Pizza neapolitańska", address: "Oławska 27-29, Wrocław", district: "Stare Miasto", price: "środek", description: "Neapolitańska pizza z nadętymi brzegami tuż przy Rynku. Kolejki do wejścia mówią same za siebie." },
  { name: "VaffaNapoli", city: "wroclaw", category: "pizza", cuisine: "Kuchnia neapolitańska i włoska", address: "Pawła Włodkowica 13, Wrocław", district: "Stare Miasto", price: "środek", description: "Włoski klasyk na Włodkowica: pizza neapolitańska, lunch i aperitivo." },
  { name: "Piec na Szewskiej", city: "wroclaw", category: "pizza", cuisine: "Pizza i kuchnia włoska", address: "Szewska 44, Wrocław", district: "Stare Miasto", price: "środek", description: "Mała, rodzinna restauracja niedaleko Rynku: pizza z pieca, makarony i desery." },
  { name: "ato ramen wro", city: "wroclaw", category: "azjatycka", cuisine: "Ramen", address: "Odrzańska 4/5, Wrocław", district: "Stare Miasto", price: "środek", description: "Ramen, po który ustawiają się kolejki na Odrzańskiej. Bulion robi robotę." },
  { name: "Panda Ramen", city: "wroclaw", category: "azjatycka", cuisine: "Ramen", address: "Białoskórnicza 17/18, Wrocław", district: "Stare Miasto", price: "środek", description: "Popularny ramen w centrum, dobry na konkretny głód i chłodny dzień." },
  { name: "Gulu Gulu", city: "wroclaw", category: "azjatycka", cuisine: "Kuchnia chińska", address: "Świętego Mikołaja 12, Wrocław", district: "Stare Miasto", price: "środek", description: "Autentyczna chińska kuchnia z makaronem robionym na miejscu. Nowość, o której mówi całe miasto." },
  { name: "Usta Usta", city: "wroclaw", category: "wege", cuisine: "Bistro wegańskie", address: "Bogusławskiego 67, Wrocław", district: "Przedmieście Świdnickie", price: "środek", description: "Ciekawe smaki w wegańskim wydaniu pod nasypem, do tego naturalne wino." },
  { name: "Woosabi", city: "wroclaw", category: "wege", cuisine: "Azjatycki fusion, dużo wege", address: "Pawła Włodkowica 21, Wrocław", district: "Stare Miasto", price: "środek", description: "Bao, bowle i śniadania w azjatyckim fusion, z mocną ofertą roślinną." },
  { name: "W kontakcie", city: "wroclaw", category: "wege", cuisine: "Kuchnia wegetariańska i śniadania", address: "Benedykta Polaka 12/1b, Wrocław", district: "Ołbin", price: "środek", description: "Legendarny hummus, pasty i śniadania do skomponowania na Ołbinie." },
  { name: "SETKA", city: "wroclaw", category: "polska", cuisine: "Kuchnia polska i bar", address: "Kazimierza Wielkiego 50, Wrocław", district: "Stare Miasto", price: "środek", description: "Tatar, schabowy i pierogi w klimacie dawnych polskich knajp, tuż przy Rynku." },
  { name: "Konspira", city: "wroclaw", category: "polska", cuisine: "Kuchnia polska", address: "Plac Solny 11, Wrocław", district: "Stare Miasto", price: "środek", description: "Polskie klasyki i pierogi przy placu Solnym, z historią w tle." },
  { name: "Kantyna", city: "wroclaw", category: "polska", cuisine: "Współczesna kuchnia polska", address: "Pawła Włodkowica 23, Wrocław", district: "Stare Miasto", price: "środek / wyżej", description: "Nowy projekt ekipy IDY: polskie smaki interpretowane po nowemu, w pięknym, przestronnym wnętrzu." },
  { name: "Vice Tacos", city: "wroclaw", category: "meksykanska", cuisine: "Tacos i burrito", address: "Jana Pawła II 20, Wrocław", district: "Stare Miasto", price: "środek", description: "Tex-mex z klimatem GTA: tacosy i burrito od ekipy, która zrobiła furorę na Gastro Mieście." },
  { name: "Panczo", city: "wroclaw", category: "meksykanska", cuisine: "Burrito i tacos", address: "Wita Stwosza 13, Wrocław", district: "Stare Miasto", price: "środek", description: "Burrito i tacos w sercu Wrocławia, do tego koktajle." },
  { name: "Mexico Bar", city: "wroclaw", category: "meksykanska", cuisine: "Kuchnia meksykańska", address: "Rzeźnicza 34, Wrocław", district: "Stare Miasto", price: "środek", description: "Klasyczne enchiladas, guacamole i margarita w latynoskim wnętrzu." },
  { name: "KRAST", city: "wroclaw", category: "burgery", cuisine: "Smash burgery", address: "Sołtysowicka 5, Wrocław", district: "Sołtysowice", price: "środek", description: "Smash burgery z najwyższej półki, teraz na Sołtysowicach." },
  { name: "CHAPS Gastropub", city: "wroclaw", category: "burgery", cuisine: "Burgery i gastropub", address: "Księcia Witolda 48e, Wrocław", district: "Kępa Mieszczańska", price: "środek", description: "Smashe i klasyki nad Odrą, do tego fryty z dodatkami." },
  { name: "Whiskey in the Jar", city: "wroclaw", category: "burgery", cuisine: "Steki i burgery", address: "Rynek 23-24, Wrocław", district: "Stare Miasto", price: "wyżej", description: "Mięsna uczta na Rynku: stek Viking, burger Blue Cheese i żeberka." },
  { name: "Folgujemy", city: "wroclaw", category: "sniadania", cuisine: "Śniadania i bistro", address: "Kniaziewicza 16, Wrocław", district: "Przedmieście Oławskie", price: "środek", description: "Instytucja wrocławskich śniadań, z sezonowym menu i opcjami wege oraz keto." },
  { name: "Charlotte", city: "wroclaw", category: "sniadania", cuisine: "Śniadania francuskie i piekarnia", address: "Świętego Antoniego 2/4, Wrocław", district: "Stare Miasto", price: "środek", description: "Francuskie śniadania, wypieki i kawa w Dzielnicy Czterech Wyznań." },
  { name: "Bułka z Masłem", city: "wroclaw", category: "sniadania", cuisine: "Śniadania i kuchnia międzynarodowa", address: "Pawła Włodkowica 8A, Wrocław", district: "Stare Miasto", price: "środek", description: "Luźny lokal z ogrodem: śniadania, burgery i domowe lemoniady." },
  { name: "Samarqand", city: "wroclaw", category: "swiat", cuisine: "Kuchnia uzbecka i gruzińska", address: "Stawowa 23, Wrocław", district: "Przedmieście Świdnickie", price: "środek / wyżej", description: "Chinkali, chaczapuri, plov i grill. Uczta dla większego grona." },
  { name: "Drevny Kocur OVO", city: "wroclaw", category: "swiat", cuisine: "Kuchnia czeska", address: "Podwale 83, Wrocław", district: "Przedmieście Oławskie", price: "środek", description: "Czeskie dania i tankowy Budweiser Budvar w OVO Wrocław." },
  { name: "BABA", city: "wroclaw", category: "swiat", cuisine: "Modern bistro, gwiazdka Michelin", address: "Nożownicza 1D, Wrocław", district: "Stare Miasto", price: "wyżej", description: "Kameralne bistro Beaty Śniechowskiej z gwiazdką Michelin 2026. Los na specjalną okazję." }
);

places.push(
  { name: "OSTRO", city: "gdansk", category: "pizza", cuisine: "Pizza neapolitańska", address: "Długie Pobrzeże 15, Gdańsk", district: "Śródmieście", price: "środek", description: "Neapolitańska pizza nad Motławą, dwukrotnie w rankingu 50 Top Pizza Europa; kolejki są normą." },
  { name: "Palec do Budki", city: "gdansk", category: "pizza", cuisine: "Pizza neapolitańska", address: "Śląska 17a, Gdańsk", district: "Przymorze Małe", price: "środek", description: "Kieszonkowy lokal na Przymorzu z pizzą neapolitańską pełną dodatków, ulubieniec gdańszczan." },
  { name: "Publiczna Pizza", city: "gdansk", category: "pizza", cuisine: "Pizza neapolitańska i wino naturalne", address: "Łąkowa 35/38, Gdańsk", district: "Dolne Miasto", price: "środek", description: "Neapolitańskie placki w dawnej Królewskiej Fabryce Karabinów, m.in. z masłem czosnkowym." },
  { name: "Gyozilla Ramen", city: "gdansk", category: "azjatycka", cuisine: "Ramen i kuchnia japońska", address: "Do Studzienki 23, Gdańsk", district: "Wrzeszcz Górny", price: "środek", description: "Na ramen w Trójmieście jeździ się do Wrzeszcza: buliony kotteri i assari ekipy Kohei Yagiego." },
  { name: "Akita Ramen", city: "gdansk", category: "azjatycka", cuisine: "Ramen", address: "Bernarda Chrzanowskiego 11, Gdańsk", district: "Wrzeszcz Górny", price: "środek", description: "Esencjonalne buliony i dopracowane dodatki, jedno z najlepszych ramen w Trójmieście." },
  { name: "AMITORAMEN", city: "gdansk", category: "azjatycka", cuisine: "Ramen", address: "Chmielna 72/lok. U3, Gdańsk", district: "Śródmieście", price: "środek / wyżej", description: "Autorskie rameny na Wyspie Spichrzów, m.in. tantanmen i orange shio z krewetkami." },
  { name: "Avocado Vegan Bistro", city: "gdansk", category: "wege", cuisine: "Kuchnia wegańska", address: "Wajdeloty 25/1, Gdańsk", district: "Wrzeszcz Dolny", price: "środek", description: "Wegańskie bistro we Wrzeszczu: szakszuka, tofucznica, bajgle i bowle." },
  { name: "Wavegan", city: "gdansk", category: "wege", cuisine: "Burgery i dania wegańskie", address: "aleja Grunwaldzka 209g, Gdańsk", district: "Wrzeszcz Górny", price: "tanio / środek", description: "Wegańskie burgery z autorskim kotletem, do tego zupy i smoothie." },
  { name: "Thali Gdańsk", city: "gdansk", category: "wege", cuisine: "Kuchnia indyjska, dużo wege", address: "aleja Grunwaldzka 22, Gdańsk", district: "Wrzeszcz", price: "środek", description: "Indyjskie curry i cała karta dań wegańskich, bardzo wysoko oceniane." },
  { name: "Pierogarnia Mandu", city: "gdansk", category: "polska", cuisine: "Pierogi i kuchnia polska", address: "Elżbietańska 4/8, Gdańsk", district: "Śródmieście", price: "środek", description: "Kultowe pierogi lepione ręcznie, m.in. z dziczyzną i sosem z leśnych grzybów." },
  { name: "Tygle Gdańskie", city: "gdansk", category: "polska", cuisine: "Współczesna kuchnia polska i pomorska", address: "Chmielna 10, Gdańsk", district: "Śródmieście", price: "środek / wyżej", description: "Rekomendacja Michelin na Wyspie Spichrzów: pierogi z rakami i dzik w bałtyckim porterze." },
  { name: "Gdański Bowke", city: "gdansk", category: "polska", cuisine: "Karczma, kuchnia polska i regionalna", address: "Długie Pobrzeże 11, Gdańsk", district: "Śródmieście", price: "środek", description: "Karczma nad Motławą z własnym chlebem, pierogami i piwem warzonym dla lokalu." },
  { name: "Pueblo", city: "gdansk", category: "meksykanska", cuisine: "Kuchnia teksańsko-meksykańska", address: "Kołodziejska 4, Gdańsk", district: "Śródmieście", price: "środek", description: "Działa od 1999 roku: tacos, burrito, fajitas i margarity w kolorowym wnętrzu." },
  { name: "La Catrina", city: "gdansk", category: "meksykanska", cuisine: "Nowoczesna kuchnia meksykańska i cocktail bar", address: "Piwna 61/63, Gdańsk", district: "Śródmieście", price: "środek", description: "Współczesny Meksyk na Piwnej: tacos de carnitas i autorskie koktajle." },
  { name: "MEXICAGA", city: "gdansk", category: "meksykanska", cuisine: "Kuchnia meksykańska", address: "Tartaczna 5, Gdańsk", district: "Śródmieście", price: "środek", description: "Przytulna restauracja meksykańska z tacos, quesadillami i domowymi salsami." },
  { name: "Billy's American Restaurants", city: "gdansk", category: "burgery", cuisine: "Steki i burgery amerykańskie", address: "Chmielna 3/8, Gdańsk", district: "Śródmieście", price: "środek / wyżej", description: "Amerykańskie steki i burgery na Wyspie Spichrzów, z transmisjami sportowymi." },
  { name: "POBITEGARY", city: "gdansk", category: "burgery", cuisine: "Burgery i kuchnia amerykańska", address: "Juliusza Słowackiego 21, Gdańsk", district: "Wrzeszcz Górny", price: "środek", description: "Popularna burgerownia we Wrzeszczu, konkretne porcje bez zadęcia." },
  { name: "Plaża Piekarza", city: "gdansk", category: "burgery", cuisine: "Burgery i bistro piekarni", address: "Orzechowa 1, Gdańsk", district: "Jasień", price: "środek", description: "Burgery w bułkach z własnego wypieku, wyrosłe z jasieńskiej piekarni Mój Piekarz." },
  { name: "Pomelo Bistro", city: "gdansk", category: "sniadania", cuisine: "Śniadania i bistro z lokalnych produktów", address: "Ogarna 121/122, Gdańsk", district: "Śródmieście", price: "środek", description: "Śniadania 9:00–13:00 i dania z lokalnych produktów, certyfikat Smaki Gdańska." },
  { name: "Pan Papuga", city: "gdansk", category: "sniadania", cuisine: "Śniadania i kuchnia międzynarodowa", address: "Długa 81/83, Gdańsk", district: "Śródmieście", price: "środek", description: "Śniadania do 13:00 przy Długiej: omlety, szakszuka i jajka w koszulce." },
  { name: "Geneza Jedzenia i Wina", city: "gdansk", category: "sniadania", cuisine: "Śniadania, pizza i wino", address: "Chmielna 10, Gdańsk", district: "Śródmieście", price: "środek / wyżej", description: "Weekendowe śniadania i dania inspirowane światem z widokiem na Motławę." },
  { name: "Fino", city: "gdansk", category: "swiat", cuisine: "Nowoczesna kuchnia europejska, Michelin", address: "Grząska 1, Gdańsk", district: "Śródmieście", price: "wyżej", description: "Wyrafinowana kuchnia europejska z lokalnymi akcentami, rekomendacja Michelin." },
  { name: "Eliksir", city: "gdansk", category: "swiat", cuisine: "Fine dining i foodpairing z koktajlami", address: "Mariana Hemara 1, Gdańsk", district: "Wrzeszcz Górny", price: "wyżej", description: "Zielona Gwiazdka Michelin: dania łączone w pary z koktajlami w Garnizonie." },
  { name: "Targ Rybny Fishmarkt", city: "gdansk", category: "swiat", cuisine: "Ryby i owoce morza", address: "Targ Rybny 6C, Gdańsk", district: "Śródmieście", price: "środek / wyżej", description: "Bałtyckie ryby i owoce morza nad Motławą, śledź na kilka sposobów to specjalność." }
);

places.push(
  { name: "Pizzaiolo", city: "warszawa", category: "pizza", cuisine: "Pizza neapolitańska", address: "Krucza 16/22, Warszawa", district: "Śródmieście", price: "środek", description: "Neapoletana z pieca i odważne smaki w ścisłym centrum, czynna do późna." },
  { name: "PEZZO", city: "warszawa", category: "pizza", cuisine: "Pizza neapolitańska", address: "Francuska 31, Warszawa", district: "Praga-Południe", price: "środek", description: "Wysoko oceniana pizza neapolitańska na Saskiej Kępie, krojona nożyczkami." },
  { name: "Ciao a Tutti", city: "warszawa", category: "pizza", cuisine: "Pizza neapolitańska", address: "al. Niepodległości 217, Warszawa", district: "Ochota", price: "środek", description: "Jedyna warszawska pizzeria w europejskiej pięćdziesiątce 50 Top Pizza 2026." },
  { name: "Uki Uki", city: "warszawa", category: "azjatycka", cuisine: "Kuchnia japońska: udon i ramen", address: "Krucza 23/31, Warszawa", district: "Śródmieście", price: "środek", description: "Kremowe tonkotsu i makaron robiony na miejscu; kolejka przed lokalem to norma." },
  { name: "Arigator Ramen Shop", city: "warszawa", category: "azjatycka", cuisine: "Ramen", address: "Piękna 56/2, Warszawa", district: "Śródmieście", price: "środek", description: "Mocne, treściwe buliony i sezonowe rameny w małym barze przy Pięknej." },
  { name: "MUGI izakaya", city: "warszawa", category: "azjatycka", cuisine: "Kuchnia japońska, izakaya", address: "Kolejowa 43/u5, Warszawa", district: "Wola", price: "środek / wyżej", description: "Japońska izakaya na Woli, dobra na wieczór ze znajomymi i dzielenie się daniami." },
  { name: "Vegan Ramen Shop", city: "warszawa", category: "wege", cuisine: "Ramen wegański", address: "Finlandzka 12a, Warszawa", district: "Praga-Południe", price: "środek", description: "Roślinne umami bez przeprosin na Saskiej Kępie, z kultowym Ram 'n' Cheese." },
  { name: "Lokal Vegan Bistro", city: "warszawa", category: "wege", cuisine: "Kuchnia wegańska", address: "Krucza 23/31, Warszawa", district: "Śródmieście", price: "środek", description: "Roślinne interpretacje klasyków, w tym słynny wegański schabowy; menu zmienia się co tydzień." },
  { name: "Vege Miasto", city: "warszawa", category: "wege", cuisine: "Kuchnia wegańska", address: "al. Solidarności 60A, Warszawa", district: "Śródmieście", price: "tanio / środek", description: "Domowa wegańska kuchnia z tysiącami opinii: pierogi z soczewicą i burger z buraka." },
  { name: "Rozbrat 20", city: "warszawa", category: "polska", cuisine: "Nowoczesna kuchnia polska, gwiazdka Michelin", address: "Rozbrat 20, Warszawa", district: "Śródmieście", price: "wyżej", description: "Sezonowa kuchnia na polskich produktach na Powiślu, z gwiazdką Michelin 2026." },
  { name: "Stary Dom", city: "warszawa", category: "polska", cuisine: "Klasyczna kuchnia polska", address: "Puławska 104/106, Warszawa", district: "Mokotów", price: "środek", description: "Solidne polskie klasyki i własne pieczywo, miejsce, do którego wraca się po swoje." },
  { name: "U Fukiera", city: "warszawa", category: "polska", cuisine: "Kuchnia polska", address: "Rynek Starego Miasta 27, Warszawa", district: "Śródmieście", price: "środek / wyżej", description: "Polskie dania w kamienicy na staromiejskim Rynku, klasyk warszawskiej gastronomii." },
  { name: "Santa Catrina", city: "warszawa", category: "meksykanska", cuisine: "Autentyczna kuchnia meksykańska", address: "Radna 14, Warszawa", district: "Śródmieście", price: "środek", description: "Rodzinna kuchnia polsko-meksykańska na Powiślu: guacamole przy stoliku i mole poblano." },
  { name: "Señor Lucas Taquería", city: "warszawa", category: "meksykanska", cuisine: "Tacos, burrito, quesadillas", address: "Poznańska 26, Warszawa", district: "Śródmieście", price: "środek", description: "Kameralna taquería z autentycznymi tacosami i ostrością do wyboru." },
  { name: "El Popo", city: "warszawa", category: "meksykanska", cuisine: "Kuchnia meksykańska", address: "Senatorska 27, Warszawa", district: "Śródmieście", price: "środek / wyżej", description: "Najstarsza meksykańska restauracja w Warszawie, z mariachi i fiestą przy Teatrze Wielkim." },
  { name: "Smashny Burger", city: "warszawa", category: "burgery", cuisine: "Smash burgery", address: "Wilcza 26, Warszawa", district: "Śródmieście", price: "środek", description: "Podwójny Black Angus dociskany na chrupiącą skórkę, w małym barze przy Wilczej." },
  { name: "Butter Burger", city: "warszawa", category: "burgery", cuisine: "Burgery premium", address: "Browarna 6, Warszawa", district: "Śródmieście", price: "środek / wyżej", description: "Maślane bułki i sezonowana wołowina od ekipy Crazy Butcher na Powiślu." },
  { name: "Barn Burger", city: "warszawa", category: "burgery", cuisine: "Burgery i steki", address: "Złota 9, Warszawa", district: "Śródmieście", price: "środek", description: "Najpopularniejsza burgerownia w centrum, ponad 12 tysięcy opinii w Google." },
  { name: "Charlotte", city: "warszawa", category: "sniadania", cuisine: "Śniadania francuskie i piekarnia", address: "al. Wyzwolenia 18, Warszawa", district: "Śródmieście", price: "środek", description: "Kultowe koszyki pieczywa z konfiturami i czekoladą przy placu Zbawiciela, cały dzień." },
  { name: "Bułkę przez Bibułkę", city: "warszawa", category: "sniadania", cuisine: "Śniadania przez cały dzień", address: "Zgoda 3, Warszawa", district: "Śródmieście", price: "środek", description: "Bajgle, kanapki z szarpanym mięsem i prosecco do śniadania w luźnym klimacie." },
  { name: "BAKEN", city: "warszawa", category: "sniadania", cuisine: "Piekarnia i śniadania na zakwasie", address: "Żurawia 6/12, Warszawa", district: "Śródmieście", price: "środek", description: "Chleb na zakwasie z czterech składników i talerzyk kopenhaski w duchu hygge." },
  { name: "Fado", city: "warszawa", category: "swiat", cuisine: "Kuchnia portugalska", address: "Próżna 12, Warszawa", district: "Śródmieście", price: "środek / wyżej", description: "Nowość z końca sierpnia 2026: francesinha, ośmiornica i pastel de nata." },
  { name: "Kalbas", city: "warszawa", category: "swiat", cuisine: "Kuchnia karaibska", address: "Hoża 62, Warszawa", district: "Śródmieście", price: "środek", description: "Karaibskie przyprawy w centrum, rzadkość na warszawskiej mapie; otwarte wiosną 2026." },
  { name: "Puerto Madero", city: "warszawa", category: "swiat", cuisine: "Kuchnia latynoska i argentyńska", address: "Duchnicka 3, Warszawa", district: "Żoliborz", price: "środek / wyżej", description: "Steki z ognia z chimichurri, empanady i ceviche, do tego tango i fortepian." }
);

places.push(
  { name: "NOLIO", city: "krakow", category: "pizza", cuisine: "Pizza neapolitańska (certyfikat AVPN)", address: "Krakowska 27, Kraków", district: "Kazimierz", price: "środek", description: "Kultowa pizzeria, która zapoczątkowała krakowską falę neapolitany — ciasto z pieca opalanego drewnem i kolejki w weekendy." },
  { name: "LOLA", city: "krakow", category: "pizza", cuisine: "Pizza neapolitańska i makarony", address: "Nadwiślańska 7, Kraków", district: "Podgórze", price: "środek", description: "Autorska włoska restauracja przy kładce Bernatka z certyfikowaną pizzą AVPN i ręcznie robionymi makaronami." },
  { name: "SZCZAPY pizza & wine", city: "krakow", category: "pizza", cuisine: "Pizza neapolitańska i wino", address: "Krupnicza 12, Kraków", district: "Stare Miasto", price: "środek", description: "Kameralny lokal z długo fermentowanym ciastem, warzywnymi dodatkami i winami naturalnymi — uwaga, czynny tylko czw.–niedz." },
  { name: "Akita Ramen", city: "krakow", category: "azjatycka", cuisine: "Ramen japoński", address: "Węgłowa 4, Kraków", district: "Kazimierz", price: "środek", description: "Według miejskiego przewodnika najlepszy ramen w Krakowie: gęste, kolagenowe tonkotsu i ostry Red Alert tantan." },
  { name: "KINKI Ramen", city: "krakow", category: "azjatycka", cuisine: "Ramen japoński", address: "Marszałka Józefa Piłsudskiego 1, Kraków", district: "Stare Miasto", price: "środek", description: "Bardzo japoński ramen z makaronem własnej produkcji, gyozą i kakigōri na deser." },
  { name: "MOLÁM", city: "krakow", category: "azjatycka", cuisine: "Kuchnia tajska", address: "Rajska 3/4, Kraków", district: "Stare Miasto", price: "tanio / środek", description: "Tajska kuchnia jak z nocnych jadłodajni Bangkoku, wyróżniona Bib Gourmand Michelin 2026." },
  { name: "Veganic", city: "krakow", category: "wege", cuisine: "Kuchnia wegańska", address: "Karmelicka 34, Kraków", district: "Stare Miasto", price: "środek", description: "Nowoczesne wegańskie bistro w willi w centrum: roślinne wersje polskich klasyków i dania kuchni świata." },
  { name: "Vegab", city: "krakow", category: "wege", cuisine: "Wegański kebab i street food", address: "Starowiślna 8, Kraków", district: "Stare Miasto", price: "tanio / środek", description: "Pierwszy w Polsce w pełni roślinny kebab z autorskim wegańskim „mięsem” — szybki lunch w centrum." },
  { name: "Hummus Amamamusi", city: "krakow", category: "wege", cuisine: "Kuchnia wegetariańska i wegańska", address: "Beera Meiselsa 4, Kraków", district: "Kazimierz", price: "środek", description: "Przytulna restauracja-kawiarnia słynąca z talerzy z hummusem, śniadań i świeżych wrapów." },
  { name: "Starka", city: "krakow", category: "polska", cuisine: "Kuchnia polska", address: "Józefa 14, Kraków", district: "Kazimierz", price: "środek", description: "Bardzo wysoko oceniana polska kuchnia na Kazimierzu, znana też z domowych nalewek i wódek." },
  { name: "Miód Malina", city: "krakow", category: "polska", cuisine: "Kuchnia polska", address: "Grodzka 40, Kraków", district: "Stare Miasto", price: "środek", description: "Pierogi, gołąbki i placki ziemniaczane w ciepłym, wiejskim klimacie przy trakcie królewskim." },
  { name: "Bufet KRK", city: "krakow", category: "polska", cuisine: "Współczesna kuchnia polska", address: "Dajwór 8, Kraków", district: "Kazimierz", price: "środek / wyżej", description: "Luźniejszy koncept szefa Bottiglierii 1881: polskie klasyki po nowemu, Bib Gourmand Michelin 2026." },
  { name: "Taco Mexicano", city: "krakow", category: "meksykanska", cuisine: "Kuchnia meksykańska", address: "Poselska 20, Kraków", district: "Stare Miasto", price: "środek", description: "Ponad 30 lat meksykańskich smaków w sercu Krakowa: tacos, burritos, enchiladas i margarity." },
  { name: "Los Gorditos", city: "krakow", category: "meksykanska", cuisine: "Kuchnia meksykańska i tex-mex", address: "Augustiańska 24/LU2, Kraków", district: "Kazimierz", price: "środek", description: "Burrito, tacos i quesadillas robione od podstaw przy placu Wolnica, do tego margarity." },
  { name: "Poco Loco", city: "krakow", category: "meksykanska", cuisine: "Kuchnia meksykańska", address: "Czysta 8, Kraków", district: "Stare Miasto", price: "środek", description: "Lekka, zdrowa odsłona kuchni meksykańskiej: tacos, burrito bowle i chili con carne." },
  { name: "Moaburger", city: "krakow", category: "burgery", cuisine: "Burgery w stylu nowozelandzkim", address: "Mikołajska 3, Kraków", district: "Stare Miasto", price: "środek", description: "Duże, 15-centymetrowe bułki, premium wołowina i domowe sosy — krakowski klasyk burgerowy." },
  { name: "M22 Beef & Chips", city: "krakow", category: "burgery", cuisine: "Burgery i frytki belgijskie", address: "Świętego Marka 22, Kraków", district: "Stare Miasto", price: "środek", description: "Klasyczne i smash burgery z polskiej wołowiny plus oryginalne frytki belgijskie smażone na tłuszczu wołowym." },
  { name: "O.G. Smash", city: "krakow", category: "burgery", cuisine: "Smash burgery", address: "Stefana Rogozińskiego 1, Kraków", district: "Grzegórzki", price: "tanio / środek", description: "Nowy, chwalony adres na chrupiące smashe z maślaną bułką brioche przy rondzie Grzegórzeckim." },
  { name: "Fornir", city: "krakow", category: "sniadania", cuisine: "Śniadania i kawa specialty", address: "Długa 12, Kraków", district: "Stare Miasto", price: "środek", description: "Śniadania przez cały dzień w bajecznym podwórku: kanapki na własnym chlebie i talerzyki do skomponowania." },
  { name: "Bazaar Bistro", city: "krakow", category: "sniadania", cuisine: "Śniadania, bistro i piekarnia", address: "Plac Nowy 6, Kraków", district: "Kazimierz", price: "środek", description: "Śniadania na własnym pieczywie na zakwasie w samym sercu Kazimierza — od szakszuki po tosty Monte Cristo." },
  { name: "Poranki", city: "krakow", category: "sniadania", cuisine: "Śniadania i brunch", address: "Plac Bawół 4, Kraków", district: "Kazimierz", price: "środek", description: "Bardzo wysoko oceniane śniadania i ciasta w spokojnej części Kazimierza." },
  { name: "Folga", city: "krakow", category: "swiat", cuisine: "Kuchnia nowoczesna, wpływy globalne", address: "Estery 12, Kraków", district: "Kazimierz", price: "środek / wyżej", description: "Brasserie przy placu Nowym z Bib Gourmand: ostrygi, arancini, tempura i ceviche w jednej karcie." },
  { name: "NOAH", city: "krakow", category: "swiat", cuisine: "Kuchnia izraelska i polska", address: "Beera Meiselsa 24, Kraków", district: "Kazimierz", price: "środek", description: "Izraelski food sharing z polskimi sezonowymi produktami, wyróżniony Bib Gourmand Michelin 2026." },
  { name: "Bottiglieria 1881", city: "krakow", category: "swiat", cuisine: "Fine dining, kuchnia kreatywna", address: "Bocheńska 5, Kraków", district: "Kazimierz", price: "wyżej", description: "Jedyna w Polsce restauracja z dwiema gwiazdkami Michelin — los na wielką okazję, rezerwacja konieczna." }
);

const drawButton = document.querySelector("#draw");
const againButton = document.querySelector("#again");
const result = document.querySelector("#result");
const placeName = document.querySelector("#place-name");
const placeMeta = document.querySelector("#place-meta");
const placeDescription = document.querySelector("#place-description");
const mapLink = document.querySelector("#map-link");
const counter = document.querySelector("#counter");
const counterNoun = document.querySelector("#counter-noun");
const filterButtons = [...document.querySelectorAll(".filter")];

let activeFilter = "all";
const cityNames = { poznan: "Poznań", wroclaw: "Wrocław", gdansk: "Gdańsk", warszawa: "Warszawa", krakow: "Kraków" };
const cityFooter = { poznan: "Zrobione w Poznaniu. Smacznego!", wroclaw: "Zrobione we Wrocławiu. Smacznego!", gdansk: "Zrobione w Gdańsku. Smacznego!", warszawa: "Zrobione w Warszawie. Smacznego!", krakow: "Zrobione w Krakowie. Smacznego!" };
let activeCity = "poznan";
try {
  const fromUrl = new URLSearchParams(window.location.search).get("miasto");
  const saved = window.localStorage.getItem("gdziejemy-city");
  if (fromUrl && cityNames[fromUrl]) activeCity = fromUrl;
  else if (saved && cityNames[saved]) activeCity = saved;
} catch (error) { /* localStorage może być niedostępne */ }
let deck = [];
let lastPlaceName = "";

function filteredPlaces() {
  return places.filter((place) =>
    place.city === activeCity &&
    (activeFilter === "all" || place.category === activeFilter));
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function refillDeck() {
  deck = shuffle(filteredPlaces());
  if (deck.length > 1 && deck[deck.length - 1].name === lastPlaceName) {
    [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
  }
}

function placeNoun(count) {
  if (count === 1) return "lokal";
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
    return "lokale";
  }
  return "lokali";
}

function updateCounter() {
  const count = filteredPlaces().length;
  counter.textContent = count;
  counterNoun.textContent = placeNoun(count);
}

function showPlace(place) {
  lastPlaceName = place.name;
  placeName.textContent = place.name;
  placeMeta.textContent = `${place.cuisine} · ${place.district} · ${place.address} · ceny: ${place.price}`;
  placeDescription.textContent = place.description;
  mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address}`)}`;
  mapLink.hidden = false;
  againButton.hidden = false;
  drawButton.textContent = "Losuj jeszcze raz!";
}

function drawPlace() {
  if (deck.length === 0) refillDeck();

  result.classList.add("is-rolling");
  drawButton.disabled = true;
  againButton.disabled = true;

  const pool = filteredPlaces();
  let ticks = 0;
  const ticker = window.setInterval(() => {
    const preview = pool[Math.floor(Math.random() * pool.length)];
    placeName.textContent = preview.name;
    ticks += 1;

    if (ticks >= 8) {
      window.clearInterval(ticker);
      const place = deck.pop();
      showPlace(place);
      result.classList.remove("is-rolling");
      drawButton.disabled = false;
      againButton.disabled = false;
    }
  }, 65);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    deck = [];
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updateCounter();
  });
});

drawButton.addEventListener("click", drawPlace);
againButton.addEventListener("click", drawPlace);
const cityButtons = [...document.querySelectorAll(".city")];
const cityEyebrow = document.querySelector("#city-eyebrow");
const footerText = document.querySelector("#footer-text");

function setCity(city, updateUrl = true) {
  activeCity = city;
  deck = [];
  lastPlaceName = "";
  cityButtons.forEach((button) => {
    const selected = button.dataset.city === city;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.body.dataset.city = city;
  const faviconColors = { poznan: ["#8320c1", "#ffd23f"], wroclaw: ["#0f766e", "#fb923c"], gdansk: ["#155e75", "#f59e0b"], warszawa: ["#b91c1c", "#fca5a5"], krakow: ["#14532d", "#d4af37"] };
  const [bg, accent] = faviconColors[city];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="${bg}"/><circle cx="50" cy="50" r="34" fill="#fffaf2" stroke="#21142b" stroke-width="5"/><circle cx="50" cy="50" r="22" fill="${accent}" stroke="#21142b" stroke-width="4"/><circle cx="42" cy="43" r="5" fill="#dc2626"/><circle cx="59" cy="47" r="5" fill="#dc2626"/><circle cx="49" cy="60" r="5" fill="#dc2626"/></svg>`;
  document.querySelector('link[rel="icon"]').href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  cityEyebrow.textContent = cityNames[city];
  footerText.textContent = "Smacznego!";
  document.title = `${cityNames[city]} — Gdzie dziś jemy?`;
  placeName.textContent = "Kliknij i jedziemy";
  placeMeta.textContent = `Wylosujemy jeden z lokali: ${cityNames[city]}. Bez powtórek, dopóki nie przejdziemy całej listy.`;
  placeDescription.textContent = "";
  mapLink.hidden = true;
  againButton.hidden = true;
  drawButton.textContent = "Wylosuj miejsce!";
  try {
    window.localStorage.setItem("gdziejemy-city", city);
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("miasto", city);
      window.history.replaceState(null, "", url);
    }
  } catch (error) { /* ignoruj brak dostępu do storage/historii */ }
  updateCounter();
}

cityButtons.forEach((button) => {
  button.addEventListener("click", () => setCity(button.dataset.city));
});
setCity(activeCity, false);

