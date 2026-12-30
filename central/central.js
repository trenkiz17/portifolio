"use strict";
const projects = [
  [
    "ChamadoTI",
    "Suporte",
    "Registre um problema e acompanhe o trabalho da equipe de TI até a solução.",
    [
      "Na prévia, escreva “Mouse sem funcionar” e selecione Alta.",
      "Clique em Abrir chamado. Encontre o novo cartão na coluna Aberto.",
      "Clique em Atender e depois em Resolver. Confira o histórico.",
    ],
    "O cartão chega a Resolvido e o número de pendências diminui. Esta prévia é simplificada.",
    "O sistema completo usa Flask e SQLite. O solicitante relata o problema, o técnico registra o atendimento e o administrador gerencia usuários. O SLA é o prazo para resolver cada chamado.",
    'Instale o Python 3.11 ou superior. No Windows, abra <code>ChamadoTI/iniciar.bat</code>. Quando o servidor iniciar, acesse <a href="http://127.0.0.1:5000" target="_blank" rel="noopener">127.0.0.1:5000</a>. Crie o administrador e deixe os exemplos marcados. Mantenha o terminal aberto. Para encerrar, use Ctrl+C.',
  ],
  [
    "IndusView",
    "Automação",
    "Observe como a água passa de um tanque virtual para outro e o que acontece quando uma bomba falha.",
    [
      "Compare os níveis do TK-01 e do TK-02. Mantenha o perfil Operador.",
      "Em Cenário, escolha Falha na bomba. Aguarde um ciclo e observe a vazão.",
      "Clique em Reconhecer nos alarmes. Volte o cenário para Normal e consulte as tendências.",
    ],
    "A vazão cai a zero durante a falha. Reconhecer registra que você viu o alarme. A causa continua até você mudar o cenário.",
    "O simulador atualiza o volume de cada tanque pelo balanço entre entradas e saídas. O controle automático usa limites diferentes para ligar e desligar a bomba. Todos os valores são simulados.",
  ],
  [
    "PC-Doctor",
    "Suporte",
    "Acompanhe o uso de processador, memória RAM e espaço em disco. A prévia usa números simulados.",
    [
      "Em Carga simulada, escolha CPU intensa.",
      "Veja o gráfico azul e o alerta de uso elevado.",
      "Clique em Pausar e depois em Baixar CSV para consultar as leituras.",
    ],
    "O pico da CPU aparece no resumo. Essa prévia não mede seu aparelho.",
    "Na versão local, a biblioteca psutil mede os recursos do computador. O Flask entrega os valores para a tela. Um pico isolado não identifica a causa de uma lentidão.",
    'Com Python 3.11 ou superior e o inicializador py no Windows, abra <code>PC-Doctor/iniciar.bat</code>. Se o navegador não abrir, acesse <a href="http://127.0.0.1:5071/monitor" target="_blank" rel="noopener">127.0.0.1:5071/monitor</a>. Para encerrar, use Ctrl+C no terminal.',
  ],
  [
    "StockFlow",
    "Gestão",
    "Controle quantas unidades de cada produto entram, saem e precisam de reposição.",
    [
      "Digite 1001 na busca e pressione Enter para selecionar o mouse de exemplo.",
      "Escolha Saída, informe 2 unidades e clique em Confirmar.",
      "Veja o saldo e o histórico. Tente retirar uma quantidade maior do que o saldo.",
    ],
    "Se o saldo inicial era 14, ele passa para 12. Uma retirada maior do que o estoque é recusada.",
    "O código identifica o produto. Cada movimentação altera o saldo e cria um registro. Quando o saldo atinge o mínimo, o item entra na lista de reposição.",
  ],
  [
    "AgendaPro",
    "Gestão",
    "Organize reservas e evite marcar dois clientes no mesmo horário com a mesma pessoa.",
    [
      "Clique em Hoje e confira o atendimento das 9h de Ana nos exemplos.",
      "Preencha cliente e serviço fictícios. Use Ana, hoje, 09:20 e 30 minutos. Clique em Salvar.",
      "Troque para 10:00, salve e clique em Exportar dia.",
    ],
    "Com a agenda inicial, o primeiro horário conflita e o segundo fica livre. O arquivo .ics leva as reservas confirmadas para um calendário.",
    "O sistema compara os intervalos de tempo de cada profissional. Se uma reserva termina às 10h, outra pode começar exatamente às 10h.",
  ],
  [
    "EnergyTrack",
    "Automação",
    "Estime o consumo de aparelhos e compare o efeito de reduzir o tempo de uso.",
    [
      "Anote o consumo atual. Em Novo aparelho, digite “Exemplo”, potência 1000 e 1 hora por dia.",
      "Use 30 dias e 1 unidade. Clique em Salvar aparelho.",
      "Mova o controle de redução para 20% e confira a projeção.",
    ],
    "O consumo aumenta 30 kWh. A redução simulada se aplica a todos os aparelhos. A tarifa inicial é fictícia.",
    "A potência em watts vezes as horas, os dias e a quantidade, dividida por mil, resulta em kWh. O custo estimado é o consumo multiplicado pela tarifa.",
  ],
  [
    "AutoOffice",
    "Automação",
    "Limpe dados repetidos de uma planilha e baixe uma cópia organizada.",
    [
      "Clique em Usar exemplo e observe a linha repetida e a linha vazia.",
      "Mantenha as três primeiras regras marcadas e clique em Processar planilha.",
      "Compare as contagens e clique em Baixar CSV.",
    ],
    "No exemplo, cinco linhas viram três registros. O arquivo original fica intacto.",
    "O programa interpreta campos entre aspas antes de tratar espaços e duplicatas. O utilitário Python adicional cria cópias de arquivos separadas por extensão.",
    "A limpeza de CSV funciona diretamente no navegador. Para organizar arquivos com Python, abra a pasta AutoOffice no terminal. Crie uma pasta chamada entrada com arquivos de teste. Execute <code>python organizar.py entrada saida</code> para ver a prévia. Se estiver correta, use <code>python organizar.py entrada saida --copiar</code>. A pasta saida deve ser nova.",
  ],
  [
    "FinControl",
    "Gestão",
    "Registre entradas e saídas de dinheiro e acompanhe o saldo do mês.",
    [
      "Observe o saldo inicial. Selecione Despesa e preencha “Curso” no valor de 100.",
      "Escolha a categoria Educação, confira a data e clique em Salvar.",
      "Veja o saldo e o gráfico. Exclua o lançamento de teste para desfazer.",
    ],
    "O saldo cai R$ 100 e retorna ao valor inicial depois da exclusão.",
    "Os valores são armazenados em centavos. O programa agrupa as despesas por categoria e compara o saldo do mês com a meta de economia.",
  ],
  [
    "LabOS",
    "Interfaces",
    "Use um desktop virtual com janelas, notas, tarefas e calculadora.",
    [
      "Na janela Notas, clique em Nova. Escreva um título e um texto e clique em Salvar.",
      "Clique em Mesa e abra Arquivos. Clique no título para reabrir a nota.",
      "Volte à Mesa, abra Cálculo e digite 7 × 3 =.",
    ],
    "A nota aparece nos arquivos virtuais e o cálculo dá 21. O desktop não altera os arquivos do computador.",
    "Cada aplicativo tem uma janela. A interface controla a posição e a ordem das janelas, e as notas e tarefas ficam no armazenamento local do navegador.",
  ],
];
const $ = (id) => document.getElementById(id);
const offline = location.protocol === "file:";
const base = "https://github.com/trenkiz17/";
if (offline) $("back").href = "https://trenkiz17.github.io/portifolio/";
const app = (n) =>
  n === "ChamadoTI"
    ? "chamados.html"
    : (offline ? "../" : "../apps/") + n + "/index.html";
const title = (n) => n.replace("-", " ");
let done = new Set();
try {
  done = new Set(
    JSON.parse(localStorage.getItem("lb.guias.v1") || "[]").filter((n) =>
      projects.some((p) => p[0] === n),
    ),
  );
} catch {}
let filter = "Todos";
function remember() {
  try {
    localStorage.setItem("lb.guias.v1", JSON.stringify([...done]));
  } catch {}
}
function cards() {
  $("count").textContent = done.size + " / " + projects.length;
  $("progress").value = done.size;
  $("cards").replaceChildren();
  for (const [n, topic, purpose] of projects) {
    if (filter !== "Todos" && filter !== topic) continue;
    const article = document.createElement("article");
    const image =
      (offline
        ? "../" + n + "/"
        : "https://raw.githubusercontent.com/trenkiz17/" + n + "/main/") +
      (n === "ChamadoTI" ? "docs/painel.png" : "painel.webp");
    article.innerHTML =
      '<img alt="" src="' +
      image +
      '"><div><small>' +
      topic +
      (done.has(n) ? " · ✓ Concluído" : "") +
      "</small><h2>" +
      title(n) +
      "</h2><p>" +
      purpose +
      '</p><div class="links"><a class="primary" href="#' +
      n +
      '">Abrir com guia →</a><a href="' +
      app(n) +
      '" target="_blank" rel="noopener">Só a tela ↗</a></div></div>';
    $("cards").append(article);
  }
}
for (const category of ["Todos", ...new Set(projects.map((p) => p[1]))]) {
  const b = document.createElement("button");
  b.textContent = category;
  b.setAttribute("aria-pressed", String(category === filter));
  b.onclick = () => {
    filter = category;
    for (const item of $("filters").children)
      item.setAttribute("aria-pressed", String(item === b));
    cards();
  };
  $("filters").append(b);
}
function hideGuide(hidden) {
  $("guide").hidden = hidden;
  $("guide").parentElement.classList.toggle("wide", hidden);
  $("toggle").textContent = hidden ? "Mostrar guia" : "Ocultar guia";
}
$("toggle").onclick = () => hideGuide(!$("guide").hidden);
$("reset").onclick = () => {
  if (
    confirm(
      "Zerar só os guias concluídos? Os dados dos projetos serão mantidos.",
    )
  ) {
    done.clear();
    remember();
    cards();
  }
};
function route() {
  const project = projects.find((p) => p[0] === location.hash.slice(1));
  $("screen").replaceChildren();
  $("home").hidden = !!project;
  $("room").hidden = !project;
  if (!project) {
    cards();
    document.title = "Central de Projetos · Leonardo Barbosa";
    return;
  }
  const [n, topic, purpose, steps, result, pitch, install] = project;
  document.title = title(n) + " · Guia de uso";
  hideGuide(false);
  $("topic").textContent = topic;
  $("title").textContent = title(n);
  $("purpose").textContent = purpose;
  $("steps").replaceChildren(
    ...steps.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }),
  );
  $("result").textContent = result;
  $("pitch").textContent = pitch;
  $("install").innerHTML =
    "<p>" +
    (install ||
      "Extraia o ZIP e abra o arquivo <code>index.html</code> na pasta " +
        n +
        ". Nenhuma instalação é necessária.") +
    "</p>";
  $("source").href = base + n;
  $("zip").href = base + n + "/archive/refs/heads/main.zip";
  document.querySelectorAll("details").forEach((d) => (d.open = false));
  function refresh() {
    $("done").textContent = done.has(n)
      ? "✓ Concluído · Desmarcar"
      : "Marcar como concluído";
  }
  refresh();
  $("done").onclick = () => {
    if (done.has(n)) done.delete(n);
    else done.add(n);
    remember();
    refresh();
  };
  $("full").href = app(n);
  const frame = document.createElement("iframe");
  frame.src = app(n);
  frame.title = title(n) + " · demonstração";
  $("screen").append(frame);
  $("guide").scrollTop = 0;
  window.scrollTo(0, 0);
  $("title").focus({ preventScroll: true });
}
window.onhashchange = route;
route();
