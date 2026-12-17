let map;
//container when click the pin 
let info 
// List all the pins currently in the map
let markers = [];

// builds map centered on Brooklyn
function getMap(){
        map = new google.maps.Map(document.getElementById('map'),{
        center: {lat: 40.6782, lng: -73.9442 }, //Brooklyn
        zoom: 12,
        mapTypeControl: false,
        streetViewControl: false,
        //hidden the points of interest public transportation, businesses etc
        styles: [
      { featureType: "poi", stylers: [{ visibility: "off" }] },
      { featureType: "transit", stylers: [{ visibility: "off" }] },
    ],
    });
    // shows the container when you click a pin and hides Google's default x to customize
    info = new google.maps.InfoWindow({ headerDisabled: true });;
    //filters
    const form = document.querySelector(".filterBar_maps");
    //load every time that the user change the select
    form.addEventListener("change", () => loadPins(form));
    form.addEventListener("submit", (event) => {
    // avoid to load the page
    event.preventDefault();
    loadPins(form);

  });
  
  //load all the pin
  loadPins(form);
}
//armamos los filtros
async function loadPins(form) {
  //we create an obj to have all the filters ?category=""&condition=""&
  const params = new URLSearchParams();
  //read all the fields from the form
  for (const [key, value] of new FormData(form)) {
    if (value) params.append(key, value);
  }
  //get from the server the filters
  try {
    const res = await fetch("/api/mapPin?" + params.toString());
    if (!res.ok) throw new Error("Server answered " + res.status);
    const spots = await res.json();

    clearPins();
    for (const spot of spots) {
      addPin(spot);
    }
    //zoom in if the maps find coincidences with what
    if (spots.length === 1) {
      // One pin: center on it with a neighborhood-level zoom
      map.setCenter({ lat: spots[0].lat, lng: spots[0].lng });
      map.setZoom(15);
    } else if (spots.length > 1) {
      // Several pins: fit them all on screen
      const bounds = new google.maps.LatLngBounds();
      for (const spot of spots) {
        bounds.extend({ lat: spot.lat, lng: spot.lng });
      }
      //create an empty rectangule with the pins inside 
      map.fitBounds(bounds);
    }
    showEmptyMessage(spots.length === 0);
  } catch (err) {
    console.log("Could not load map spots", err);
  }
}
//draw the pin
function addPin(pin) {
  const marker = new google.maps.Marker({
    position: { lat: pin.lat, lng: pin.lng },
    map: map,
    title: pin.name,
    label: { text: String(pin.listings.length), color: "#ffffff", fontWeight: "bold" },
    icon: {
      path: google.maps.SymbolPath.CIRCLE, 
      scale: 14,                          
      fillColor: "#6b2c18",     //used random color          
      fillOpacity: 1,
      strokeColor: "#ffffff",             
      strokeWeight: 2,
    },
  });
  
  
  //click in the pin
  marker.addListener("click", () => {
    const box = document.createElement("div");
    box.className = "mapInfo";

    //  customize close button
    const close = helper("button", "mapInfo_close", "✕");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    close.addEventListener("click", () => info.close());
    box.append(close);

    // One card per item at this pin
    for (const item of pin.listings) {
      box.append(infoPinCard(item));
    }

    info.setContent(box);
    info.open(map, marker);
  });


  //save the pin so we can clean after
  markers.push(marker);
}
//creaste an element with a class and text in one line
function helper(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}

function infoPinCard(item) {
  const card = helper("article", "mapCard");

  //photo + info
  const top = helper("div", "mapCard_top");

  if (item.img) {
    const img = helper("img", "mapCard_image");
    img.src = item.img;
    img.alt = item.title;
    top.append(img);
  } else {
    top.append(helper("div", "mapCard_image mapCard_image--empty")); // gray box for needs posts
  }

  const body = helper("div", "mapCard_body");
  body.append(helper("h3", "mapCard_title", item.title));

  // condition and category 
  const tags = helper("div", "mapCard_tags");
  tags.append(helper("span", "mapCard_tag", capitalize(item.condition)));
  tags.append(helper("span", "mapCard_tag", capitalize(item.category)));
  body.append(tags);

  // Date posted
  const date = new Date(item.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  body.append(helper("p", "mapCard_date", "Posted " + date));

  top.append(body);

  // ======Button to go the a single item========= 
  const button = helper("a", "mapCard_button", "View listing");
  button.href = "/listings/" + item._id;

  card.append(top, button);
  return card;
}

function capitalize(text) {
  return text ? text[0].toUpperCase() + text.slice(1) : "";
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

//script the google to find by their name 
window.getMap = getMap;