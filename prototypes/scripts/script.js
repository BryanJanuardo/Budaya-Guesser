function confirmChoice() {
  if (!pin || !choiceFeature) return;
  console.log(pin)
  console.log(choiceFeature)
}

function resetPin() {
  if (pin) map.removeLayer(pin);
  pin = null;
}

function resetMapToCenter() {
  resetPin();
  $('#selected-province').text('');
  initMap()
}