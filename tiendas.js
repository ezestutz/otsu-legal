// Links de las tiendas. Cuando la app salga, pegá el link entre las comillas:
// el botón deja de decir "Próximamente" y pasa a abrir la tienda, acá y en los links de los negocios
// (otsu-app.com/b/...): con el link de Android, un Android sin la app va directo a Google Play.
const TIENDAS = {
  android: "", // ej.: "https://play.google.com/store/apps/details?id=com.otsu.app"
  iphone: "", // ej.: "https://apps.apple.com/ar/app/otsu/id0000000000"
};

for (const boton of document.querySelectorAll("[data-tienda]")) {
  const link = TIENDAS[boton.dataset.tienda];
  if (!link) continue;
  const a = document.createElement("a");
  a.className = boton.className;
  a.href = link;
  a.innerHTML = boton.innerHTML;
  a.querySelector("small").textContent = "Descargala en";
  boton.replaceWith(a);
}

// Si ya está en alguna tienda, el cierre deja de decir que falta poco.
if (TIENDAS.android || TIENDAS.iphone) {
  for (const e of document.querySelectorAll("[data-antes]")) e.hidden = true;
  for (const e of document.querySelectorAll("[data-despues]")) e.hidden = false;
}

// El reloj del cierre marca la hora de quien mira, como el logo adentro de la app.
// (La página de los links de negocios, 404.html, también usa este archivo y no tiene reloj.)
const ahora = new Date();
const minutos = ahora.getMinutes();
document.getElementById("aguja-hora")?.setAttribute("transform", `rotate(${(ahora.getHours() % 12) * 30 + minutos / 2} 100 100)`);
document.getElementById("aguja-minuto")?.setAttribute("transform", `rotate(${minutos * 6} 100 100)`);
