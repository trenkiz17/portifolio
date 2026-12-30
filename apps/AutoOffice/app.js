let output = [];
function parse(text, sep) {
  const records = [];
  let row = [],
    cell = "",
    quoted = false,
    end = false;
  text = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  if (!text.endsWith("\n")) text += "\n";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch !== '"') cell += ch;
      else if (text[i + 1] === '"') {
        cell += '"';
        i++;
      } else {
        quoted = false;
        end = true;
      }
    } else if (ch === sep || ch === "\n") {
      row.push(cell);
      cell = "";
      end = false;
      if (row.length > 250) throw Error("Limite de 250 colunas.");
      if (ch === "\n") {
        records.push(row);
        row = [];
        if (records.length > 50001) throw Error("Limite de 50 mil linhas.");
      }
    } else if (end) throw Error("Confira os caracteres após as aspas.");
    else if (ch === '"' && !cell) quoted = true;
    else cell += ch;
  }
  if (quoted) throw Error("Há aspas sem fechamento.");
  return records;
}
function reset() {
  output = [];
  $("save").disabled = true;
  $("out").textContent = "Processe a entrada para atualizar a prévia.";
  $("stats").replaceChildren();
}
function processSheet() {
  reset();
  try {
    let records = parse(
      $("raw").value,
      $("sep").value === "tab" ? "\t" : $("sep").value,
    );
    if ($("trim").checked) records = records.map((r) => r.map((x) => x.trim()));
    const header = records.shift(),
      seen = new Set();
    if (!header.some((x) => x)) throw Error("Informe um cabeçalho.");
    const result = records.filter((row, i) => {
      if (row.every((x) => !x.trim())) {
        if ($("blank").checked) return false;
        row.length = 0;
        row.push(...header.map(() => ""));
      }
      if (row.length !== header.length)
        throw Error("Número de colunas diferente no registro " + (i + 2));
      const k = JSON.stringify(row);
      if ($("dedup").checked && seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    if ($("sort").checked)
      result.sort((a, b) =>
        a[0].localeCompare(b[0], "pt-BR", { numeric: true }),
      );
    output = [header, ...result];
    stats(
      ["Entrada", records.length],
      ["Saída", result.length],
      ["Removidas", records.length - result.length],
      ["Colunas", header.length],
    );
    $("out").innerHTML =
      "<table>" +
      output
        .slice(0, 31)
        .map(
          (r, i) =>
            "<tr>" +
            r
              .map((v) =>
                i ? "<td>" + esc(v) + "</td>" : "<th>" + esc(v) + "</th>",
              )
              .join("") +
            "</tr>",
        )
        .join("") +
      "</table>";
    $("save").disabled = false;
  } catch (e) {
    $("out").textContent = e.message;
  }
}
$("example").onclick = () => {
  $("sep").value = ";";
  $("raw").value =
    'Equipe;Atividade;Horas\n TI ;Inventário;4\nTI;Inventário;4\n\nSuporte;Atendimento;6\nDados;"Relatórios; gráficos";3';
  processSheet();
};
$("file").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  reset();
  if (f.size > 2000000) return message("Selecione um arquivo menor.");
  $("raw").value = await f.text();
  processSheet();
};
$("save").onclick = () => csv(output);
$("clear").onclick = () => {
  $("file").value = "";
  $("raw").value = "";
  reset();
};
document
  .querySelectorAll("input:not([type=file]),textarea,select")
  .forEach((e) => (e.oninput = reset));
$("run").onclick = processSheet;
$("example").click();
