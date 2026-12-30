const data = read({
  items: [
    ["1001", "Mouse óptico", "Ponto Tech", 35, 6, 14],
    ["1002", "Teclado USB", "Ponto Tech", 69, 5, 3],
    ["1003", "Cabo HDMI", "Conecta", 22, 10, 25],
    ["1004", "SSD 480 GB", "Byte Minas", 220, 4, 2],
  ].map(([code, name, supplier, price, min, qty]) => ({
    code,
    name,
    supplier,
    price,
    min,
    qty,
  })),
  log: [],
});
let editing;
function barcode() {
  const code = $("product").value;
  if (!code) {
    $("barcode").textContent = "Sem produto";
    return;
  }
  // Code 39. Nove elementos por caractere, começando por uma barra.
  const patterns = [
    "nnnwwnwnn",
    "wnnwnnnnw",
    "nnwwnnnnw",
    "wnwwnnnnn",
    "nnnwwnnnw",
    "wnnwwnnnn",
    "nnwwwnnnn",
    "nnnwnnwnw",
    "wnnwnnwnn",
    "nnwwnnwnn",
    "nwnnwnwnn",
  ];
  let x = 12,
    bars = "";
  for (const c of "*" + code + "*") {
    const widths = patterns[c === "*" ? 10 : Number(c)];
    for (let i = 0; i < 9; i++) {
      const w = widths[i] === "w" ? 3 : 1;
      if (i % 2 === 0)
        bars += '<rect x="' + x + '" width="' + w + '" height="35"/>';
      x += w;
    }
    x++;
  }
  $("barcode").innerHTML =
    '<svg viewBox="0 0 ' +
    (x + 12) +
    ' 35" width="100%" height="54">' +
    bars +
    "</svg><div>" +
    esc(code) +
    "</div>";
}
function list() {
  const q = $("search").value.toLowerCase().trim();
  $("list").innerHTML =
    data.items
      .filter(
        (p) =>
          (!$("low").checked || p.qty <= p.min) &&
          [p.name, p.supplier, p.code].join(" ").toLowerCase().includes(q),
      )
      .map(
        (p) =>
          '<div class="line row"><div><strong>' +
          esc(p.name) +
          "</strong><small>" +
          esc(p.code + " · " + p.supplier) +
          " · " +
          money(p.price) +
          "</small><small>Mínimo " +
          p.min +
          '</small></div><span class="badge ' +
          (p.qty <= p.min ? "warn" : "") +
          '">' +
          p.qty +
          " un." +
          (p.qty <= p.min ? " · Repor" : "") +
          '</span><nav><button data-pick="' +
          p.code +
          '">Selecionar</button><button data-edit="' +
          p.code +
          '">Editar</button></nav></div>',
      )
      .join("") || "Nenhum produto encontrado.";
}
function render(code = $("product").value) {
  stats(
    ["Valor total", money(data.items.reduce((s, p) => s + p.qty * p.price, 0))],
    ["Produtos", data.items.length],
    ["Para repor", data.items.filter((p) => p.qty <= p.min).length],
    ["Fornecedores", new Set(data.items.map((p) => p.supplier)).size],
  );
  $("product").innerHTML = data.items
    .map(
      (p) =>
        '<option value="' +
        p.code +
        '">' +
        esc(p.name) +
        " · " +
        p.qty +
        "</option>",
    )
    .join("");
  if (code) $("product").value = code;
  $("recent").innerHTML =
    data.log
      .slice(0, 5)
      .map(
        (m) =>
          '<div class="line">' +
          esc(m[1]) +
          " · " +
          (m[2] > 0 ? "+" : "") +
          m[2] +
          " un.<small>" +
          m[0] +
          "</small></div>",
      )
      .join("") || "Nenhum movimento.";
  list();
  barcode();
}
function edit(p) {
  editing = p;
  $("add").reset();
  $("code").disabled = !!p;
  if (p)
    for (const k of ["code", "name", "supplier", "price", "min"])
      $(k).value = p[k];
  $("code").setCustomValidity("");
  $("dialog").showModal();
}
$("new").onclick = () => edit(null);
$("cancel").onclick = () => $("dialog").close();
$("code").oninput = () => $("code").setCustomValidity("");
$("add").onsubmit = (e) => {
  e.preventDefault();
  const code = $("code").value;
  if (!editing && data.items.some((p) => p.code === code)) {
    $("code").setCustomValidity("Código já cadastrado.");
    $("code").reportValidity();
    return;
  }
  const p = editing || { code, qty: 0 };
  Object.assign(p, {
    name: $("name").value.trim(),
    supplier: $("supplier").value.trim(),
    price: +$("price").value,
    min: +$("min").value,
  });
  if (!editing) data.items.push(p);
  $("dialog").close();
  $("search").value = "";
  $("low").checked = false;
  save(data);
  render(code);
};
$("list").onclick = (e) => {
  const { pick, edit: id } = e.target.dataset;
  if (pick) {
    $("product").value = pick;
    barcode();
    $("amount").focus();
  }
  if (id) edit(data.items.find((p) => p.code === id));
};
$("move").onsubmit = (e) => {
  e.preventDefault();
  const p = data.items.find((p) => p.code === $("product").value),
    delta = Number($("amount").value) * ($("type").selectedIndex ? -1 : 1);
  if (!p || p.qty + delta < 0) return message("Saldo insuficiente.");
  p.qty += delta;
  data.log.unshift([new Date().toLocaleString("pt-BR"), p.code, delta, p.qty]);
  save(data);
  render();
  message("Movimento registrado.");
};
$("product").onchange = barcode;
$("search").oninput = list;
$("low").onchange = list;
$("search").onkeydown = (e) => {
  if (
    e.key === "Enter" &&
    data.items.some((p) => p.code === e.target.value.trim())
  ) {
    $("product").value = e.target.value.trim();
    barcode();
    $("amount").focus();
  }
};
$("csv").onclick = () =>
  csv([
    ["Código", "Produto", "Fornecedor", "Custo", "Mínimo", "Quantidade"],
    ...data.items.map((p) => [
      p.code,
      p.name,
      p.supplier,
      p.price,
      p.min,
      p.qty,
    ]),
  ]);
$("moves").onclick = () =>
  csv([["Data", "Código", "Movimento", "Saldo"], ...data.log]);
$("empty").onclick = () => {
  if (confirm("Apagar todos os produtos e movimentos deste navegador?")) {
    data.items = [];
    data.log = [];
    save(data);
    render();
  }
};
render();
