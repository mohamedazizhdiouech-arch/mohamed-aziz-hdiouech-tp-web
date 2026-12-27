const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");
menuButton.addEventListener("click", function () {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navigation.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});
document.getElementById("booking-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("nom").value.trim();
  const date = document.getElementById("date").value;
  const guests = Number(document.getElementById("personnes").value);
  const result = document.getElementById("resultat");
  if (!name || !date || !Number.isInteger(guests) || guests < 1 || guests > 20) {
    result.textContent = "Indiquez un nom, une date et un nombre de personnes entre 1 et 20.";
    return;
  }
  result.textContent = `Réservation de ${name} validée pour ${guests} personne(s), le ${date}. Démonstration locale.`;
});
