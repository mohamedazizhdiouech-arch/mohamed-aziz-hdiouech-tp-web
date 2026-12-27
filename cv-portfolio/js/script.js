const themeButton = document.getElementById("theme");
themeButton.addEventListener("click", function () {
  const dark = document.body.classList.toggle("dark");
  themeButton.textContent = dark ? "Mode clair" : "Mode sombre";
  themeButton.setAttribute("aria-pressed", String(dark));
});

document.getElementById("top").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("contact-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("nom").value.trim();
  const email = document.getElementById("email");
  const message = document.getElementById("message").value.trim();
  const result = document.getElementById("form-result");
  if (!name || !email.value.trim() || !email.validity.valid || !message) {
    result.textContent = "Remplissez tous les champs avec un e-mail valide.";
    return;
  }
  result.textContent = "Message validé. Ce formulaire de démonstration ne l’envoie pas.";
});
