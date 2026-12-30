"use strict";
const $ = (id) => document.getElementById(id);
const key = document.title + ".v1";
const fmt = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
const money = (n) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const dateKey = (d = new Date()) =>
  new Date(+d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const esc = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
function read(fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function save(value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    message("Armazenamento indisponível. As alterações duram só nesta página.");
  }
}
let timer;
function message(msg) {
  $("toast").textContent = msg;
  clearTimeout(timer);
  timer = setTimeout(() => ($("toast").textContent = ""), 4500);
}
function download(name, body, type = "text/plain") {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([body], { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
function csv(rows) {
  const cell = (x) => {
    let s = String(x ?? "");
    if (typeof x === "string" && /^\s*[=+@-]/.test(s)) s = "'" + s;
    return '"' + s.replaceAll('"', '""') + '"';
  };
  download(
    document.title + ".csv",
    "\ufeff" + rows.map((r) => r.map(cell).join(";")).join("\r\n"),
    "text/csv",
  );
}
function stats(...pairs) {
  $("stats").innerHTML = pairs
    .map(
      ([k, v]) =>
        "<div><small>" +
        esc(k) +
        "</small><strong>" +
        esc(v) +
        "</strong></div>",
    )
    .join("");
}
function bars(rows) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    rows
      .map(
        ([k, v, label]) =>
          '<div class="bar"><span>' +
          esc(k) +
          '</span><progress aria-label="' +
          esc(k) +
          '" max="' +
          max +
          '" value="' +
          v +
          '"></progress><b>' +
          esc(label) +
          "</b></div>",
      )
      .join("") || "<p>Sem dados neste período.</p>"
  );
}
function plot(el, series) {
  const ctx = el.getContext("2d"),
    w = el.width,
    h = el.height;
  ctx.clearRect(0, 0, w, h);
  for (let i = 1; i <= 5; i++) {
    ctx.fillStyle = "#8198ac33";
    ctx.fillRect(0, (i * h) / 5 - 1, w, 1);
  }
  series.forEach(([values, color]) => {
    ctx.beginPath();
    ctx.lineWidth = 4;
    ctx.strokeStyle = color;
    values.forEach((v, i) =>
      ctx.lineTo(
        (i * w) / Math.max(1, values.length - 1),
        h - 4 - (v * (h - 8)) / 100,
      ),
    );
    ctx.stroke();
  });
}
$("print").onclick = () => window.print();
$("theme").onclick = () => document.body.classList.toggle("night");
