"use strict";

const config = window.WIWIS ?? {};
const byId = (id) => document.getElementById(id);

// --- Datos de config.js ---
for (const slot of document.querySelectorAll("[data-config]")) {
  const value = config[slot.dataset.config];
  if (value) {
    slot.textContent = value;
  } else {
    const tag = document.createElement("span");
    tag.className = "pending";
    tag.textContent = "Pendiente";
    slot.replaceChildren(tag);
  }
}

if (config.foto) {
  const image = new Image();
  image.src = config.foto;
  image.alt = "Galletas con chocochip de Wiwis";
  byId("photo").replaceChildren(image);
}

// --- La galleta que se muerde ---
const SVG = "http://www.w3.org/2000/svg";
const BITES = [[282, 178], [276, 258], [214, 304], [138, 292], [106, 222], [138, 150], [198, 214]];
const BITE_RADIUS = 46;
let bitten = 0;

function circle(x, y, r) {
  const el = document.createElementNS(SVG, "circle");
  el.setAttribute("cx", x);
  el.setAttribute("cy", y);
  el.setAttribute("r", r);
  return el;
}

function takeBite([x, y]) {
  const marks = byId("bite-marks");
  marks.append(circle(x, y, BITE_RADIUS));
  // Borde con marcas de dientes.
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * 2 * Math.PI;
    marks.append(circle(x + Math.cos(angle) * 42, y + Math.sin(angle) * 42, 14));
  }
}

function dropCrumbs(x) {
  for (const [dx, y, r] of [[-14, 338, 3.5], [2, 342, 5], [17, 337, 3]]) {
    const crumb = circle(x + dx, y, r);
    crumb.classList.add("crumb");
    byId("crumbs").append(crumb);
  }
}

byId("bite").addEventListener("click", () => {
  if (bitten === BITES.length) {
    bitten = 0;
    byId("bite-marks").replaceChildren();
    byId("crumbs").replaceChildren();
  } else {
    takeBite(BITES[bitten]);
    dropCrumbs(BITES[bitten][0]);
    bitten++;
    // El último mordisco se lleva los restos.
    if (bitten === BITES.length) byId("bite-marks").append(circle(200, 222, 104));
  }
  byId("bite-label").textContent =
    bitten === 0 ? "Dale un mordisco" : bitten === BITES.length ? "Quiero otra" : "Otro mordisco";
});

// --- Pedido por WhatsApp ---
const form = byId("order-form");
const { name, quantity, date, note } = form.elements;
const phone = String(config.whatsapp ?? "").replace(/\D/g, "");

function toDateValue(day) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`;
}

function readableDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("es-PE", {
    weekday: "long", day: "numeric", month: "long",
  }).replace(",", "");
}

function orderMessage() {
  const count = quantity.valueAsNumber || 0;
  const who = name.value.trim();
  const extra = note.value.trim();
  const lines = [
    who ? `Hola, Wiwis. Soy ${who}.` : "Hola, Wiwis.",
    `Quiero pedir ${count} ${count === 1 ? "galleta" : "galletas"} con chocochip` +
      (date.value ? ` para el ${readableDate(date.value)}.` : "."),
  ];
  if (extra) lines.push(extra);
  return lines.join("\n");
}

function refresh() {
  byId("message").textContent = orderMessage();
}

function step(change) {
  const next = (quantity.valueAsNumber || 0) + change;
  quantity.value = Math.min(Number(quantity.max), Math.max(Number(quantity.min), next));
  refresh();
}

date.min = toDateValue(new Date());
byId("less").addEventListener("click", () => step(-1));
byId("more").addEventListener("click", () => step(1));
form.addEventListener("input", refresh);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!phone) return;
  window.location.href = `https://wa.me/${phone}?text=${encodeURIComponent(orderMessage())}`;
});

if (!phone) {
  byId("send").disabled = true;
  const tag = document.createElement("span");
  tag.className = "pending";
  tag.textContent = "Pendiente: número de WhatsApp";
  byId("send-hint").replaceChildren(tag);
}
refresh();
