(() => {
  "use strict";

  const root = document.documentElement;
  const themeButton = document.getElementById("theme-toggle");
  const languageButton = document.getElementById("lang-toggle");
  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  const copyButton = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  let toastTimer;

  // Portfolio translations: PT and EN for every visible text field.
  const translations = {
    pt: {
      support: "Suporte",
      localSetup: "Testar prévia ↗",
      app0: "Opere uma planta virtual, provoque uma falha na bomba e acompanhe o nível dos tanques.",
      app1: "Abra um chamado na prévia e acompanhe a solução. A versão local inclui inventário, prazos e perfis de acesso.",
      app2: "Explore a prévia simulada ou baixe o monitor para medir CPU, memória e disco localmente.",
      app3: "Abra janelas, salve notas e alterne entre os aplicativos do desktop virtual.",
      app4: "Registre movimentações por código de barras e veja quais produtos precisam de reposição.",
      app5: "Compare o consumo mensal dos aparelhos e simule uma redução no tempo de uso.",
      app6: "Remova duplicatas de um CSV no navegador ou organize cópias por extensão com Python.",
      app7: "Agende serviços, detecte conflitos por profissional e exporte compromissos para o calendário.",
      app8: "Registre receitas e despesas e acompanhe a evolução de uma meta mensal.",
      skip: "Pular para o conteúdo",
      brandSubheading: "/ PORTFÓLIO DEV",
      navHome: "Início",
      navAbout: "Sobre",
      navProjects: "Projetos",
      navSkills: "Habilidades",
      navEducation: "Formação",
      navContact: "Contato",
      availability: "ABERTO A OPORTUNIDADES DE ESTÁGIO",
      heroKicker: "SUPORTE  /  DESENVOLVIMENTO  /  AUTOMAÇÃO",
      heroDescription:
        "Desenvolvo aplicações para suporte e automação. No ChamadoTI, acompanho um problema até a solução. No IndusView, simulo falhas e observo como elas afetam a vazão de água.",
      heroProjects: "Central de Projetos",
      hubHelp: "Quer aprender a usar os projetos? Abra as demonstrações com instruções passo a passo.",
      hubLaunch: "Abrir Central de Projetos →",
      heroLocation: "Belo Horizonte e região · Remoto",
      portraitSide: "DEV / 2026 <span>·</span> PORTFÓLIO",
      portraitTag: "Curioso por natureza.<br>Dev por escolha.",
      scroll: "ROLE PARA EXPLORAR",
      aboutEyebrow: "QUEM SOU EU",
      aboutTitle: "Entre sensores <em>e telas.</em>",
      aboutLead:
        "O que acontece quando duas pessoas chamam o elevador ao mesmo tempo?",
      aboutP1:
        "No meu simulador, cada chamada entra em uma fila. Se alguém aperta o mesmo botão duas vezes, o elevador faz uma só parada. O painel mostra o andar atual e o próximo destino.",
      aboutP2:
        "A lógica veio dos meus estudos de Automação Industrial no SESI SENAI. No curso técnico em Informática do COTEMIG, aprendi a levar esse tipo de problema para o navegador e a trabalhar com bancos de dados e APIs.",
      aboutNoteTitle: "Teste o simulador ↗",
      aboutNoteText:
        "Selecione o andar 1 e depois o 4. Acompanhe a sequência no painel.",
      projectsEyebrow: "TRABALHOS SELECIONADOS",
      projectsTitle: "Projetos <em>em ação.</em>",
      projectsIntro:
        "Comece pelo meu TCC ou abra uma demonstração. Cada projeto inclui um link para o código.",
      mockWindowName: "agrorisk / painel",
      mockOnline: "● ilustração",
      mockDashboard: "visão geral do painel",
      mockProperties: "PROPRIEDADES",
      mockOverview: "Visão geral",
      mockCrops: "SAFRAS",
      mockTracking: "Acompanhamento",
      mockReports: "RELATÓRIOS",
      mockAnalysis: "Análise",
      mockMonitoring: "VISÃO DE MONITORAMENTO <span>↗</span>",
      illustration: "Visualização conceitual do projeto",
      featuredLabel: "TCC · PROJETO EM DESTAQUE",
      agroCategory: "SISTEMA WEB · GESTÃO RURAL",
      agroDescription:
        "Plataforma para organizar a rotina de propriedades rurais, com cadastro de usuários, gestão de propriedades e safras, monitoramento e relatórios. Um projeto que integra interfaces web, API e banco de dados.",
      tagRestApi: "API REST",
      viewCode: "Ver código no GitHub",
      all: "Todos",
      web: "Interfaces",
      logic: "Automação",
      data: "Dados e APIs",
      name0: "Fut Style",
      desc0:
        "Filtre o catálogo por time, salve favoritos e teste como o carrinho agrupa tamanhos diferentes.",
      demo: "Abrir demo ↗",
      source: "Código ↗",
      name1: "Simulador de elevador",
      desc1:
        "Acompanhe quatro andares, chamadas em fila e sensores simulados pelo teclado ou pela tela.",
      name2: "Xexéu 5",
      desc2:
        "Escolha um dia da semana e monte uma marmita. Confira o total ao mudar o tamanho e a quantidade.",
      name3: "Agenda local",
      desc3:
        "Busque por “Fabio” para encontrar “Fábio”. Marque um favorito e recarregue a página para testar a persistência.",
      name4: "Entrelinhas",
      desc4:
        "Explore o catálogo de 52 livros, os filtros por disponibilidade e os testes de integração da API local.",
      docs: "Documentação ↗",
      name5: "Análise de transações",
      desc5:
        "Veja como a média móvel ajuda a interpretar a variação diária em uma base de transações simuladas.",
      study: "Ver análise ↗",
      moreProjects: "Outros estudos",
      allProjects: "Explorar todos os repositórios",
      skillsEyebrow: "MINHA CAIXA DE FERRAMENTAS",
      skillsTitle: "Ferramentas <em>que uso.</em>",
      skillsIntro:
        "No front-end, trabalho com JavaScript puro. Para aplicações com dados, uso Flask, SQL e Laravel.",
      skillGroup1: "Front-end",
      skillGroup1Desc: "Construção de interfaces e experiências web.",
      pillResponsive: "Design responsivo",
      skillGroup2: "Back-end & dados",
      skillGroup2Desc:
        "Programação, servidores e tecnologias de banco de dados.",
      pillPython: "Python · básico",
      pillDatabases: "Banco de Dados",
      pillRest: "APIs REST",
      skillGroup3: "Ferramentas & sistemas",
      skillGroup3Desc:
        "Sistemas operacionais e ferramentas para versionar e desenvolver.",
      skillGroup4: "Conhecimentos técnicos",
      skillGroup4Desc: "Habilidades complementares da minha formação técnica.",
      pillHardware: "Hardware · intermediário",
      pillMicrosoft: "Microsoft 365 · intermediário",
      pillOffice: "Pacote Office · básico",
      pillElectricity: "Eletricidade · básico",
      educationEyebrow: "MINHA JORNADA",
      educationTitle: "Formação <em>técnica.</em>",
      educationIntro:
        "Do controle de processos industriais ao desenvolvimento de sistemas web.",
      decorLearn: "APRENDER",
      decorBuild: "CRIAR",
      decorRepeat: 'REPETIR<span class="accent-dot">.</span>',
      statusComplete: "CONCLUÍDO",
      statusIT: "DISCIPLINAS CONCLUÍDAS",
      searchProjects: "Buscar por projeto ou tecnologia",
      clearProjects: "Limpar filtros",
      noProjects: "Nenhum resultado. Tente outro termo ou limpe os filtros.",
      edu1: "Técnico em Informática",
      edu1Desc:
        "Concluí as disciplinas de programação, bancos de dados e redes. Falta o estágio obrigatório para a emissão do diploma.",
      edu2: "Ensino Médio",
      edu2School: "Formação escolar",
      edu2Desc:
        "Formação geral integrada ao desenvolvimento de competências acadêmicas e profissionais.",
      edu3: "Técnico em Automação Industrial",
      edu3Desc:
        "Base técnica em automação, processos industriais e resolução de problemas.",
      contactEyebrow: "VAMOS NOS CONECTAR?",
      contactTitle: "Vamos <em>conversar?</em>",
      contactDescription:
        "Busco estágio em TI em Belo Horizonte e região ou remoto. Tenho interesse em desenvolvimento, suporte, infraestrutura e automação.",
      sendEmail: "Enviar um e-mail",
      copyEmail: "Copiar e-mail",
      footerRights: "Feito com dedicação e código.",
      backToTop: "Voltar ao topo",
      copied: "E-mail copiado!",
      copyFailed: "Selecione e copie o e-mail exibido.",
      closeMenu: "Fechar menu",
      openMenu: "Abrir menu",
      lightTheme: "Ativar tema claro",
      darkTheme: "Ativar tema escuro",
    },
    en: {
      support: "IT support",
      localSetup: "Try preview ↗",
      app0: "Operate a virtual plant, simulate a pump failure and track tank levels.",
      app1: "Create a ticket in the preview and track its resolution. The local version adds inventory, SLA tracking and user roles.",
      app2: "Explore simulated data or download the monitor for local CPU, memory and disk readings.",
      app3: "Open windows, save notes and switch apps on a virtual desktop.",
      app4: "Record stock movements by barcode and see which products need restocking.",
      app5: "Compare monthly device usage and simulate shorter operating times.",
      app6: "Clean duplicate CSV rows in the browser or organize file copies by extension with Python.",
      app7: "Book services, detect scheduling conflicts and export calendar events.",
      app8: "Record income and expenses and track a monthly savings target.",
      skip: "Skip to content",
      brandSubheading: "/ DEV PORTFOLIO",
      navHome: "Home",
      navAbout: "About",
      navProjects: "Projects",
      navSkills: "Skills",
      navEducation: "Education",
      navContact: "Contact",
      availability: "OPEN TO INTERNSHIP OPPORTUNITIES",
      heroKicker: "IT SUPPORT  /  DEVELOPMENT  /  AUTOMATION",
      heroDescription:
        "I build applications for IT support and automation. ChamadoTI tracks issues through resolution. IndusView simulates equipment faults and shows how they affect water flow.",
      heroProjects: "Project hub",
      hubHelp: "Try the demos with step-by-step instructions in Portuguese.",
      hubLaunch: "Open project hub →",
      heroLocation: "Greater Belo Horizonte · Remote",
      portraitSide: "DEV / 2026 <span>·</span> PORTFOLIO",
      portraitTag: "Curious by nature.<br>Developer by choice.",
      scroll: "SCROLL TO EXPLORE",
      aboutEyebrow: "ABOUT ME",
      aboutTitle: "From sensors <em>to screens.</em>",
      aboutLead:
        "What happens when two people call an elevator at the same time?",
      aboutP1:
        "In my simulator, calls go into a queue. Pressing the same button twice results in a single stop. The panel shows the current floor and the next destination.",
      aboutP2:
        "I studied control logic in my industrial automation program at SESI SENAI. My IT training at COTEMIG taught me to bring problems like this to the browser and work with databases and APIs.",
      aboutNoteTitle: "Try the simulator ↗",
      aboutNoteText:
        "Select floor 1, then 4. Follow the sequence on the panel.",
      projectsEyebrow: "SELECTED WORK",
      projectsTitle: "Projects <em>in action.</em>",
      projectsIntro:
        "Start with my final project or open a demo. Each project links to its source code.",
      mockWindowName: "agrorisk / dashboard",
      mockOnline: "● illustration",
      mockDashboard: "dashboard overview",
      mockProperties: "PROPERTIES",
      mockOverview: "Overview",
      mockCrops: "CROPS",
      mockTracking: "Tracking",
      mockReports: "REPORTS",
      mockAnalysis: "Analysis",
      mockMonitoring: "MONITORING OVERVIEW <span>↗</span>",
      illustration: "Concept illustration of the project",
      featuredLabel: "FEATURED FINAL PROJECT",
      agroCategory: "WEB PLATFORM · FARM MANAGEMENT",
      agroDescription:
        "A platform to organize farm operations, featuring user accounts, properties and crop management, monitoring, and reports. It brings together a web interface, API, and database.",
      tagRestApi: "REST API",
      viewCode: "View code on GitHub",
      all: "All",
      web: "Interfaces",
      logic: "Automation",
      data: "Data & APIs",
      name0: "Fut Style",
      desc0:
        "Filter the catalog by team, save favorites and try adding different sizes to the cart.",
      demo: "Open demo ↗",
      source: "Source ↗",
      name1: "Elevator simulator",
      desc1:
        "Track four floors, queued calls and simulated sensors using the keyboard or the screen.",
      name2: "Xexéu 5",
      desc2:
        "Choose a weekday and build a lunch box. See how size and quantity affect the total.",
      name3: "Contact book",
      desc3:
        "Search for “Fabio” to find “Fábio”. Star a contact and reload to check that the favorite persists.",
      name4: "Entrelinhas",
      desc4:
        "Explore the 52-book catalog, availability filters and integration tests for the local API.",
      docs: "Documentation ↗",
      name5: "Transaction analysis",
      desc5:
        "See how a moving average helps interpret daily variation in a simulated dataset.",
      study: "View analysis ↗",
      moreProjects: "More work",
      allProjects: "Browse all repositories",
      skillsEyebrow: "MY TOOLKIT",
      skillsTitle: "Tools <em>I use.</em>",
      skillsIntro:
        "I use vanilla JavaScript for interfaces and Flask, SQL and Laravel for data-driven applications.",
      skillGroup1: "Front-end",
      skillGroup1Desc: "Building interfaces and web experiences.",
      pillResponsive: "Responsive design",
      skillGroup2: "Back-end & data",
      skillGroup2Desc: "Programming, servers, and database technologies.",
      pillPython: "Python · basic",
      pillDatabases: "Databases",
      pillRest: "REST APIs",
      skillGroup3: "Tools & systems",
      skillGroup3Desc:
        "Operating systems and tools for development and version control.",
      skillGroup4: "Technical knowledge",
      skillGroup4Desc: "Complementary skills from my technical education.",
      pillHardware: "Hardware · intermediate",
      pillMicrosoft: "Microsoft 365 · intermediate",
      pillOffice: "Office Suite · basic",
      pillElectricity: "Basic electricity",
      educationEyebrow: "MY JOURNEY",
      educationTitle: "Technical <em>education.</em>",
      educationIntro: "From industrial process control to web development.",
      decorLearn: "LEARN",
      decorBuild: "BUILD",
      decorRepeat: 'REPEAT<span class="accent-dot">.</span>',
      statusComplete: "COMPLETED",
      statusIT: "COURSEWORK COMPLETED",
      searchProjects: "Search by project or technology",
      clearProjects: "Clear filters",
      noProjects: "No results. Try another term or clear the filters.",
      edu1: "Technical Program in Information Technology",
      edu1Desc:
        "I completed coursework in programming, databases and networks. A mandatory internship is the remaining requirement for my diploma.",
      edu2: "High School",
      edu2School: "General education",
      edu2Desc:
        "Academic learning combined with the development of practical and professional skills.",
      edu3: "Industrial Automation Technical Program",
      edu3Desc:
        "Technical foundations in automation, industrial processes, and problem-solving.",
      contactEyebrow: "LET'S CONNECT",
      contactTitle: "Let’s <em>talk.</em>",
      contactDescription:
        "I’m looking for an IT internship in Greater Belo Horizonte or a remote position in Brazil. My interests include development, support, infrastructure and automation.",
      sendEmail: "Send an email",
      copyEmail: "Copy email",
      footerRights: "Made with care and code.",
      backToTop: "Back to top",
      copied: "Email copied!",
      copyFailed: "Please select and copy the email shown.",
      closeMenu: "Close menu",
      openMenu: "Open menu",
      lightTheme: "Switch to light theme",
      darkTheme: "Switch to dark theme",
    },
  };

  // All visible translations now use explicit data-i18n keys in index.html.
  // This keeps language switching deterministic on repeated PT/EN toggles.
  function translateUnmarkedContent(language) {
    const translatedAttributes = [
      [
        "a.brand",
        "aria-label",
        "Leonardo Barbosa — início",
        "Leonardo Barbosa — home",
      ],
      ["#main-nav", "aria-label", "Navegação principal", "Main navigation"],
      [
        ".hero-visual",
        "aria-label",
        "Fotografia de Leonardo Barbosa",
        "Photo of Leonardo Barbosa",
      ],
      [
        ".portrait-frame img",
        "alt",
        "Leonardo Barbosa em uma selfie no espelho",
        "Leonardo Barbosa taking a mirror selfie",
      ],
      [
        ".scroll-cue",
        "aria-label",
        "Rolar para a seção Sobre",
        "Scroll to About section",
      ],
      [
        ".project-showcase",
        "aria-label",
        "Representação ilustrativa do painel AgroRisk",
        "Illustration of the AgroRisk dashboard",
      ],
    ];
    translatedAttributes.forEach(([selector, attribute, pt, en]) => {
      const element = document.querySelector(selector);
      if (element) element.setAttribute(attribute, language === "pt" ? pt : en);
    });
    const metas = {
      'meta[name="description"]': {
        pt: "Leonardo Barbosa busca estágio em TI. Conheça os projetos de suporte, desenvolvimento web e automação industrial com demonstrações interativas.",
        en: "Leonardo Barbosa is looking for an IT internship. Explore IT support, web development and industrial automation projects.",
      },
      'meta[property="og:locale"]': { pt: "pt_BR", en: "en_US" },
      'meta[property="og:title"]': {
        pt: "Leonardo Barbosa | Suporte, Desenvolvimento e Automação",
        en: "Leonardo Barbosa | IT Support, Development and Automation",
      },
      'meta[property="og:description"]': {
        pt: "Conheça meus projetos, minhas habilidades e minha jornada no desenvolvimento de software.",
        en: "Discover my projects, skills, and journey in software development.",
      },
    };
    Object.entries(metas).forEach(([selector, values]) => {
      const meta = document.querySelector(selector);
      if (meta) meta.setAttribute("content", values[language]);
    });
  }

  function readSetting(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (_) {
      return fallback;
    }
  }
  function saveSetting(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      /* privacy mode */
    }
  }
  let currentLanguage = readSetting("portfolio-language", "pt");
  if (!["pt", "en"].includes(currentLanguage)) currentLanguage = "pt";
  let currentTheme = readSetting("portfolio-theme", "dark");
  if (!["dark", "light"].includes(currentTheme)) currentTheme = "dark";

  function applyTheme(theme) {
    currentTheme = theme;
    root.dataset.theme = theme;
    themeButton.setAttribute(
      "aria-label",
      translations[currentLanguage][
        theme === "dark" ? "lightTheme" : "darkTheme"
      ],
    );
    themeButton.title = themeButton.getAttribute("aria-label");
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = theme === "dark" ? "#090d14" : "#f8fafc";
    saveSetting("portfolio-theme", theme);
  }

  function applyLanguage(language) {
    currentLanguage = language;
    root.lang = language === "pt" ? "pt-BR" : "en";
    const dictionary = translations[language];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (!Object.prototype.hasOwnProperty.call(dictionary, key)) {
        console.warn("Missing translation for:", key, language);
        return;
      }
      // For skill pills, preserve the colored dot icon while translating text.
      if (el.hasAttribute("data-i18n-text")) {
        const textNode = Array.from(el.childNodes).find(
          (node) => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim(),
        );
        if (textNode) textNode.nodeValue = dictionary[key];
      } else {
        el.innerHTML = dictionary[key];
      }
    });
    translateUnmarkedContent(language);
    updateGallery();
    languageButton.textContent = language === "pt" ? "EN" : "PT";
    languageButton.setAttribute(
      "aria-label",
      language === "pt" ? "Mudar para inglês" : "Switch to Portuguese",
    );
    languageButton.title =
      language === "pt" ? "Mudar para inglês" : "Switch to Portuguese";
    document.title =
      language === "pt"
        ? "Leonardo Barbosa — Suporte, Desenvolvimento e Automação"
        : "Leonardo Barbosa — IT Support, Development and Automation";
    applyTheme(currentTheme);
    menuButton.setAttribute(
      "aria-label",
      dictionary[
        menuButton.getAttribute("aria-expanded") === "true"
          ? "closeMenu"
          : "openMenu"
      ],
    );
    saveSetting("portfolio-language", language);
  }

  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      translations[currentLanguage][open ? "closeMenu" : "openMenu"],
    );
  }
  themeButton.addEventListener("click", () =>
    applyTheme(currentTheme === "dark" ? "light" : "dark"),
  );
  languageButton.addEventListener("click", () =>
    applyLanguage(currentLanguage === "pt" ? "en" : "pt"),
  );
  menuButton.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    setMenu(open);
    if (open) nav.querySelector("a").focus();
  });
  nav
    .querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target))
      setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setMenu(false);
  });

  const filters = document.querySelector(".filters");
  const works = document.querySelectorAll(".work");
  const search = document.getElementById("project-query");
  const count = document.getElementById("project-count");
  const normalize = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let category = "all";

  function updateGallery() {
    const terms = normalize(search.value.trim()).split(/\s+/);
    let total = 0;
    for (const card of works) {
      const text = normalize(card.querySelector(".work-body").textContent);
      card.hidden = (category !== "all" && category !== card.dataset.group)
        || !terms.every((term) => text.includes(term));
      if (!card.hidden) total++;
    }
    const label = currentLanguage === "pt" ? "projetos na galeria" : "gallery projects";
    count.textContent = total ? total + " / " + works.length + " " + label
      : translations[currentLanguage].noProjects;
  }

  function selectCategory(type) {
    category = type;
    filters.querySelectorAll("[data-filter]").forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.filter === type))
    );
    updateGallery();
  }

  filters.hidden = false;
  document.querySelector(".project-search").hidden = false;
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (button) selectCategory(button.dataset.filter);
  });
  search.addEventListener("input", updateGallery);
  document.getElementById("reset-projects").addEventListener("click", () => {
    search.value = "";
    selectCategory("all");
    search.focus();
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2700);
  }
  copyButton.addEventListener("click", async () => {
    const address = copyButton.dataset.email;
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(address);
      showToast(translations[currentLanguage].copied);
    } catch (_) {
      const selectionInput = document.createElement("textarea");
      selectionInput.value = address;
      selectionInput.style.position = "fixed";
      selectionInput.style.opacity = "0";
      document.body.appendChild(selectionInput);
      selectionInput.focus();
      selectionInput.select();
      let success = false;
      try {
        success = document.execCommand("copy");
      } catch (_) {
        /* unsupported */
      }
      selectionInput.remove();
      showToast(
        translations[currentLanguage][success ? "copied" : "copyFailed"],
      );
    }
  });

  // Progressive enhancement: content remains visible without IntersectionObserver.
  const revealItems = document.querySelectorAll(".reveal");
  if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    root.classList.add("js-reveal");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.07, rootMargin: "0px 0px 20px 0px" },
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  if ("IntersectionObserver" in window) {
    const navLinks = [...document.querySelectorAll(".main-nav a")];
    const sections = document.querySelectorAll("main section[id]");
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-18% 0px -65% 0px" },
    );
    sections.forEach((section) => activeObserver.observe(section));
  }
  document.getElementById("year").textContent = String(
    new Date().getFullYear(),
  );
  applyLanguage(currentLanguage);
})();
