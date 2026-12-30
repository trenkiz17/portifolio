const live =
  location.pathname === "/monitor" && location.hostname === "127.0.0.1";
const labels = ["CPU", "Memória", "Disco"];
let paused = false,
  history = [],
  busy = false;
if (live) {
  $("source").textContent = "Coleta local";
  $("scenario").hidden = true;
  $("help").textContent =
    "Leitura local a cada dois segundos. O relatório fica neste navegador.";
}
async function update() {
  if (paused || busy) return;
  busy = true;
  try {
    let v;
    if (live) {
      const r = await fetch("/amostra", { cache: "no-store" });
      if (!r.ok) throw Error();
      const data = await r.json();
      v = data.usage;
      $("help").textContent =
        data.system +
        " · " +
        data.ram +
        " GiB de RAM · " +
        data.disk +
        " GiB de disco";
    } else {
      const load = $("load").selectedIndex;
      v = [
        (load === 1 ? 90 : 18) + Math.random() * 10,
        (load === 2 ? 93 : 51) + Math.random() * 4,
        64.1,
      ];
    }
    if (paused) return;
    history.push([
      new Date().toLocaleTimeString("pt-BR"),
      ...v.map((x) => +x.toFixed(1)),
    ]);
    if (history.length > 1800) history.shift();
    const peaks = labels.map((_, i) =>
      Math.max(...history.map((r) => r[i + 1])),
    );
    stats(...labels.map((l, i) => [l, fmt(history.at(-1)[i + 1]) + "%"]), [
      "Amostras",
      history.length,
    ]);
    $("bars").innerHTML = labels
      .map(
        (l, i) =>
          '<div class="bar">' +
          l +
          '<progress aria-label="' +
          l +
          '" max="100" value="' +
          v[i] +
          '"></progress><b>' +
          fmt(v[i]) +
          "%</b></div>",
      )
      .join("");
    $("peaks").innerHTML = labels
      .map(
        (l, i) =>
          '<div class="line row">Pico · ' +
          l +
          "<b>" +
          fmt(peaks[i]) +
          "%</b></div>",
      )
      .join("");
    $("notice").textContent = v.some((x) => x >= 90)
      ? "Uso acima de 90% · " + labels.filter((_, i) => v[i] >= 90).join(", ")
      : "Todas as leituras abaixo de 90%.";
    plot(
      $("graph"),
      ["#4e9fff", "#45d3ad", "#ffad56"].map((c, i) => [
        history.slice(-60).map((r) => r[i + 1]),
        c,
      ]),
    );
  } catch {
    $("notice").textContent =
      "Coleta interrompida. Verifique o servidor local.";
  } finally {
    busy = false;
  }
}
$("pause").onclick = () => {
  paused = !paused;
  $("pause").textContent = paused ? "Retomar" : "Pausar";
  update();
};
$("csv").onclick = () => csv([["Horário", ...labels], ...history]);
$("load").onchange = update;
if (!live) for (let i = 0; i < 30; i++) update();
update();
setInterval(update, 2000);
