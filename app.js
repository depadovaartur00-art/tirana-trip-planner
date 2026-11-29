const places = [
  { id: 'skanderbeg', name: 'Piazza Skanderbeg', category: 'sight', type: 'Piazza · Centro storico', icon: '✦', coords: [41.3279, 19.8187] },
  { id: 'bunkart2', name: 'Bunk’Art 2', category: 'sight', type: 'Museo · Storia', icon: '◈', coords: [41.3269, 19.8193] },
  { id: 'houseofleaves', name: 'Casa delle Foglie', category: 'sight', type: 'Museo · Storia', icon: '◈', coords: [41.3264, 19.8168] },
  { id: 'pazari', name: 'Pazari i Ri', category: 'sight', type: 'Mercato · Quartiere', icon: '⌂', coords: [41.3292, 19.8242] },
  { id: 'pyramid', name: 'Piramide di Tirana', category: 'sight', type: 'Architettura · Panorama', icon: '△', coords: [41.3231, 19.8214] },
  { id: 'grandpark', name: 'Parco del Lago', category: 'sight', type: 'Parco · Natura', icon: '❋', coords: [41.3092, 19.8185] },
  { id: 'dajtiekspres', name: 'Dajti Ekspres', category: 'sight', type: 'Funivia · Montagna', icon: '↗', coords: [41.3659, 19.8657] },
  { id: 'oda', name: 'Oda', category: 'food', type: 'Cucina albanese · Tradizionale', icon: '✳', coords: [41.3296, 19.8245] },
  { id: 'mullixhiu', name: 'Mullixhiu', category: 'food', type: 'Cucina albanese · Contemporanea', icon: '✳', coords: [41.3156, 19.8237] },
  { id: 'eravila', name: 'Era Vila', category: 'food', type: 'Cucina albanese · Blloku', icon: '✳', coords: [41.3195, 19.8196] },
  { id: 'komiteti', name: 'Komiteti', category: 'food', type: 'Caffè · Blloku', icon: '☕', coords: [41.3192, 19.8192] },
  { id: 'airport', name: 'Aeroporto di Tirana (TIA)', category: 'sight', type: 'Aeroporto · Rinas', icon: '✈', coords: [41.4147, 19.7206] },
  { id: 'nationalhistory', name: 'Museo Storico Nazionale', category: 'sight', type: 'Museo · Storia albanese', icon: '◈', coords: [41.3294253, 19.8166743] },
  { id: 'archaeologicalmuseum', name: 'Museo Archeologico di Tirana', category: 'sight', type: 'Museo · Archeologia', icon: '◈', coords: [41.3182619, 19.8218916] },
  { id: 'naturalhistorymuseum', name: 'Museo di Scienze Naturali Sabiha Kasimati', category: 'sight', type: 'Museo · Scienze naturali', icon: '◈', coords: [41.3255219, 19.8345483] },
  { id: 'mezurajmuseum', name: 'Mezuraj Museum', category: 'sight', type: 'Museo · Arte', icon: '◈', coords: [41.3283797, 19.8146] },
  { id: 'womensmuseum', name: 'Museo della Donna', category: 'sight', type: 'Museo · Cultura', icon: '◈', coords: [41.3255281, 19.8153171] },
  { id: 'armedforcesmuseum', name: 'Museo delle Forze Armate', category: 'sight', type: 'Museo · Storia', icon: '◈', coords: [41.3416995, 19.8382717] },
  { id: 'clocktower', name: 'Torre dell’Orologio', category: 'sight', type: 'Monumento · Centro storico', icon: '◷', coords: [41.3277033, 19.8196826] },
  { id: 'bunkart1', name: 'Bunk’Art 1', category: 'sight', type: 'Museo · Storia', icon: '◈', coords: [41.3498125, 19.8604375] },
  { id: 'tannersbridge', name: 'Ponte dei Conciatori', category: 'sight', type: 'Monumento · Ponte ottomano', icon: '⌁', coords: [41.3264243, 19.8260496] },
  { id: 'saintpaulcathedral', name: 'Cattedrale di San Paolo', category: 'sight', type: 'Architettura · Cattedrale', icon: '✦', coords: [41.3247984, 19.8218272] },
  { id: 'resurrectioncathedral', name: 'Cattedrale della Resurrezione di Cristo', category: 'sight', type: 'Architettura · Cattedrale ortodossa', icon: '✦', coords: [41.3264949, 19.8174124] },
  { id: 'botanicalgarden', name: 'Orto Botanico di Tirana', category: 'sight', type: 'Giardino · Natura', icon: '❋', coords: [41.3098813, 19.8056919] },
  { id: 'motheralbania', name: 'Monumento Madre Albania', category: 'sight', type: 'Monumento · Cimitero dei Martiri', icon: '✦', coords: [41.3085403, 19.840069] },
  { id: 'friendshipmonument', name: 'Monumento dell’Amicizia', category: 'sight', type: 'Monumento · Piazza Skanderbeg', icon: '✦', coords: [41.3281464, 19.8210807] },
  { id: 'independencemonument', name: 'Monumento dell’Indipendenza', category: 'sight', type: 'Monumento · Storia', icon: '✦', coords: [41.325447, 19.8185089] },
  { id: 'ismailqemali', name: 'Monumento a Ismail Qemali', category: 'sight', type: 'Monumento · Storia', icon: '✦', coords: [41.3205737, 19.8202271] },
  { id: 'romanmonument', name: 'Monumento Romano', category: 'sight', type: 'Monumento · Archeologia', icon: '✦', coords: [41.3281233, 19.8136293] },
  { id: 'tiranacastle', name: 'Castello di Tirana', category: 'sight', type: 'Monumento · Centro storico', icon: '▧', coords: [41.3265451, 19.8225747] },
  { id: 'tiranamosaic', name: 'Mosaico di Tirana', category: 'sight', type: 'Sito archeologico · Antichità', icon: '◈', coords: [41.3300636, 19.8042492] },
  { id: 'motherteresahouse', name: 'Casa della famiglia di Madre Teresa', category: 'sight', type: 'Luogo storico · Museo', icon: '⌂', coords: [41.3263547, 19.8128206] },
  { id: 'postbllok', name: 'Memoriale Postbllok', category: 'sight', type: 'Memoriale · Storia recente', icon: '✦', coords: [41.3209619, 19.8201492] },
  { id: 'opera', name: 'Teatro Nazionale dell’Opera e del Balletto', category: 'sight', type: 'Teatro · Spettacolo', icon: '♫', coords: [41.3289998, 19.8193142] },
  { id: 'experimentaltheatre', name: 'Teatro Sperimentale ArTurbina', category: 'sight', type: 'Teatro · Spettacolo', icon: '♫', coords: [41.3146319, 19.814897] },
  { id: 'metropoltheatre', name: 'Teatro Metropol', category: 'sight', type: 'Teatro · Spettacolo', icon: '♫', coords: [41.3303708, 19.8170927] },
  { id: 'ethemeymosque', name: 'Moschea Et’hem Bey', category: 'sight', type: 'Architettura · Moschea storica', icon: '✦', coords: [41.3278017, 19.8193255] },
  { id: 'namazgahmosque', name: 'Grande Moschea di Namazgja', category: 'sight', type: 'Architettura · Moschea', icon: '✦', coords: [41.3257216, 19.8242425] },
  { id: 'nationalartgallery', name: 'Galleria Nazionale delle Arti', category: 'sight', type: 'Galleria · Arte', icon: '◈', coords: [41.325627, 19.8202494] },
  { id: 'kronos', name: 'Kronos Fish Restaurant', category: 'food', type: 'Ristorante · Pesce', icon: '✳', coords: [41.322486, 19.8154923] },
  { id: 'markata', name: 'Markata e Peshkut', category: 'food', type: 'Mercato · Pesce', icon: '✳', coords: [41.3303549, 19.8246563] },
  { id: 'pastaria', name: 'Pastarìa', category: 'food', type: 'Ristorante · Pasta', icon: '✳', coords: [41.3306181, 19.8183377] },
  { id: 'pizzaking', name: 'Pizza King', category: 'food', type: 'Ristorante · Pizza', icon: '✳', coords: [41.3315411, 19.8200665] },
  { id: 'traditadeshtepise', name: 'Tradita E Shtëpisë', category: 'food', type: 'Ristorante · Cucina tradizionale', icon: '✳', coords: [41.3250775, 19.8167472] },
  { id: 'pomodoro', name: 'Pomo d’oro Pizzeria Ristorante', category: 'food', type: 'Ristorante · Cucina italiana', icon: '✳', coords: [41.333179, 19.8176655] },
  { id: 'wintergarten', name: 'Wintergarten Bistro', category: 'food', type: 'Bistrot · Centro', icon: '✳', coords: [41.3281136, 19.8086428] },
  { id: 'tepacja', name: 'Te Paçja 2004', category: 'food', type: 'Ristorante · Cucina albanese', icon: '✳', coords: [41.3309702, 19.8239271] },
  { id: 'cafemomus', name: 'Cafe Momus', category: 'food', type: 'Ristorante · Caffè', icon: '☕', coords: [41.3367165, 19.8113588] },
  { id: 'artigiano', name: 'Artigiano', category: 'food', type: 'Ristorante · Cucina italiana', icon: '✳', coords: [41.3194515, 19.8188253] },
  { id: 'lanticapizzeria', name: 'L’antica Pizzeria da Michele', category: 'food', type: 'Ristorante · Pizza napoletana', icon: '✳', coords: [41.3219403, 19.8145982] },
  { id: 'osteria', name: 'Osteria Tirana', category: 'food', type: 'Ristorante · Cucina italiana', icon: '✳', coords: [41.3218329, 19.8174367] },
  { id: 'pasha', name: 'Pasha', category: 'food', type: 'Ristorante · Blloku', icon: '✳', coords: [41.3194727, 19.8191897] },
  { id: 'psejo', name: 'Pse jo?', category: 'food', type: 'Ristorante · Bistrot', icon: '✳', coords: [41.3298923, 19.8150811] },
  { id: 'brutalbyflower', name: 'Brutal by Flower', category: 'food', type: 'Ristorante · Tirana', icon: '✳', coords: [41.3300157, 19.8310736] },
  { id: 'bistroblanc', name: 'Bistro Blanc', category: 'food', type: 'Bistrot · Ristorante', icon: '✳', coords: [41.3317162, 19.8212955] },
  { id: 'dibra', name: 'Dibra', category: 'food', type: 'Ristorante · Tirana', icon: '✳', coords: [41.3287793, 19.8244719] },
  { id: 'forum', name: 'Forum', category: 'food', type: 'Ristorante · Qyteti Studenti', icon: '✳', coords: [41.3235703, 19.8261125] },
  { id: 'tujani', name: 'Tujani', category: 'food', type: 'Ristorante · Tirana', icon: '✳', coords: [41.3327814, 19.8231635] },
  { id: 'fishhouse', name: 'Fish House', category: 'food', type: 'Ristorante · Pesce', icon: '✳', coords: [41.3232611, 19.81395] },
  { id: 'freshgarden', name: 'Fresh Garden Organic Restaurant', category: 'food', type: 'Ristorante · Cucina naturale', icon: '✳', coords: [41.3223074, 19.8167461] },
  { id: 'cuteoldlady', name: 'Cute Old Lady’s Restaurant', category: 'food', type: 'Ristorante · Cucina tradizionale', icon: '✳', coords: [41.3312518, 19.8247964] },
  { id: 'konak', name: 'Konak Restaurant', category: 'food', type: 'Ristorante · Pazari i Ri', icon: '✳', coords: [41.329874, 19.8245587] },
  { id: 'tang', name: 'Tang Restaurant', category: 'food', type: 'Ristorante · Tirana', icon: '✳', coords: [41.3241437, 19.8164465] },
  { id: 'arte', name: 'Artè Restaurant', category: 'food', type: 'Ristorante · Blloku', icon: '✳', coords: [41.3199479, 19.8186663] },
  { id: 'shendevere', name: 'Shendevere Vinbar og Restaurant', category: 'food', type: 'Ristorante · Vineria', icon: '✳', coords: [41.3262603, 19.8222132] },
  { id: 'seasoul', name: 'Sea Soul Restaurant', category: 'food', type: 'Ristorante · Pesce', icon: '✳', coords: [41.3205325, 19.8096284] },
  { id: 'ujvara', name: 'Ujvara Restaurant & GastroBar', category: 'food', type: 'Ristorante · Gastrobar', icon: '✳', coords: [41.3202073, 19.8116544] },
  { id: 'eja', name: 'EJA Restaurant', category: 'food', type: 'Ristorante · Tirana', icon: '✳', coords: [41.3205936, 19.8114348] },
  { id: 'pagus', name: 'Pagus Italian Steak House', category: 'food', type: 'Ristorante · Steakhouse', icon: '✳', coords: [41.3182889, 19.8185499] }
];

const origins = {
  home: { name: 'Driart Center', detail: 'Rruga Jordan Misja, Tirana', coords: [41.3402682, 19.8106149] }
};

const planDayCount = 3;
const storageKey = 'tirana-trip-planner-v1';
const placeById = new Map(places.map(place => [place.id, place]));
let tripState;

const map = L.map('map', { scrollWheelZoom: false, zoomControl: false }).setView([41.3302, 19.8195], 13);
L.control.zoom({ position: 'bottomright' }).addTo(map);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const markerById = new Map();
let activeFilter = 'all';
let activePlace = null;
let activeMode = 'walk';
let routeLayer = null;
let requestNumber = 0;
let toastTimer;

function makeMarkerIcon(kind, symbol) {
  return L.divIcon({
    className: '',
    html: `<div class="custom-marker ${kind}-pin"><span>${symbol}</span></div>`,
    iconSize: [29, 34],
    iconAnchor: [14, 33],
    popupAnchor: [0, -31]
  });
}

const homeMarker = L.marker(origins.home.coords, { icon: makeMarkerIcon('home', '⌂'), zIndexOffset: 500 })
  .addTo(map)
  .bindPopup(`<div class="popup-title">${origins.home.name}</div><div class="popup-type">${origins.home.detail}</div>`);

for (const place of places) {
  const marker = L.marker(place.coords, { icon: makeMarkerIcon(place.category === 'food' ? 'food' : 'sight', place.icon) })
    .addTo(map)
    .bindPopup(`<div class="popup-title">${place.name}</div><div class="popup-type">${place.type}</div>`);
  marker.on('click', () => selectPlace(place.id));
  markerById.set(place.id, marker);
}

function renderPlaces() {
  const query = document.getElementById('place-search').value.trim().toLocaleLowerCase('it');
  const visible = places.filter(place => {
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'food' ? place.category === 'food' : place.category === 'sight');
    const matchesSearch = `${place.name} ${place.type}`.toLocaleLowerCase('it').includes(query);
    return matchesFilter && matchesSearch;
  });
  const list = document.getElementById('places-list');
  document.getElementById('places-count').textContent = `${visible.length} LUOGHI`;
  list.replaceChildren();

  if (!visible.length) {
    const empty = document.createElement('p');
    empty.className = 'no-results';
    empty.textContent = 'Nessun luogo trovato. Prova con un’altra ricerca.';
    list.append(empty);
    return;
  }

  for (const place of visible) {
    const button = document.createElement('button');
    button.className = `place-item${activePlace?.id === place.id ? ' selected' : ''}`;
    button.type = 'button';
    button.setAttribute('aria-pressed', String(activePlace?.id === place.id));
    button.innerHTML = `<span class="place-icon ${place.category === 'food' ? 'food' : ''}" aria-hidden="true">${place.icon}</span><span class="place-info"><strong></strong><small></small></span><span class="place-arrow" aria-hidden="true">›</span>`;
    button.querySelector('strong').textContent = place.name;
    button.querySelector('small').textContent = place.type;
    button.addEventListener('click', () => selectPlace(place.id));
    list.append(button);
  }
}

function selectPlace(id) {
  activePlace = places.find(place => place.id === id);
  if (!activePlace) return;
  renderPlaces();
  const marker = markerById.get(id);
  marker.openPopup();
  map.flyTo(activePlace.coords, Math.max(map.getZoom(), 14), { duration: .55 });
  document.getElementById('route-destination-label').textContent = activePlace.name;
  document.getElementById('route-destination-icon').textContent = activePlace.icon;
  document.getElementById('add-to-plan').disabled = false;
  updateRoute();
}

function currentOrigin() {
  return origins.home;
}

function formatDuration(seconds) {
  const minutes = Math.max(1, Math.round(seconds / 60));
  if (minutes < 60) return `~${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return `~${hours} h${remainder ? ` ${remainder} min` : ''}`;
}

function distanceKm(a, b) {
  const radians = value => value * Math.PI / 180;
  const deltaLat = radians(b[0] - a[0]);
  const deltaLon = radians(b[1] - a[1]);
  const latitudeA = radians(a[0]);
  const latitudeB = radians(b[0]);
  const value = Math.sin(deltaLat / 2) ** 2 + Math.cos(latitudeA) * Math.cos(latitudeB) * Math.sin(deltaLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function estimateDuration(origin, destination, mode) {
  const distance = distanceKm(origin, destination);
  const routeDistance = distance * (mode === 'walk' ? 1.28 : 1.35);
  const duration = mode === 'walk' ? routeDistance / 4.5 * 3600 : routeDistance / 22 * 3600 + 300;
  return { distance: routeDistance, duration, approximate: true };
}

async function fetchRoute(origin, destination, mode) {
  const profile = mode === 'walk' ? 'foot' : 'driving';
  const server = mode === 'walk' ? 'https://routing.openstreetmap.de/routed-foot' : 'https://router.project-osrm.org';
  const coordinates = `${origin[1]},${origin[0]};${destination[1]},${destination[0]}`;
  const response = await fetch(`${server}/route/v1/${profile}/${coordinates}?overview=full&geometries=geojson`, { signal: AbortSignal.timeout(7000) });
  if (!response.ok) throw new Error(`Routing service returned ${response.status}`);
  const result = await response.json();
  if (result.code !== 'Ok' || !result.routes?.length) throw new Error('No route found');
  return result.routes[0];
}

async function getRouteDetails(origin, destination, mode) {
  const fallback = estimateDuration(origin, destination, mode);
  try {
    const route = await fetchRoute(origin, destination, mode);
    return {
      duration: route.duration,
      distance: route.distance / 1000,
      geometry: route.geometry,
      approximate: false
    };
  } catch {
    return {
      duration: fallback.duration,
      distance: fallback.distance,
      geometry: null,
      approximate: true
    };
  }
}

async function updateRoute() {
  if (!activePlace) return;
  const currentRequest = ++requestNumber;
  const origin = currentOrigin();
  const destination = activePlace;
  const mode = activeMode;
  const walkTime = document.getElementById('walk-time-value');
  const taxiTime = document.getElementById('taxi-time-value');
  const distanceValue = document.getElementById('route-distance-value');
  const disclaimer = document.getElementById('route-disclaimer');
  walkTime.textContent = '…';
  taxiTime.textContent = '…';
  distanceValue.textContent = 'Calcolo dei percorsi…';
  disclaimer.textContent = 'Sto cercando il percorso disponibile…';
  const [walkingRoute, taxiRoute] = await Promise.all([
    getRouteDetails(origin.coords, destination.coords, 'walk'),
    getRouteDetails(origin.coords, destination.coords, 'taxi')
  ]);
  if (currentRequest !== requestNumber) return;

  walkTime.textContent = formatDuration(walkingRoute.duration);
  taxiTime.textContent = formatDuration(taxiRoute.duration);
  const route = mode === 'walk' ? walkingRoute : taxiRoute;
  distanceValue.textContent = `Distanza: circa ${route.distance.toFixed(1).replace('.', ',')} km`;
  disclaimer.textContent = !route.approximate
    ? 'Stima del percorso stradale. Traffico, attese e condizioni reali possono modificare i tempi.'
    : 'Stima basata sulla distanza e su velocità medie: il servizio percorsi non è disponibile. I tempi reali possono variare.';

  if (routeLayer) map.removeLayer(routeLayer);
  if (route.geometry?.coordinates?.length) {
    const latLngs = route.geometry.coordinates.map(([longitude, latitude]) => [latitude, longitude]);
    routeLayer = L.polyline(latLngs, { color: mode === 'walk' ? '#386c4b' : '#c36f4a', weight: 4, opacity: .83, dashArray: mode === 'walk' ? '8 7' : null }).addTo(map);
    map.fitBounds(L.latLngBounds([origin.coords, destination.coords, ...latLngs]).pad(.12), { maxZoom: 15, animate: true });
  } else {
    routeLayer = L.polyline([origin.coords, destination.coords], { color: '#818c7b', weight: 3, opacity: .75, dashArray: '5 8' }).addTo(map);
    map.fitBounds(L.latLngBounds([origin.coords, destination.coords]).pad(.2), { maxZoom: 14, animate: true });
  }

  const googleMode = mode === 'walk' ? 'walking' : 'driving';
  const directions = document.getElementById('directions-link');
  directions.href = `https://www.google.com/maps/dir/?api=1&origin=${origin.coords[0]},${origin.coords[1]}&destination=${destination.coords[0]},${destination.coords[1]}&travelmode=${googleMode}`;
  directions.classList.remove('disabled');
  directions.setAttribute('aria-disabled', 'false');
  directions.tabIndex = 0;
}

function setMode(mode) {
  activeMode = mode;
  const isWalking = mode === 'walk';
  document.getElementById('walk-mode').classList.toggle('active', isWalking);
  document.getElementById('taxi-mode').classList.toggle('active', !isWalking);
  document.getElementById('walk-mode').setAttribute('aria-pressed', String(isWalking));
  document.getElementById('taxi-mode').setAttribute('aria-pressed', String(!isWalking));
  updateAgendaMapsLinks();
  updateRoute();
}

function formatItalianDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

function formatOverviewDateRange(startString, endString) {
  const formatParts = dateString => Object.fromEntries(
    new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })
      .formatToParts(new Date(`${dateString}T12:00:00`))
      .map(part => [part.type, part.value])
  );
  const start = formatParts(startString);
  const end = formatParts(endString);
  if (start.month === end.month && start.year === end.year) return `${start.day}–${end.day} ${start.month} ${start.year}`;
  if (start.year === end.year) return `${start.day} ${start.month} – ${end.day} ${end.month} ${end.year}`;
  return `${formatItalianDate(startString)} — ${formatItalianDate(endString)}`;
}

function updateTripDates() {
  const arrival = document.getElementById('arrival-date').value;
  const departure = document.getElementById('departure-date').value;
  if (!arrival || !departure) return;
  const start = new Date(`${arrival}T12:00:00`);
  const end = new Date(`${departure}T12:00:00`);
  if (end < start) {
    document.getElementById('departure-date').setCustomValidity('La data di ritorno non può precedere quella di arrivo.');
    document.getElementById('departure-date').reportValidity();
    return;
  }
  document.getElementById('departure-date').setCustomValidity('');
  document.getElementById('trip-dates-label').textContent = `${formatItalianDate(arrival)} — ${formatItalianDate(departure)}`;
  const days = document.querySelectorAll('.day-date');
  days.forEach((element, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    element.textContent = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }).format(date).toLocaleUpperCase('it');
  });
  const daySelect = document.getElementById('plan-day-select');
  const selectedDay = daySelect.value || '0';
  daySelect.replaceChildren();
  days.forEach((element, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = element.textContent;
    daySelect.append(option);
  });
  daySelect.value = selectedDay;
  const duration = Math.round((end - start) / 86400000) + 1;
  document.getElementById('day-plan-title').innerHTML = duration === 3
    ? 'Tre giorni a <em>modo tuo.</em>'
    : `${duration} ${duration === 1 ? 'giorno' : 'giorni'} a <em>modo tuo.</em>`;
  renderOverview();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

function createShareUrl() {
  const snapshot = {
    version: 1,
    start: document.getElementById('arrival-date').value,
    end: document.getElementById('departure-date').value,
    agenda: tripState.agenda
  };
  const bytes = new TextEncoder().encode(JSON.stringify(snapshot));
  let binary = '';
  bytes.forEach(byte => { binary += String.fromCharCode(byte); });
  const encoded = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  const shareUrl = new URL(window.location.href);
  shareUrl.hash = `trip=${encoded}`;
  return shareUrl.toString();
}

function readSharedTripSnapshot() {
  const encoded = new URLSearchParams(window.location.hash.slice(1)).get('trip');
  if (!encoded) return null;
  try {
    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
    const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
    const snapshot = JSON.parse(new TextDecoder().decode(bytes));
    const isDate = value =>
      typeof value === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      !Number.isNaN(new Date(`${value}T12:00:00`).getTime()) &&
      new Date(`${value}T12:00:00`).toISOString().slice(0, 10) === value;
    if (
      snapshot.version !== 1 ||
      !isDate(snapshot.start) ||
      !isDate(snapshot.end) ||
      snapshot.end < snapshot.start ||
      !Array.isArray(snapshot.agenda) ||
      snapshot.agenda.length !== planDayCount ||
      snapshot.agenda.some(day => !Array.isArray(day))
    ) {
      throw new Error('Il link non contiene un itinerario valido');
    }
    return {
      start: snapshot.start,
      end: snapshot.end,
      agenda: snapshot.agenda.map(day => [...new Set(day.filter(id => placeById.has(id)))])
    };
  } catch (error) {
    console.error('Impossibile leggere l’itinerario condiviso.', error);
    showToast('Il link condiviso non contiene un programma valido.');
    return null;
  }
}

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function makeDefaultTripState() {
  return {
    agenda: [['skanderbeg'], ['bunkart2', 'pazari'], ['komiteti', 'airport']],
    checklist: [
      { id: 'travel-documents', text: 'Documenti e carte d’imbarco', checked: false },
      { id: 'accommodation', text: 'Conferma del Driart Center', checked: false },
      { id: 'charger', text: 'Telefono, caricatore e power bank', checked: false },
      { id: 'shoes', text: 'Scarpe comode', checked: false },
      { id: 'payments', text: 'Carta e un po’ di contanti', checked: false }
    ],
    expenses: []
  };
}

function loadTripState() {
  const defaults = makeDefaultTripState();
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return defaults;
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed !== 'object') throw new Error('Dati di viaggio non validi');

    const agenda = Array.from({ length: planDayCount }, (_, day) => {
      const savedDay = parsed.agenda?.[day];
      return Array.isArray(savedDay) ? [...new Set(savedDay.filter(id => placeById.has(id)))] : defaults.agenda[day];
    });
    const checklist = Array.isArray(parsed.checklist)
      ? parsed.checklist
          .filter(item => item && typeof item.id === 'string' && typeof item.text === 'string' && item.text.trim())
          .map(item => ({ id: item.id, text: item.text.trim().slice(0, 80), checked: item.checked === true }))
      : defaults.checklist;
    const expenses = Array.isArray(parsed.expenses)
      ? parsed.expenses.filter(item =>
          item &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          item.name.trim() &&
          Number.isFinite(item.amount) &&
          item.amount > 0 &&
          ['ALL', 'EUR'].includes(item.currency)
        )
          .map(item => ({ id: item.id, name: item.name.trim().slice(0, 60), amount: item.amount, currency: item.currency }))
      : [];
    return { agenda, checklist, expenses };
  } catch (error) {
    console.error('Impossibile leggere i dati salvati del viaggio.', error);
    showToast('Dati salvati non leggibili: riparto con un itinerario iniziale.');
    return defaults;
  }
}

function saveTripState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tripState));
  } catch (error) {
    console.error('Impossibile salvare i dati del viaggio.', error);
    showToast('Salvataggio non riuscito: controlla lo spazio disponibile nel browser.');
  }
}

function renderAgenda() {
  tripState.agenda.forEach((placeIds, day) => {
    const list = document.getElementById(`agenda-day-${day}`);
    const summary = document.getElementById(`agenda-summary-${day}`);
    list.replaceChildren();

    if (!placeIds.length) {
      summary.textContent = '0 tappe';
      const empty = document.createElement('li');
      empty.className = 'agenda-empty';
      empty.textContent = 'Nessuna tappa ancora. Scegli un luogo sulla mappa per aggiungerlo.';
      list.append(empty);
      return;
    }

    let previous = origins.home;
    let walkingTotal = 0;
    let taxiTotal = 0;
    placeIds.forEach((id, index) => {
      const place = placeById.get(id);
      if (!place) return;
      const walking = estimateDuration(previous.coords, place.coords, 'walk');
      const taxi = estimateDuration(previous.coords, place.coords, 'taxi');
      walkingTotal += walking.duration;
      taxiTotal += taxi.duration;

      const item = document.createElement('li');
      item.className = 'agenda-stop';
      const top = document.createElement('div');
      top.className = 'agenda-stop-top';
      const placeButton = document.createElement('button');
      placeButton.className = 'agenda-place-link';
      placeButton.type = 'button';
      placeButton.setAttribute('aria-label', `Mostra ${place.name} sulla mappa`);
      placeButton.textContent = `${place.icon}  ${place.name}`;
      placeButton.addEventListener('click', () => {
        selectPlace(place.id);
        document.getElementById('planner-title').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      const actions = document.createElement('div');
      actions.className = 'agenda-stop-actions';
      const moveUp = document.createElement('button');
      moveUp.type = 'button';
      moveUp.textContent = '↑';
      moveUp.setAttribute('aria-label', `Sposta ${place.name} prima`);
      moveUp.disabled = index === 0;
      moveUp.addEventListener('click', () => moveAgendaStop(day, index, -1));
      const moveDown = document.createElement('button');
      moveDown.type = 'button';
      moveDown.textContent = '↓';
      moveDown.setAttribute('aria-label', `Sposta ${place.name} dopo`);
      moveDown.disabled = index === placeIds.length - 1;
      moveDown.addEventListener('click', () => moveAgendaStop(day, index, 1));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', `Rimuovi ${place.name} dall’agenda`);
      remove.addEventListener('click', () => removeAgendaStop(day, index));
      actions.append(moveUp, moveDown, remove);
      top.append(placeButton, actions);

      const leg = document.createElement('div');
      leg.className = 'agenda-leg';
      const originLabel = document.createElement('span');
      originLabel.textContent = `Da ${previous.name}`;
      const times = document.createElement('strong');
      times.textContent = `${formatDuration(walking.duration)} a piedi · ${formatDuration(taxi.duration)} in taxi`;
      leg.append(originLabel, times);
      item.append(top, leg);
      list.append(item);
      previous = place;
    });

    const walkingReturn = estimateDuration(previous.coords, origins.home.coords, 'walk');
    const taxiReturn = estimateDuration(previous.coords, origins.home.coords, 'taxi');
    walkingTotal += walkingReturn.duration;
    taxiTotal += taxiReturn.duration;
    const returnItem = document.createElement('li');
    returnItem.className = 'agenda-return';
    const returnLabel = document.createElement('span');
    returnLabel.textContent = `Rientro al ${origins.home.name}`;
    const returnTimes = document.createElement('strong');
    returnTimes.textContent = `${formatDuration(walkingReturn.duration)} a piedi · ${formatDuration(taxiReturn.duration)} in taxi`;
    returnItem.append(returnLabel, returnTimes);
    list.append(returnItem);
    summary.textContent = `${placeIds.length} ${placeIds.length === 1 ? 'tappa' : 'tappe'} · ${formatDuration(walkingTotal)} a piedi / ${formatDuration(taxiTotal)} in taxi`;
  });
  updateAgendaMapsLinks();
  renderOverview();
}

function updateAgendaMapsLinks() {
  tripState.agenda.forEach((placeIds, day) => {
    const link = document.getElementById(`agenda-map-${day}`);
    const stops = placeIds.map(id => placeById.get(id)).filter(Boolean);
    link.firstChild.nodeValue = activeMode === 'walk'
      ? 'Apri il percorso a piedi su Google Maps '
      : 'Apri il percorso in taxi su Google Maps ';

    if (!stops.length) {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
      link.setAttribute('aria-label', `Nessuna tappa nel giorno ${day + 1}`);
      link.tabIndex = -1;
      return;
    }

    const coordinates = place => `${place.coords[0]},${place.coords[1]}`;
    const parameters = new URLSearchParams({
      api: '1',
      origin: coordinates(origins.home),
      destination: coordinates(origins.home),
      travelmode: activeMode === 'walk' ? 'walking' : 'driving'
    });
    parameters.set('waypoints', stops.map(coordinates).join('|'));
    link.href = `https://www.google.com/maps/dir/?${parameters.toString()}`;
    link.setAttribute('aria-disabled', 'false');
    link.setAttribute('aria-label', `Apri il percorso del giorno ${day + 1} su Google Maps`);
    link.tabIndex = 0;
  });
}

function addPlaceToAgenda(day) {
  if (!activePlace) {
    showToast('Scegli prima una destinazione sulla mappa.');
    return;
  }
  const placeIds = tripState.agenda[day];
  if (placeIds.includes(activePlace.id)) {
    showToast(`${activePlace.name} è già in questa giornata.`);
    return;
  }
  placeIds.push(activePlace.id);
  saveTripState();
  renderAgenda();
  showToast(`${activePlace.name} aggiunto all’agenda.`);
}

function moveAgendaStop(day, index, direction) {
  const target = index + direction;
  const placeIds = tripState.agenda[day];
  if (target < 0 || target >= placeIds.length) return;
  [placeIds[index], placeIds[target]] = [placeIds[target], placeIds[index]];
  saveTripState();
  renderAgenda();
}

function removeAgendaStop(day, index) {
  tripState.agenda[day].splice(index, 1);
  saveTripState();
  renderAgenda();
}

function renderChecklist() {
  const list = document.getElementById('checklist-items');
  const complete = tripState.checklist.filter(item => item.checked).length;
  document.getElementById('checklist-progress').textContent = `${complete} / ${tripState.checklist.length} fatte`;
  list.replaceChildren();
  tripState.checklist.forEach(item => {
    const row = document.createElement('li');
    row.className = `checklist-item${item.checked ? ' checked' : ''}`;
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = item.checked;
    checkbox.setAttribute('aria-label', item.text);
    checkbox.addEventListener('change', () => {
      item.checked = checkbox.checked;
      saveTripState();
      renderChecklist();
    });
    const text = document.createElement('span');
    text.textContent = item.text;
    const remove = document.createElement('button');
    remove.className = 'checklist-remove';
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', `Rimuovi ${item.text} dalla checklist`);
    remove.addEventListener('click', () => {
      tripState.checklist = tripState.checklist.filter(entry => entry.id !== item.id);
      saveTripState();
      renderChecklist();
    });
    row.append(checkbox, text, remove);
    list.append(row);
  });
  renderOverview();
}

function formatCurrency(amount, currency) {
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency }).format(amount);
}

function renderExpenses() {
  const list = document.getElementById('expense-list');
  const totals = new Map();
  tripState.expenses.forEach(expense => totals.set(expense.currency, (totals.get(expense.currency) || 0) + expense.amount));
  const totalLabel = [...totals.entries()].map(([currency, amount]) => formatCurrency(amount, currency));
  document.getElementById('budget-total').textContent = totalLabel.length ? totalLabel.join(' · ') : formatCurrency(0, 'ALL');
  list.replaceChildren();
  if (!tripState.expenses.length) {
    const empty = document.createElement('li');
    empty.className = 'expense-empty';
    empty.textContent = 'Nessuna spesa inserita. Aggiungi la prima qui sopra.';
    list.append(empty);
    renderOverview();
    return;
  }

  [...tripState.expenses].reverse().forEach(expense => {
    const row = document.createElement('li');
    row.className = 'expense-row';
    const name = document.createElement('span');
    name.className = 'expense-name';
    name.textContent = expense.name;
    const amount = document.createElement('strong');
    amount.className = 'expense-value';
    amount.textContent = formatCurrency(expense.amount, expense.currency);
    const remove = document.createElement('button');
    remove.className = 'expense-remove';
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', `Rimuovi spesa: ${expense.name}`);
    remove.addEventListener('click', () => {
      tripState.expenses = tripState.expenses.filter(entry => entry.id !== expense.id);
      saveTripState();
      renderExpenses();
    });
    row.append(name, amount, remove);
    list.append(row);
  });
  renderOverview();
}

function renderOverview() {
  const stopCount = tripState.agenda.reduce((total, day) => total + day.length, 0);
  const completedTasks = tripState.checklist.filter(item => item.checked).length;
  document.getElementById('overview-dates').textContent = formatOverviewDateRange(
    document.getElementById('arrival-date').value,
    document.getElementById('departure-date').value
  );
  document.getElementById('overview-stop-count').textContent = `${stopCount} ${stopCount === 1 ? 'tappa' : 'tappe'}`;
  document.getElementById('overview-check-progress').textContent = `${completedTasks} / ${tripState.checklist.length} fatte`;
  document.getElementById('overview-budget').textContent = document.getElementById('budget-total').textContent;

  const days = document.getElementById('overview-days');
  days.replaceChildren();
  tripState.agenda.forEach((placeIds, index) => {
    const row = document.createElement('article');
    row.className = 'overview-day-row';
    const number = document.createElement('span');
    number.className = 'overview-day-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const content = document.createElement('div');
    content.className = 'overview-day-content';
    const heading = document.createElement('strong');
    heading.textContent = document.querySelectorAll('.day-date')[index].textContent;
    const route = document.createElement('span');
    route.textContent = placeIds.length
      ? [origins.home.name, ...placeIds.map(id => placeById.get(id)?.name).filter(Boolean), origins.home.name].join(' → ')
      : `${origins.home.name} · giornata libera`;
    const timing = document.createElement('span');
    timing.textContent = document.getElementById(`agenda-summary-${index}`).textContent;
    content.append(heading, route, timing);

    const links = document.createElement('div');
    links.className = 'overview-day-links';
    const mapLink = document.createElement('a');
    mapLink.className = 'overview-map-link';
    mapLink.textContent = 'Maps ↗';
    const agendaMap = document.getElementById(`agenda-map-${index}`);
    if (agendaMap.getAttribute('aria-disabled') === 'true') {
      mapLink.setAttribute('aria-disabled', 'true');
    } else {
      mapLink.href = agendaMap.href;
      mapLink.target = '_blank';
      mapLink.rel = 'noopener noreferrer';
    }
    const editLink = document.createElement('a');
    editLink.className = 'overview-edit-day';
    editLink.href = `#agenda-day-${index}`;
    editLink.textContent = 'Modifica';
    links.append(mapLink, editLink);
    row.append(number, content, links);
    days.append(row);
  });
}

document.querySelectorAll('.category-tab').forEach(button => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll('.category-tab').forEach(tab => {
      const selected = tab === button;
      tab.classList.toggle('active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
    renderPlaces();
  });
});

document.getElementById('place-search').addEventListener('input', renderPlaces);
document.getElementById('walk-mode').addEventListener('click', () => setMode('walk'));
document.getElementById('taxi-mode').addEventListener('click', () => setMode('taxi'));
document.getElementById('arrival-date').addEventListener('change', updateTripDates);
document.getElementById('departure-date').addEventListener('change', updateTripDates);
document.getElementById('add-to-plan').addEventListener('click', () => {
  addPlaceToAgenda(Number(document.getElementById('plan-day-select').value));
});
document.getElementById('checklist-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.getElementById('checklist-input');
  const text = input.value.trim();
  if (!text) return;
  tripState.checklist.push({ id: createId(), text, checked: false });
  saveTripState();
  renderChecklist();
  input.value = '';
  input.focus();
});
document.getElementById('expense-form').addEventListener('submit', event => {
  event.preventDefault();
  const nameInput = document.getElementById('expense-name');
  const amountInput = document.getElementById('expense-amount');
  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  if (!name || !Number.isFinite(amount) || amount <= 0) {
    showToast('Inserisci una descrizione e un importo valido.');
    return;
  }
  tripState.expenses.push({
    id: createId(),
    name,
    amount,
    currency: document.getElementById('expense-currency').value
  });
  saveTripState();
  renderExpenses();
  event.target.reset();
  nameInput.focus();
});
document.getElementById('show-all').addEventListener('click', () => {
  requestNumber += 1;
  if (routeLayer) map.removeLayer(routeLayer);
  routeLayer = null;
  activePlace = null;
  renderPlaces();
  document.getElementById('route-destination-label').textContent = 'Scegli un luogo dalla lista';
  document.getElementById('walk-time-value').textContent = '—';
  document.getElementById('taxi-time-value').textContent = '—';
  document.getElementById('route-distance-value').textContent = 'Seleziona una tappa';
  document.getElementById('route-disclaimer').textContent = 'I tempi sono stime indicative e possono variare in base al traffico e al percorso.';
  const directions = document.getElementById('directions-link');
  directions.removeAttribute('href');
  directions.classList.add('disabled');
  directions.setAttribute('aria-disabled', 'true');
  directions.tabIndex = -1;
  document.getElementById('add-to-plan').disabled = true;
  map.fitBounds(L.latLngBounds([origins.home.coords, ...places.map(place => place.coords)]).pad(.1));
});

document.querySelectorAll('.day-link').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('[data-filter="all"]').click();
    selectPlace(button.dataset.place);
    document.getElementById('planner-title').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

document.getElementById('share-button').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(createShareUrl());
    showToast('Link con date e tappe copiato. Checklist e spese restano personali.');
  } catch {
    showToast('Non riesco a copiare il link. Riprova dal browser con la pagina sicura.');
  }
});

document.getElementById('count-all').textContent = String(places.length);
tripState = loadTripState();
const sharedTrip = readSharedTripSnapshot();
if (sharedTrip) {
  tripState.agenda = sharedTrip.agenda;
  document.getElementById('arrival-date').value = sharedTrip.start;
  document.getElementById('departure-date').value = sharedTrip.end;
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#trip-overview`);
}
renderPlaces();
updateTripDates();
renderAgenda();
renderChecklist();
renderExpenses();
setTimeout(() => map.invalidateSize(), 0);
