const today = dateKey();
const bookings = read(
  [
    ["Lucas", "Manutenção", "Ana", "09:00", 60, 120],
    ["Marina", "Consultoria", "Rui", "10:30", 45, 80],
    ["Bruno", "Instalação", "Ana", "13:30", 90, 180],
    ["Joana", "Consultoria", "Rui", "16:00", 30, 60],
  ].map(([client, service, person, start, length, price], id) => ({
    client,
    service,
    person,
    start,
    length,
    price,
    id: String(id),
    date: today,
    status: id === 0 ? "Concluído" : "Confirmado",
  })),
);
const norm = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
const minutes = (s) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
const end = (t) => minutes(t.start) + t.length;
const time = (m) =>
  String(Math.floor(m / 60)).padStart(2, "0") +
  ":" +
  String(m % 60).padStart(2, "0");
const dayItems = () =>
  bookings
    .filter(
      (t) =>
        t.date === $("day").value &&
        (!$("filter").value || norm(t.person) === $("filter").value),
    )
    .sort((a, b) => a.start.localeCompare(b.start));
let editing = null;
$("day").value = today;
function render() {
  const people = new Map(bookings.map((t) => [norm(t.person), t.person]));
  const old = $("filter").value;
  $("filter").innerHTML =
    '<option value="">Todos</option>' +
    [...people]
      .map(([k, v]) => '<option value="' + esc(k) + '">' + esc(v) + "</option>")
      .join("");
  if (people.has(old)) $("filter").value = old;
  $("people").innerHTML = [...people.values()]
    .map((p) => "<option>" + esc(p) + "</option>")
    .join("");
  const rows = dayItems(),
    active = rows.filter((t) => t.status !== "Cancelado");
  stats(
    ["Agenda do dia", active.length + " serviços"],
    ["Concluídos", active.filter((t) => t.status === "Concluído").length],
    ["Tempo reservado", active.reduce((n, t) => n + t.length, 0) + " min"],
    ["Valor previsto", money(active.reduce((s, t) => s + t.price, 0))],
  );
  $("date").textContent = new Date(
    $("day").value + "T12:00",
  ).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  $("list").innerHTML =
    rows
      .map(
        (t) =>
          '<div class="line"><div class="row"><strong>' +
          t.start +
          " – " +
          time(end(t)) +
          '</strong><span class="badge">' +
          t.status +
          "</span></div><h3>" +
          esc(t.client) +
          "</h3><p>" +
          esc(t.service + " · " + t.person) +
          " · " +
          money(t.price) +
          '</p><nav data-id="' +
          t.id +
          '">' +
          (t.status === "Confirmado"
            ? "<button>Editar</button><button>Concluir</button><button>Cancelar</button>"
            : "<button>Excluir</button>") +
          "</nav></div>",
      )
      .join("") || "Dia livre para novos atendimentos.";
}
function clearForm() {
  editing = null;
  $("book").reset();
  $("when").value = $("day").value;
  $("title").textContent = "Agendar serviço";
}
function change(date) {
  $("day").value = date || today;
  clearForm();
  render();
}
for (const [id, n] of [
  ["prev", -1],
  ["next", 1],
])
  $(id).onclick = () => {
    const d = new Date($("day").value + "T12:00");
    d.setDate(d.getDate() + n);
    change(dateKey(d));
  };
$("today").onclick = () => change(today);
$("day").onchange = () => change($("day").value);
$("filter").onchange = render;
$("cancel").onclick = clearForm;
$("book").onsubmit = (e) => {
  e.preventDefault();
  const t = {
    id: editing?.id || crypto.randomUUID(),
    status: "Confirmado",
    client: $("client").value.trim(),
    person: $("person").value.trim(),
    service: $("service").value.trim(),
    date: $("when").value,
    start: $("start").value,
    length: +$("length").value,
    price: +$("price").value,
  };
  if (!t.client || !t.person || !t.service)
    return message("Preencha todos os campos.");
  if (end(t) >= 1440)
    return message("O serviço deve terminar antes da meia-noite.");
  if (
    bookings.some(
      (b) =>
        b !== editing &&
        b.status !== "Cancelado" &&
        norm(b.person) === norm(t.person) &&
        b.date === t.date &&
        minutes(b.start) < end(t) &&
        minutes(t.start) < end(b),
    )
  )
    return message("Conflito de horário para esse profissional.");
  if (editing) Object.assign(editing, t);
  else bookings.push(t);
  save(bookings);
  $("filter").value = "";
  change(t.date);
};
$("list").onclick = (e) => {
  if (e.target.tagName !== "BUTTON") return;
  const t = bookings.find((b) => b.id === e.target.parentNode.dataset.id),
    action = e.target.textContent;
  if (action === "Editar") {
    editing = t;
    $("title").textContent = "Reagendar";
    for (const k of ["client", "service", "person", "start", "length", "price"])
      $(k).value = t[k];
    $("when").value = t.date;
    $("client").focus();
    return;
  }
  if (!confirm(action + " este atendimento?")) return;
  if (action === "Excluir") bookings.splice(bookings.indexOf(t), 1);
  else t.status = action === "Concluir" ? "Concluído" : "Cancelado";
  clearForm();
  save(bookings);
  render();
};
$("export").onclick = () => {
  const clean = (s) =>
    s.replace(/[\\,;]/g, (c) => "\\" + c).replace(/[\r\n]/g, " ");
  const rows = dayItems().filter((t) => t.status === "Confirmado");
  if (!rows.length) return message("Sem reservas confirmadas nesta seleção.");
  const stamp =
    new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//AgendaPro//BR"];
  for (const t of rows) {
    const d = t.date.replaceAll("-", "") + "T";
    lines.push(
      "BEGIN:VEVENT",
      "UID:" + t.id + "@agendapro.local",
      "DTSTAMP:" + stamp,
      "DTSTART:" + d + t.start.replace(":", "") + "00",
      "DTEND:" + d + time(end(t)).replace(":", "") + "00",
      "SUMMARY:" + clean(t.service + " · " + t.client + " · " + t.person),
      "END:VEVENT",
    );
  }
  download(
    "AgendaPro.ics",
    [...lines, "END:VCALENDAR", ""].join("\r\n"),
    "text/calendar",
  );
};
clearForm();
render();
