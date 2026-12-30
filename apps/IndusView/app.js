let a = 680,
  b = 420,
  pumping = true,
  paused = false,
  temp = 28,
  events = [],
  history = [],
  active = "",
  step = 0;
function tick() {
  const fault = $("fault").selectedIndex,
    manual = $("auto").selectedIndex === 1;
  if (!manual) {
    if (b > 790 || a < 90) pumping = false;
    else if (b < 450 && a > 220) pumping = true;
  }
  let flow =
    pumping && fault !== 1 && temp < 75 ? Math.min(a, 1000 - b, 19) : 0;
  const out = Math.min(
    b,
    Number($("valve").value) * 0.18 + (fault === 2 ? 25 : 0),
  );
  a = Math.min(1000, a - flow + (a < 900 ? 11 : 0));
  b += flow - out;
  temp += ((fault === 3 ? 96 : flow ? 43 : 25) - temp) * 0.12;
  const pressure = flow * 0.12 + b * 0.0009;
  history.push([step++, a, b, flow, temp, pressure]);
  if (history.length > 3600) history.shift();
  const alarm = [
    ["", "Bomba indisponível", "Perda de água", "Aquecimento simulado"][fault],
    b < 120 ? "Nível baixo" : b > 900 ? "Nível alto" : "",
    temp > 74 ? "Temperatura alta" : "",
  ]
    .filter(Boolean)
    .join(" · ");
  if (active !== alarm) {
    active = alarm;
    events.unshift({ time: step, msg: alarm || "Normalizado", ack: !alarm });
    events.length = Math.min(50, events.length);
  }
  stats(
    ["TK-01", fmt(Math.round(a)) + " L"],
    ["Vazão", fmt(flow) + " L/s"],
    ["Pressão", fmt(pressure) + " bar"],
    ["Temperatura", fmt(temp) + " °C"],
  );
  for (const [id, v] of [
    ["a", a],
    ["b", b],
  ]) {
    $(id).setAttribute("y", 194 - v * 0.168);
    $(id).setAttribute("height", v * 0.168);
    $(id + "v").textContent = Math.round(v / 10) + "%";
  }
  $("stream").style.opacity = flow ? 1 : 0;
  $("motor").style.fill = flow ? "#58e4cb" : "#8198ac";
  $("mode").textContent = flow ? "Transferindo" : "Sem fluxo";
  $("pump").textContent = pumping ? "Desligar bomba" : "Ligar bomba";
  plot(
    $("plot"),
    [
      [1, "#45d3ad"],
      [2, "#4e9ffe"],
    ].map(([i, c]) => [history.slice(-90).map((r) => r[i] / 10), c]),
  );
  renderAlarms();
}
function renderAlarms() {
  $("alarms").innerHTML =
    events
      .slice(0, 6)
      .map(
        (e) =>
          '<div class="line"><small>Ciclo ' +
          e.time +
          " · " +
          (e.ack ? "Registrado" : "Pendente") +
          "</small>" +
          e.msg +
          "</div>",
      )
      .join("") || "Nenhum alarme.";
}
function lock() {
  const watch = $("role").selectedIndex === 1;
  for (const id of ["controls", "pause", "reset", "ack"])
    $(id).disabled = watch;
  $("pump").disabled = !$("auto").selectedIndex;
}
$("role").onchange = $("auto").onchange = lock;
$("valve").oninput = () => ($("percent").textContent = $("valve").value + "%");
$("valve").oninput();
$("pump").onclick = () => {
  pumping = !pumping;
  $("pump").textContent = pumping ? "Desligar bomba" : "Ligar bomba";
};
$("ack").onclick = () => {
  events.forEach((e) => (e.ack = true));
  renderAlarms();
};
$("pause").onclick = () => {
  paused = !paused;
  $("pause").textContent = paused ? "Retomar" : "Pausar";
};
$("reset").onclick = () => {
  if (confirm("Reiniciar a simulação e limpar o histórico desta sessão?"))
    location.reload();
};
$("log").onclick = () =>
  csv([
    ["Ciclo", "TK01 L", "TK02 L", "L/s", "°C", "bar"],
    ...history.map((r) => r.map((n) => +n.toFixed(2))),
  ]);
lock();
tick();
setInterval(() => {
  if (!paused) tick();
}, 1000);
