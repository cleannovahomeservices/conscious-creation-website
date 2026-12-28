/* Conscious Creation: shared behaviour */
(function () {
  // The menu gets a cream background once the page is scrolled.
  var top = document.getElementById("top");
  if (top) {
    var f = function () { top.classList.toggle("solid", window.scrollY > 60); };
    window.addEventListener("scroll", f, { passive: true });
    f();
  }
  var CC = window.CC || {};

  // The letter section on the home page appears once letters can be received.
  var letter = document.getElementById("letter");
  if (letter && CC.letters) letter.hidden = false;

  // Contact form
  var form = document.querySelector(".contact-form");
  if (!form) return;
  var es = document.documentElement.lang === "es";
  var say = document.getElementById("form-status");
  var button = form.querySelector("button");
  var mail = "constantincranz@gmail.com";
  form.addEventListener("submit", function (e) {
    if (!CC.contact) {
      say.textContent = es
        ? "Tu programa de correo debería abrirse ahora. Si no se abre, escribe a " + mail + "."
        : "Your mail program should open now. If it doesn't, write to " + mail + ".";
      return;
    }
    e.preventDefault();
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    data._subject = (es ? "Contacto: " : "Contact: ") + data.name;
    data.language = es ? "Spanish" : "English";
    button.disabled = true;
    say.textContent = es ? "Enviando…" : "Sending…";
    fetch(CC.contact, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    }).then(function (r) {
      if (!r.ok) throw 0;
      form.reset();
      say.textContent = es
        ? "Gracias. Tu carta llegó."
        : "Thank you. Your letter has arrived.";
    }).catch(function () {
      say.textContent = es
        ? "No se pudo enviar. Tus palabras siguen aquí. Inténtalo de nuevo o escribe a " + mail + "."
        : "It couldn't be sent. Your words are still here. Try again, or write to " + mail + ".";
    }).then(function () { button.disabled = false; });
  });
})();
