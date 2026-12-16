// STEP 7: import Leaflet, the styles and the photos
import Leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './styles.css';
import kaisersteg from './photos/kaisersteg.jpg';
import stadtpark from './photos/stadtpark.jpg';
import kirche from './photos/kirche.jpg';
import schnitzel from './photos/schnitzel.jpg';
import berlin from './photos/berlin.jpg';

// STEP 8: create the map and add the OpenStreetMap tiles
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const map = Leaflet.map('map', {
    zoomControl: false,
    zoomSnap: 0.01,
    zoomDelta: 0.5,
    zoomAnimation: !reducedMotion,
    fadeAnimation: !reducedMotion,
});

Leaflet.control.zoom({ position: 'bottomleft' }).addTo(map);
Leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
}).addTo(map);

// STEP 9: my favourite locations
const myLocations = [
    {
        name: "WBS Coding School",
        location: [52.457131, 13.54007],
        description: "My school location",
        image: kaisersteg,
        credit: {
            author: "E-W",
            license: "CC BY-SA 3.0",
            page: "https://commons.wikimedia.org/wiki/File:Kaisersteg_Berlin_2012_a.jpg",
        },
    },
    {
        name: "Stadtpark Steglitz",
        location: [52.448284, 13.3340184],
        description: "My favourite park in Berlin",
        image: stadtpark,
        credit: {
            author: "Lukas Beck",
            license: "CC BY-SA 4.0",
            page: "https://commons.wikimedia.org/wiki/File:Berlin_Stadtpark_Steglitz_lub_2023-03-01_img02.jpg",
        },
    },
    {
        name: "St.-Martin-Kirche",
        location: [52.5974271, 13.3527925],
        description: "Our church in Berlin",
        image: kirche,
        credit: {
            author: "Gunnar Klack",
            license: "CC BY-SA 4.0",
            page: "https://commons.wikimedia.org/wiki/File:St-Martin-Kirche-Maerkisches-Viertel-Berlin-Reinickendorf-07-2017.jpg",
        },
    },
    {
        name: "Scheers Schnitzel",
        location: [52.5028152, 13.4473839],
        description: "The best schnitzel in Berlin",
        // CC0 photo: no credit needed
        image: schnitzel,
    },
    {
        name: "Home",
        location: [52.41, 13.55],
        description: "Somewhere in Berlin",
        image: berlin,
        credit: {
            author: "H.Helmlechner",
            license: "CC BY-SA 4.0",
            page: "https://commons.wikimedia.org/wiki/File:Berlin_Skyline_Fernsehturm_02.jpg",
        },
    },
];

// STEP 10: use the same photo for the marker and the popup
myLocations.forEach((place) => {
    const imageHtml = place.image
      ? `<img src="${place.image}" alt="${place.name}" class="object-cover">`
      : "";

    // A divIcon lets us use HTML instead of the default blue marker.
    const markerIcon = Leaflet.divIcon({
        className: 'photo-marker',
        iconSize: [20, 20],
        html: `<div class="print">${imageHtml}<span>${place.name}</span></div>
               <span class="pin"></span>`,
    });

    // Credit line only for photos whose licence asks for it
    const creditHtml = place.credit
      ? `<a href="${place.credit.page}" target="_blank" rel="noopener noreferrer"
            class="mx-1 text-xs underline">Photo: ${place.credit.author}, ${place.credit.license}</a>`
      : "";

    const popupHtml = `
      <article>
        ${imageHtml}
        <h2 class="mx-1 mt-3 font-display text-3xl tracking-tight">${place.name}</h2>
        <p class="!mx-1 !my-2 text-sm">${place.description}</p>
        ${creditHtml}
      </article>
    `;

    const marker = Leaflet.marker(place.location, { icon: markerIcon, riseOnHover: true })
      .bindPopup(popupHtml, { maxWidth: 300, className: "detail", autoPan: false })
      .addTo(map);

    // Two quick taps on photos should not zoom the map.
    marker.on('dblclick', Leaflet.DomEvent.stopPropagation);
    marker.on('add', () => marker.getElement().setAttribute('aria-label', place.name));
    marker.on('popupopen', () => marker.getElement().setAttribute('aria-expanded', 'true'));
    marker.on('popupclose', () => marker.getElement().setAttribute('aria-expanded', 'false'));
});

// STEP 11: show every marker, leaving space for the title and photos
const bounds = myLocations.map(place => place.location);
const container = document.getElementById('map');
let startZoom;

// Keep the title behind the photos when the map is dragged.
const title = document.querySelector('header');
map.getPane('mapPane').append(title);
map.on('move', () => Leaflet.DomUtil.setPosition(title, map.containerPointToLayerPoint([0, 0])));

function showLocations() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const portrait = width < height * 1.15;

    map.fitBounds(Leaflet.latLngBounds(bounds), {
        paddingTopLeft: portrait ? [width * 0.16, height * 0.31] : [width * 0.4, height * 0.085],
        paddingBottomRight: portrait ? [width * 0.16, height * 0.2] : [width * 0.075, height * 0.21],
        animate: false,
    });
    startZoom = map.getZoom();
    container.classList.remove('compact');
}

showLocations();
map.on('resize', showLocations);
map.on('zoomend', () => {
    // When the photos get too close together, keep just the pins.
    container.classList.toggle('compact', map.getZoom() < startZoom - 0.1);
});

// Keep the full photo on screen without moving the map.
map.on('popupopen', (event) => {
    const popup = event.popup;
    const point = map.latLngToContainerPoint(popup.getLatLng());
    const width = popup.getElement().offsetWidth;
    const height = popup.getElement().offsetHeight;
    const left = Math.max(12, Math.min(point.x - width / 2, window.innerWidth - width - 12));
    const bottomSpace = left < 150 ? 82 : 28; // leave room for the zoom buttons
    const top = Math.max(12, Math.min(point.y - height / 2, window.innerHeight - height - bottomSpace));
    popup.options.offset = [left + width / 2 - point.x, top + height - point.y];
    popup.update();
});

map.on('dragstart zoomstart resize', () => map.closePopup());
container.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') map.closePopup();
    if (event.key === ' ' && event.target.classList.contains('photo-marker')) {
        event.preventDefault();
        event.target.click();
    }
});
