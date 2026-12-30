const data = read({
  rate: 0.92,
  goal: 160,
  items: [
    ["Computador", 250, 6, 22, 1],
    ["Iluminação LED", 10, 5, 30, 8],
    ["Chuveiro", 5500, 0.4, 30, 1],
    ["Ventilador", 100, 8, 30, 2],
  ].map(([name, watts, hours, days, qty]) => ({
    name,
    watts,
    hours,
    days,
    qty,
  })),
});
const kwh = (p) => (p.watts * p.hours * p.qty * p.days) / 1000;
let editing = null;
$("rate").value = data.rate;
$("goal").value = data.goal;
function render() {
  const total = data.items.reduce((s, p) => s + kwh(p), 0),
    cut = +$("reduce").value;
  stats(
    ["Custo mensal", money(total * data.rate)],
    ["Consumo", fmt(total) + " kWh"],
    ["Meta utilizada", fmt((100 * total) / data.goal) + "%"],
    ["Aparelhos", data.items.reduce((s, p) => s + p.qty, 0)],
  );
  $("bars").innerHTML = bars(
    data.items
      .map((p) => [p.name, kwh(p), fmt(kwh(p)) + " kWh"])
      .sort((a, b) => b[1] - a[1]),
  );
  $("percent").textContent = cut + "% de redução";
  $("savings").textContent =
    "Economia de " + money((total * data.rate * cut) / 100);
  $("projection").textContent =
    "Novo consumo de " +
    fmt(total * (1 - cut / 100)) +
    " kWh · " +
    (total * (1 - cut / 100) <= data.goal ? "Dentro da meta" : "Acima da meta");
  $("list").innerHTML =
    data.items
      .map(
        (p, i) =>
          '<div class="line row"><div><b>' +
          esc(p.name) +
          "</b><small>" +
          p.qty +
          " × " +
          p.watts +
          " W · " +
          fmt(p.hours) +
          " h/dia · " +
          p.days +
          " dias</small></div><b>" +
          money(kwh(p) * data.rate) +
          '</b><nav><button data-edit="' +
          i +
          '">Editar</button><button data-del="' +
          i +
          '">Excluir</button></nav></div>',
      )
      .join("") || "Cadastre um aparelho.";
}
$("config").onsubmit = (e) => {
  e.preventDefault();
  data.rate = +$("rate").value;
  data.goal = +$("goal").value;
  save(data);
  render();
};
$("reduce").oninput = render;
$("add").onreset = () => {
  editing = null;
  $("title").textContent = "Novo aparelho";
};
$("list").onclick = (e) => {
  const { edit, del } = e.target.dataset;
  if (edit != null) {
    editing = data.items[edit];
    for (const k in editing) $(k).value = editing[k];
    $("title").textContent = "Editar aparelho";
    $("name").focus();
  }
  if (del != null && confirm("Excluir aparelho?")) {
    data.items.splice(del, 1);
    $("add").reset();
    save(data);
    render();
  }
};
$("add").onsubmit = (e) => {
  e.preventDefault();
  const p = editing || {};
  Object.assign(p, {
    name: $("name").value,
    watts: +$("watts").value,
    hours: +$("hours").value,
    days: +$("days").value,
    qty: +$("qty").value,
  });
  if (!editing) data.items.push(p);
  $("add").reset();
  save(data);
  render();
  message("Aparelho salvo.");
};
$("export").onclick = () =>
  csv([
    ["Aparelho", "W", "Horas", "Dias", "Unidades", "kWh", "R$"],
    ...data.items.map((p) => [
      p.name,
      p.watts,
      p.hours,
      p.days,
      p.qty,
      kwh(p),
      kwh(p) * data.rate,
    ]),
  ]);
render();
