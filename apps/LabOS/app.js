const names = ["Notas", "Arquivos", "Cálculo", "Tarefas"],
  icons = ["✎", "▤", "±", "✓"];
let layer = 1,
  editing = null;
const data = read({
  files: [
    {
      name: "Boas-vindas",
      text: "Sua mesa virtual está pronta.\n\nArraste a barra superior para mover uma janela. Use a barra inferior para alternar entre os aplicativos.\n\nNotas e tarefas ficam salvas neste navegador.",
    },
  ],
  tasks: [],
});
function focusWindow(w) {
  w.hidden = false;
  w.style.zIndex = ++layer;
  document
    .querySelectorAll("#tasks button")
    .forEach((b) =>
      b.classList.toggle("active", b.id === "task" + w.dataset.i),
    );
}
function minimize(w) {
  w.hidden = true;
  $("task" + w.dataset.i).classList.remove("active");
}
function drag(w, bar) {
  bar.onpointerdown = (e) => {
    if (
      e.target.closest("button") ||
      w.classList.contains("max") ||
      innerWidth <= 670
    )
      return;
    const dx = e.clientX - w.offsetLeft,
      dy = e.clientY - w.offsetTop;
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = (v) => {
      w.style.left =
        Math.max(
          0,
          Math.min(v.clientX - dx, $("desktop").clientWidth - w.offsetWidth),
        ) + "px";
      w.style.top =
        Math.max(
          0,
          Math.min(
            v.clientY - dy,
            $("desktop").clientHeight - w.offsetHeight - 60,
          ),
        ) + "px";
    };
    bar.onlostpointercapture = () => (bar.onpointermove = null);
  };
}
function openApp(i) {
  if ($("window" + i)) {
    focusWindow($("window" + i));
    return;
  }
  const w = document.createElement("div");
  w.className = "win";
  w.id = "window" + i;
  w.dataset.i = i;
  w.setAttribute("role", "region");
  w.setAttribute("aria-label", names[i]);
  w.style.left = 15 + i * 4 + "%";
  w.style.top = 6 + i * 4 + "%";
  w.innerHTML =
    '<div class="titlebar"><b>' +
    names[i] +
    '</b><button aria-label="Minimizar">−</button><button aria-label="Maximizar ou restaurar">□</button><button aria-label="Fechar">×</button></div><div class="content"></div>';
  $("windows").append(w);
  const task = document.createElement("button");
  task.textContent = names[i];
  task.id = "task" + i;
  $("tasks").append(task);
  task.onclick = () =>
    task.classList.contains("active") ? minimize(w) : focusWindow(w);
  w.onpointerdown = () => focusWindow(w);
  const [min, max, close] = w.querySelectorAll("button");
  min.onclick = () => minimize(w);
  max.onclick = () => w.classList.toggle("max");
  close.onclick = () => {
    if (i === 0 && !canLeave()) return;
    task.remove();
    w.remove();
    if (!i) editing = null;
  };
  drag(w, w.firstChild);
  focusWindow(w);
  [notes, files, calculator, tasks][i](w.lastChild);
}
function canLeave() {
  return (
    !$("note") ||
    ($("note").value === (editing?.text || "") &&
      $("filename").value === (editing?.name || "")) ||
    confirm("Descartar alterações não salvas?")
  );
}
function loadNote(file) {
  if (!canLeave()) return;
  openApp(0);
  editing = file;
  $("filename").value = file?.name || "";
  $("note").value = file?.text || "";
  $("note").focus();
}
function notes(area) {
  area.innerHTML =
    '<label>Título<input id="filename" maxlength="60"></label><label>Texto<textarea id="note" maxlength="50000"></textarea></label><nav><button id="store" class="primary">Salvar</button><button id="new">Nova</button><button id="txt">Baixar TXT</button></nav>';
  $("store").onclick = () => {
    const name = $("filename").value.trim();
    if (!name || data.files.some((f) => f !== editing && f.name === name))
      return message("Escolha um título único.");
    if (!editing) {
      editing = {};
      data.files.push(editing);
    }
    editing.name = name;
    editing.text = $("note").value;
    $("filename").value = name;
    save(data);
    refreshFiles();
    message("Nota salva.");
  };
  $("new").onclick = () => loadNote(null);
  $("txt").onclick = () =>
    download(
      ($("filename").value.replace(/[^a-z0-9_-]/gi, "_") || "nota") + ".txt",
      $("note").value,
    );
}
function refreshFiles() {
  if (!$("files")) return;
  $("files").innerHTML =
    data.files
      .map(
        (f, i) =>
          '<div class="line row"><button data-open="' +
          i +
          '">' +
          esc(f.name) +
          '</button><button data-del="' +
          i +
          '">Excluir</button></div>',
      )
      .join("") || "Nenhuma nota salva.";
}
function files(area) {
  area.innerHTML = '<p>Documentos locais</p><div id="files"></div>';
  refreshFiles();
  $("files").onclick = (e) => {
    const { open, del } = e.target.dataset;
    if (open != null) loadNote(data.files[open]);
    if (del != null && confirm("Excluir esta nota?")) {
      if (editing === data.files[del]) editing = null;
      data.files.splice(del, 1);
      save(data);
      refreshFiles();
    }
  };
}
function calculator(area) {
  area.innerHTML =
    '<input id="display" readonly aria-label="Resultado" value="0"><div id="keys"></div>';
  let prev,
    op,
    fresh = true;
  const screen = $("display");
  for (const k of [
    "7",
    "8",
    "9",
    "÷",
    "4",
    "5",
    "6",
    "×",
    "1",
    "2",
    "3",
    "−",
    "0",
    ".",
    "=",
    "+",
    "C",
  ]) {
    const b = document.createElement("button");
    b.textContent = k;
    $("keys").append(b);
    b.onclick = () => {
      if (k === "C") {
        screen.value = "0";
        fresh = true;
        op = null;
        return;
      }
      if (/[0-9.]/.test(k)) {
        if (fresh) {
          screen.value = "0";
          fresh = false;
        }
        if (k === "." && screen.value.includes(".")) return;
        if (screen.value.length < 14)
          screen.value =
            (screen.value === "0" && k !== "." ? "" : screen.value) + k;
        return;
      }
      if (!Number.isFinite(+screen.value)) return;
      if (op && !fresh) {
        const v = +screen.value;
        const r = {
          "+": prev + v,
          "−": prev - v,
          "×": prev * v,
          "÷": prev / v,
        }[op];
        screen.value = Number.isFinite(r) ? String(+r.toPrecision(12)) : "Erro";
        if (!Number.isFinite(r)) {
          fresh = true;
          op = null;
          return;
        }
      }
      prev = +screen.value;
      fresh = true;
      op = k === "=" ? null : k;
    };
  }
}
function tasks(area) {
  area.innerHTML =
    '<form><label>Nova tarefa<input id="todo" maxlength="120" required></label><button class="primary">Adicionar</button></form><div id="todos"></div>';
  function render() {
    save(data);
    $("todos").innerHTML = data.tasks
      .map(
        (t, i) =>
          '<div class="line row"><label><input type="checkbox" data-id="' +
          i +
          '" ' +
          (t.done ? "checked" : "") +
          "> " +
          esc(t.text) +
          '</label><button data-del="' +
          i +
          '">Excluir</button></div>',
      )
      .join("");
  }
  area.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    data.tasks.push({ text: $("todo").value, done: false });
    $("todo").value = "";
    render();
  };
  $("todos").onchange = (e) => {
    data.tasks[e.target.dataset.id].done = e.target.checked;
    render();
  };
  $("todos").onclick = (e) => {
    if (e.target.dataset.del != null) {
      data.tasks.splice(e.target.dataset.del, 1);
      render();
    }
  };
  render();
}
names.forEach((name, i) => {
  const b = document.createElement("button");
  b.innerHTML = "<span>" + icons[i] + "</span>" + name;
  b.onclick = () => openApp(i);
  $("launch").append(b);
});
$("show").onclick = () => document.querySelectorAll(".win").forEach(minimize);
function clock() {
  $("clock").textContent = new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
clock();
setInterval(clock, 10000);
loadNote(data.files[0] || null);
