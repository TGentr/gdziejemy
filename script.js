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
];

const drawButton = document.querySelector("#draw");
const againButton = document.querySelector("#again");
const result = document.querySelector("#result");
const placeName = document.querySelector("#place-name");
const placeMeta = document.querySelector("#place-meta");
const placeDescription = document.querySelector("#place-description");
const mapLink = document.querySelector("#map-link");
const counter = document.querySelector("#counter");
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

function updateCounter() {
  counter.textContent = filteredPlaces().length;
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
