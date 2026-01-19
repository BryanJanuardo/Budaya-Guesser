let geoLayer = null;

function initMap() {
  let bounds = geoLayer.getBounds();
  bounds = bounds.pad(0.1);
  console.log(bounds)
  map.setMaxBounds(bounds);
  map.fitBounds(bounds, {
    padding: [20, 20]
  });
}

function selectProvince(e, feature) {
  const pos = e.latlng
  if (pin) map.removeLayer(pin);
  pin = L.marker([pos.lat, pos.lng], {
    icon: pinIcon
  }).addTo(map);
  $('#selected-province').text(feature.properties.name);
  console.log(pin)
  choiceFeature = feature
  pin._icon.classList.add('pin-marker');
}

map = L.map("map", {
  zoomControl: false,
  attributionControl: false
});

fetch("./id.json")
  .then(response => response.json())
  .then(geojsonData => {

    geoLayer = L.geoJSON(geojsonData, {
      style: {
        color: "green",
        weight: 2,
        fillColor: "#F39C12",
        fillOpacity: 0.2
      },
      onEachFeature: (feature, layer) => {
        layer.on("click", (e) => {
          selectProvince(e, feature)
        });
      }
    }).addTo(map);

    map.setMinZoom(5);
    map.setMaxZoom(12);
    initMap();
  })
  .catch(error => console.error(error));