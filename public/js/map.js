
let map;
let info;
let markers = [];

//show the maps
async function getMap(){
        map = new google.maps.Map(document.getElementById('map'),{
        center: {lat: 40.6782, lng: -73.9442 }, //Broklyn
        zoom: 12,
        mapTypeControl: false,
        streetViewControl: false,
        styles: [
      { featureType: "poi", stylers: [{ visibility: "off" }] },
      { featureType: "transit", stylers: [{ visibility: "off" }] },
    ],
    });

    info = new google.maps.InfoWindow();

    const form = document.querySelector(".filterBar_maps");
    form.addEventListener("change", () => loadPins(form));
    form.addEventListener("submit", (event) => {
    event.preventDefault();
    loadPins(form);
  });

  loadPins(form);
}

async function loadPins(form) {
  // "?category=computers&condition=good", skipping empty selects
  const params = new URLSearchParams();
  for (const [key, value] of new FormData(form)) {
    if (value) params.append(key, value);
  }

  try {
    const res = await fetch("/api/mapPin?" + params.toString());
    if (!res.ok) throw new Error("Server answered " + res.status);
    const spots = await res.json();

    clearPins();
    for (const spot of spots) {
      addPin(spot);
    }
    showEmptyMessage(spots.length === 0);
  } catch (err) {
    console.log("Could not load map spots", err);
  }
}

function addPin(spot) {
  const marker = new google.maps.Marker({
    position: { lat: spot.lat, lng: spot.lng },
    map: map,
    title: spot.name,
    // number of items at this spot, like the "12" and "5" in the design
    label: { text: String(spot.listings.length), color: "#ffffff", fontWeight: "bold" },
  });

  marker.addListener("click", () => {
    const box = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = spot.name;
    box.append(name);

    const list = document.createElement("ul");
    for (const item of spot.listings) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = "/listing/" + item._id;
      link.textContent = item.title;
      li.append(link);
      list.append(li);
    }
    box.append(list);

    info.setContent(box);
    info.open(map, marker);
  });

  markers.push(marker);
}

function clearPins() {
  for (const marker of markers) {
    marker.setMap(null);
  }
  markers = [];
}

function showEmptyMessage(isEmpty) {
  const message = document.querySelector(".mapView_empty");
  if (message) message.hidden = !isEmpty;
}


window.getMap = getMap;