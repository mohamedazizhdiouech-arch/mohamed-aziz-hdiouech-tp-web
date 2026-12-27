const units = {
  length: [
    { name: "Mètre (m)", factor: 1 },
    { name: "Kilomètre (km)", factor: 1000 },
    { name: "Centimètre (cm)", factor: 0.01 }
  ],
  mass: [
    { name: "Kilogramme (kg)", factor: 1 },
    { name: "Gramme (g)", factor: 0.001 },
    { name: "Tonne (t)", factor: 1000 }
  ],
  temperature: [
    { name: "Celsius (°C)" },
    { name: "Fahrenheit (°F)" },
    { name: "Kelvin (K)" }
  ]
};
const category = document.getElementById("category");
const value = document.getElementById("value");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");
const error = document.getElementById("error");

function loadUnits() {
  from.textContent = "";
  to.textContent = "";
  units[category.value].forEach(function (unit, index) {
    const first = document.createElement("option");
    first.value = String(index);
    first.textContent = unit.name;
    const second = first.cloneNode(true);
    from.appendChild(first);
    to.appendChild(second);
  });
  to.selectedIndex = 1;
  convert();
}

function toCelsius(number, index) {
  if (index === 1) return (number - 32) * 5 / 9;
  if (index === 2) return number - 273.15;
  return number;
}
function fromCelsius(number, index) {
  if (index === 1) return number * 9 / 5 + 32;
  if (index === 2) return number + 273.15;
  return number;
}
function convert() {
  result.textContent = "";
  error.textContent = "";
  const number = Number(value.value);
  if (!value.value.trim() || !Number.isFinite(number)) {
    error.textContent = "Saisissez une valeur numérique valide.";
    return;
  }
  const start = Number(from.value);
  const end = Number(to.value);
  let converted;
  if (category.value === "temperature") {
    const celsius = toCelsius(number, start);
    if (celsius < -273.15) {
      error.textContent = "La température est inférieure au zéro absolu.";
      return;
    }
    converted = fromCelsius(celsius, end);
  } else {
    const group = units[category.value];
    converted = number * group[start].factor / group[end].factor;
  }
  if (!Number.isFinite(converted)) {
    error.textContent = "Cette valeur est trop grande.";
    return;
  }
  result.textContent = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 4 }).format(converted)
    + " · " + units[category.value][end].name;
}
category.addEventListener("change", loadUnits);
value.addEventListener("input", convert);
from.addEventListener("change", convert);
to.addEventListener("change", convert);
document.getElementById("swap").addEventListener("click", function () {
  const previous = from.value;
  from.value = to.value;
  to.value = previous;
  convert();
});
loadUnits();
