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
// Map tiles from OpenStreetMap (free, no API key)
Leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap contributors",
}).addTo(map);

// ─── Your locations ──────────────────────────────────────────────────────────

// STEP 9: create an array myLocations with at least 4 objects.
//         Each object: name (string), location ([lat, lng]), description (string)
const myLocations = [
    {
        name: "WBS Coding School",
        location: [52.457131, 13.54007],
        description: "My school location",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kaisersteg_Berlin_2012_a.jpg?width=400",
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
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Berlin_Stadtpark_Steglitz_lub_2023-03-01_img02.jpg?width=400",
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
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/St-Martin-Kirche-Maerkisches-Viertel-Berlin-Reinickendorf-07-2017.jpg?width=400",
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
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wiener_Schnitzel,_Aachen.jpg?width=400",
    },
    {
        name: "New German Home",
        location: [52.41, 13.55],
        description: "The house we got in 2026",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Johannisthal_Melli-Beese-Stra%C3%9Fe.JPG?width=400",
        credit: {
            author: "Fridolin freudenfett",
            license: "CC BY-SA 4.0",
            page: "https://commons.wikimedia.org/wiki/File:Johannisthal_Melli-Beese-Stra%C3%9Fe.JPG",
        },
    },
];

// STEP 10: loop through myLocations with forEach and, for each one,
//          create a marker with the same icon, .bindPopup(description) and .addTo(map)
myLocations.forEach((place) => {
    // Photo only for places that have one
    const imageHtml = place.image
      ? `<img src="${place.image}" alt="${place.name}" class="mb-2 aspect-video w-full rounded-lg object-cover" />`
      : "";
  
    // Credit line only for photos whose licence asks for it
    const creditHtml = place.credit
      ? `<a href="${place.credit.page}" target="_blank" rel="noopener" class="mt-1 block text-xs text-stone-400">Photo: ${place.credit.author}, ${place.credit.license}</a>`
      : "";
  
    const popupHtml = `
      ${imageHtml}
      <strong class="font-display text-lg">${place.name}</strong>
      <p class="!m-0 text-sm text-stone-600">${place.description}</p>
      ${creditHtml}
    `;
  
    Leaflet.marker(place.location, { icon: markerIcon })
      .bindPopup(popupHtml, { maxWidth: 260 })
      .addTo(map);
  });

// STEP 11: make the map show every marker:
//          build the bounds with Leaflet.latLngBounds( array of all locations )
//          (tip: myLocations.map(...) returns only the coordinates)
//          then call map.fitBounds(bounds)
const bounds = myLocations.map(place => place.location);
map.fitBounds(Leaflet.latLngBounds(bounds));
