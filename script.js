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
let deck = [];
let lastPlaceName = "";

function filteredPlaces() {
  return activeFilter === "all"
    ? places
    : places.filter((place) => place.category === activeFilter);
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
updateCounter();
