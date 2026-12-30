const today = dateKey(),
  month = today.slice(0, 7),
  data = read({
    goals: {},
    entries: [
      ["Projeto freelance", 180000, "Trabalho"],
      ["Ônibus", -14250, "Transporte"],
      ["Mercado", -39890, "Alimentação"],
      ["Curso", -12000, "Educação"],
      ["Cinema", -4200, "Lazer"],
    ].map(([name, value, category]) => ({
      name,
      value,
      category,
      date: today,
    })),
  });
let editing = null;
$("month").value = month;
const current = () =>
  data.entries
    .filter((e) => e.date.startsWith($("month").value + "-"))
    .sort((a, b) => b.date.localeCompare(a.date));
function list() {
  const q = $("q").value.toLowerCase();
  $("list").innerHTML =
    current()
      .filter((e) => (e.name + " " + e.category).toLowerCase().includes(q))
      .map((e) => {
        const i = data.entries.indexOf(e);
        return (
          '<div class="line row"><div><b>' +
          esc(e.name) +
          "</b><small>" +
          e.date.split("-").reverse().join("/") +
          " · " +
          esc(e.category) +
          '</small></div><span class="badge ' +
          (e.value < 0 ? "warn" : "") +
          '">' +
          money(e.value / 100) +
          '</span><nav><button data-edit="' +
          i +
          '">Editar</button><button data-del="' +
          i +
          '">Excluir</button></nav></div>'
        );
      })
      .join("") || "Nenhum lançamento encontrado.";
}
function render() {
  const rows = current(),
    groups = new Map(),
    goal = data.goals[$("month").value] ?? 50000;
  let income = 0,
    expense = 0;
  for (const e of rows) {
    if (e.value > 0) income += e.value;
    else {
      expense -= e.value;
      groups.set(e.category, (groups.get(e.category) || 0) - e.value);
    }
  }
  const balance = income - expense;
  stats(
    ["Saldo", money(balance / 100)],
    ["Receitas", money(income / 100)],
    ["Despesas", money(expense / 100)],
    ["Lançamentos", rows.length],
  );
  $("chart").innerHTML = bars(
    [...groups]
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => [k, v, money(v / 100)]),
  );
  $("goal").value = goal / 100;
  $("progress").value = Math.max(0, (balance / goal) * 100);
  $("status").textContent =
    balance >= goal
      ? "Meta atingida."
      : "Faltam " + money((goal - balance) / 100) + " para a meta.";
  list();
}
function clearForm() {
  editing = null;
  $("entry").reset();
  $("when").value =
    $("month").value === month ? today : $("month").value + "-01";
  $("title").textContent = "Novo lançamento";
}
$("month").onchange = () => {
  if (!$("month").value) $("month").value = month;
  clearForm();
  render();
};
$("cancel").onclick = clearForm;
$("q").oninput = list;
$("goalForm").onsubmit = (e) => {
  e.preventDefault();
  data.goals[$("month").value] = Math.round($("goal").value * 100);
  save(data);
  render();
};
$("entry").onsubmit = (e) => {
  e.preventDefault();
  const item = {
    name: $("name").value.trim(),
    value:
      Math.round($("amount").value * 100) * ($("kind").selectedIndex ? 1 : -1),
    category: $("category").value.trim(),
    date: $("when").value,
  };
  if (!item.name || !item.category)
    return message("Preencha descrição e categoria.");
  if (editing) Object.assign(editing, item);
  else data.entries.push(item);
  $("month").value = item.date.slice(0, 7);
  $("q").value = "";
  save(data);
  clearForm();
  render();
};
$("list").onclick = (e) => {
  const { edit, del } = e.target.dataset;
  if (edit != null) {
    editing = data.entries[edit];
    $("title").textContent = "Editar lançamento";
    $("name").value = editing.name;
    $("category").value = editing.category;
    $("when").value = editing.date;
    $("amount").value = Math.abs(editing.value) / 100;
    $("kind").selectedIndex = +(editing.value > 0);
    $("name").focus();
  }
  if (del != null && confirm("Excluir lançamento?")) {
    data.entries.splice(del, 1);
    save(data);
    clearForm();
    render();
  }
};
$("clear").onclick = () => {
  if (confirm("Remover os lançamentos e a meta do mês selecionado?")) {
    data.entries = data.entries.filter(
      (e) => !e.date.startsWith($("month").value + "-"),
    );
    delete data.goals[$("month").value];
    save(data);
    clearForm();
    render();
  }
};
$("export").onclick = () =>
  csv([
    ["Data", "Descrição", "Categoria", "Valor R$"],
    ...current().map((e) => [e.date, e.name, e.category, e.value / 100]),
  ]);
clearForm();
render();
