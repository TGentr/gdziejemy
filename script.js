// Dane lokali są w osobnym pliku places.json (pole placeId przygotowane pod Google Places API).
let places = [];

const drawButton = document.querySelector("#draw");
const againButton = document.querySelector("#again");
const shareButton = document.querySelector("#share");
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
let currentPlace = null;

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

function placeSlug(place) {
  return place.name.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function showPlace(place) {
  currentPlace = place;
  lastPlaceName = place.name;
  placeName.textContent = place.name;
  placeMeta.textContent = `${place.cuisine} · ${place.district} · ${place.address} · ceny: ${place.price}`;
  placeDescription.textContent = place.description;
  mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address}`)}`;
  mapLink.hidden = false;
  againButton.hidden = false;
  shareButton.hidden = false;
  shareButton.textContent = "Udostępnij wynik";
  drawButton.textContent = "Losuj jeszcze raz!";
}

function drawPlace() {
  if (places.length === 0) return;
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
  shareButton.hidden = true;
  currentPlace = null;
  drawButton.textContent = "Wylosuj miejsce!";
  try {
    window.localStorage.setItem("gdziejemy-city", city);
    if (updateUrl) {
      const url = new URL(window.location.href);
      if (city === "poznan") url.searchParams.delete("miasto");
      else url.searchParams.set("miasto", city);
      url.searchParams.delete("lokal");
      window.history.replaceState(null, "", url);
    }
  } catch (error) { /* ignoruj brak dostępu do storage/historii */ }
  updateCounter();
}

cityButtons.forEach((button) => {
  button.addEventListener("click", () => setCity(button.dataset.city));
});
drawButton.disabled = true;
drawButton.textContent = "Ładowanie lokali…";
setCity(activeCity, false);

fetch("places.json?v=20261217c")
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then((data) => {
    places = data;
    deck = [];
    drawButton.disabled = false;
    drawButton.textContent = "Wylosuj miejsce!";
    updateCounter();
    const sharedSlug = new URLSearchParams(window.location.search).get("lokal");
    if (sharedSlug) {
      const shared = places.find((place) => place.city === activeCity && placeSlug(place) === sharedSlug)
        || places.find((place) => placeSlug(place) === sharedSlug);
      if (shared) {
        if (shared.city !== activeCity) setCity(shared.city, false);
        showPlace(shared);
      }
    }
  })
  .catch(() => {
    placeName.textContent = "Nie udało się wczytać lokali";
    placeMeta.textContent = "Sprawdź połączenie i odśwież stronę.";
    drawButton.textContent = "Odśwież stronę";
    drawButton.disabled = false;
    drawButton.onclick = () => window.location.reload();
  });


shareButton.addEventListener("click", async () => {
  if (!currentPlace) return;
  const url = new URL(window.location.href);
  if (currentPlace.city === "poznan") url.searchParams.delete("miasto");
  else url.searchParams.set("miasto", currentPlace.city);
  url.searchParams.set("lokal", placeSlug(currentPlace));
  const shareData = {
    title: "Gdzie dziś jemy?",
    text: `Dziś jemy: ${currentPlace.name} (${currentPlace.cuisine}, ${currentPlace.address}). Losuj ze mną:`,
    url: url.toString(),
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
      shareButton.textContent = "Skopiowano link!";
      window.setTimeout(() => { shareButton.textContent = "Udostępnij wynik"; }, 2000);
    }
  } catch (error) { /* użytkownik anulował udostępnianie */ }
});
