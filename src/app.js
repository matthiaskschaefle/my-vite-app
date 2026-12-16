// ─── Third-party libraries: a map with Leaflet ───────────────────────────────

// STEP 7: import Leaflet (default import) from 'leaflet'
import Leaflet from 'leaflet';
// STEP 7: import Leaflet's CSS file: 'leaflet/dist/leaflet.css'
import 'leaflet/dist/leaflet.css';
console.log(Leaflet);
// STEP 7: replace the line above with console.log(Leaflet) and check the browser console


// ─── The map ─────────────────────────────────────────────────────────────────

// STEP 8: create a constant WBS with the coordinates [52.457131, 13.54007]
const WBS = [52.457131, 13.54007];
const HomeTown = [-21.24, -43.78];

// STEP 8: create the map inside the div#map with Leaflet.map('map'),
//         then .setView(WBS, 13) to center it with zoom 13
const map = Leaflet.map('map').setView(WBS, 13);
// STEP 8: create markerIcon with Leaflet.icon({ iconUrl, iconAnchor })
//         iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png'
//         iconAnchor: [10, 20]
//         (bundlers often lose Leaflet's default icon, so we point to a web URL)
const markerIcon = Leaflet.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconAnchor: [10, 20],
});

// STEP 8: add one marker at WBS: Leaflet.marker(position, { icon }).addTo(map)

// STEP 8: add the tile layer (the map images) with Leaflet.tileLayer(url, options).addTo(map)
//         url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
//         options: maxZoom 19 and an attribution text for OpenStreetMap
Leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors',
}).addTo(map);

// ─── Your locations ──────────────────────────────────────────────────────────

// STEP 9: create an array myLocations with at least 4 objects.
//         Each object: name (string), location ([lat, lng]), description (string)
const myLocations = [
    { name: 'WBS', location: WBS, description: 'My school location' },
    { name: 'HomeTown', location: HomeTown, description: 'My home town location' },
    { name: "Ibitipoca", location: [-21.7119445, -43.9029841], description: 'My favorite waterfall location' },
    { name: "Igreja de São José", location: [-21.2241084, -43.7658533], description: 'The church me and my wife got married' },
    { name: "New German Home", location: [52.41, 13.55], description: 'The house we got in 2026' },
];

// STEP 10: loop through myLocations with forEach and, for each one,
//          create a marker with the same icon, .bindPopup(description) and .addTo(map)
myLocations.forEach(place => {
    Leaflet.marker(place.location, { icon: markerIcon })
    .bindPopup(place.description)
    .addTo(map);
});

// STEP 11: make the map show every marker:
//          build the bounds with Leaflet.latLngBounds( array of all locations )
//          (tip: myLocations.map(...) returns only the coordinates)
//          then call map.fitBounds(bounds)
const bounds = myLocations.map(place => place.location);
map.fitBounds(Leaflet.latLngBounds(bounds));
