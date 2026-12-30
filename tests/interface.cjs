const { JSDOM } = require("jsdom"),
  fs = require("fs"),
  assert = require("node:assert/strict");
const root = new JSDOM(fs.readFileSync("index.html", "utf8"), {
  url: "https://trenkiz17.github.io/portifolio/",
  runScripts: "outside-only",
});
const w = root.window,
  d = w.document,
  $ = (x) => d.querySelector(x);
assert.equal(d.querySelectorAll("main > section").length, 6);
assert.equal(d.querySelectorAll(".skill-group").length, 4);
w.eval(fs.readFileSync("script.js", "utf8"));
for (const e of d.querySelectorAll('a[href^="#"]'))
  assert.ok(d.getElementById(e.hash.slice(1)));
for (const [k, n] of Object.entries({ web: 5, logic: 4, data: 4, support: 2, all: 15 })) {
  $('[data-filter="' + k + '"]').click();
  assert.equal(d.querySelectorAll(".work:not([hidden])").length, n);
}
const search = $("#project-query");
function typeSearch(value) {
  search.value = value;
  search.dispatchEvent(new w.Event("input"));
}
typeSearch("chamadoti flask");
assert.equal(d.querySelectorAll(".work:not([hidden])").length, 1);
assert.equal($(".work:not([hidden]) .work-actions a").hash, "#ChamadoTI");
$('[data-filter="logic"]').click();
assert.match($("#project-count").textContent, /Nenhum/);
$("#reset-projects").click();
assert.equal(d.querySelectorAll(".work:not([hidden])").length, 15);
assert.match($('[data-i18n="edu1Desc"]').textContent, /estágio obrigatório/);
$("#menu-toggle").click();
assert.equal(d.activeElement, $("nav a"));
d.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape" }));
assert.equal(d.activeElement, $("#menu-toggle"));
$("#lang-toggle").click();
assert.equal(d.documentElement.lang, "en");
assert.match($('[data-i18n="edu1Desc"]').textContent, /mandatory internship/);
assert.equal(d.querySelectorAll('a[href^="apps/"]').length, 8);
assert.match($('[data-i18n="app0"]').textContent, /virtual plant/);
assert.equal($(".work-actions a").textContent, "Open demo ↗");
$("#theme-toggle").click();
assert.equal(d.documentElement.dataset.theme, "light");
$("#lang-toggle").click();
assert.equal(d.documentElement.lang, "pt-BR");
assert.equal(d.querySelectorAll(".work-actions a").length, 30);
assert.equal(
  $('a[href^="mailto:"]').href.slice(7),
  $("#copy-email").dataset.email,
);
assert.equal($("#main-nav .mobile-contact").hash, "#contato");
assert.ok(!d.body.textContent.includes("undefined"));
console.log(
  "OK: filtros, teclado, idioma, tema, âncoras, contato e links de projeto",
);
