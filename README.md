# Leonardo Barbosa · Portfólio

[Visitar o portfólio](https://trenkiz17.github.io/portifolio/) · [Perfil no GitHub](https://github.com/trenkiz17)

Site bilíngue em português e inglês, com tema claro e escuro. A página reúne minha formação técnica em Informática e Automação Industrial e projetos que podem ser explorados no navegador.

[Abrir a Central de Projetos](https://trenkiz17.github.io/portifolio/central/) para testar nove aplicações com guias interativos em português.

## Laboratório de projetos

| Código | Acesso | O que experimentar |
| --- | --- | --- |
| [IndusView](https://github.com/trenkiz17/IndusView) | [Demonstração](https://trenkiz17.github.io/portifolio/apps/IndusView/) | Opere uma planta virtual, provoque uma falha na bomba e acompanhe o nível dos tanques. |
| [ChamadoTI](https://github.com/trenkiz17/ChamadoTI) | [Instalação local](https://github.com/trenkiz17/ChamadoTI#comece-em-três-passos) | Conheça a central de suporte com chamados, inventário, prazos de SLA e perfis de acesso. |
| [PC Doctor](https://github.com/trenkiz17/PC-Doctor) | [Demonstração](https://trenkiz17.github.io/portifolio/apps/PC-Doctor/) | Explore a prévia simulada ou baixe o monitor para medir CPU, memória e disco localmente. |
| [LabOS](https://github.com/trenkiz17/LabOS) | [Demonstração](https://trenkiz17.github.io/portifolio/apps/LabOS/) | Abra janelas, salve notas e alterne entre os aplicativos do desktop virtual. |
| [StockFlow](https://github.com/trenkiz17/StockFlow) | [Demonstração](https://trenkiz17.github.io/portifolio/apps/StockFlow/) | Registre movimentações por código de barras e veja quais produtos precisam de reposição. |
| [EnergyTrack](https://github.com/trenkiz17/EnergyTrack) | [Demonstração](https://trenkiz17.github.io/portifolio/apps/EnergyTrack/) | Compare o consumo mensal dos aparelhos e simule uma redução no tempo de uso. |
| [AutoOffice](https://github.com/trenkiz17/AutoOffice) | [Demonstração](https://trenkiz17.github.io/portifolio/apps/AutoOffice/) | Remova duplicatas de um CSV no navegador ou organize cópias por extensão com Python. |
| [AgendaPro](https://github.com/trenkiz17/AgendaPro) | [Demonstração](https://trenkiz17.github.io/portifolio/apps/AgendaPro/) | Agende serviços, detecte conflitos por profissional e exporte compromissos para o calendário. |
| [FinControl](https://github.com/trenkiz17/FinControl) | [Demonstração](https://trenkiz17.github.io/portifolio/apps/FinControl/) | Registre receitas e despesas e acompanhe a evolução de uma meta mensal. |

## Projetos em destaque

- [AgroRisk 2.0](https://github.com/trenkiz17/Agro_risk2.0) — TCC sobre gestão de propriedades e safras. O painel exibido no site é ilustrativo.
- [Fut Style](https://trenkiz17.github.io/futslyle-leo/) — catálogo com filtros, favoritos e pedido simulado.
- [Elevador](https://trenkiz17.github.io/elevador-3d/) — simulação interativa com fila de chamadas.
- [Xexéu 5](https://trenkiz17.github.io/xexeu5beerrestaurante/) — cardápio semanal e montagem de marmitas.
- [Agenda](https://trenkiz17.github.io/-LocalStorage/) — busca por nome e favoritos salvos no navegador.
- [Entrelinhas](https://github.com/trenkiz17/aula_Jinja_-Correto) — biblioteca com API e testes em Flask.
- [Transações simuladas](https://github.com/trenkiz17/Atividade-de-Fixa-o-05-python) — análise em Python com pandas e Matplotlib.

Combine a busca por projeto ou tecnologia com os filtros de interfaces, automação, dados e suporte. A busca ignora acentos e maiúsculas. O AgroRisk continua em destaque em todas as categorias.

## Executar localmente

Na raiz do projeto, execute `python -m http.server 8000` e abra http://localhost:8000. O projeto usa HTML, CSS e JavaScript sem etapa de compilação.

O conteúdo inicial fica em `index.html`. Para mudar textos, atualize também as traduções em `script.js`. O arquivo `style.css` concentra temas, layouts e animações. Confira os dois idiomas e os dois temas após cada alteração.

## Verificação da interface

Os testes são opcionais e usam Node.js 20 ou superior. Execute `npm install` e `npm test` na raiz do projeto. O jsdom simula o DOM para conferir navegação, busca combinada com filtros, ações por teclado, troca de tema e idioma. O teste não faz requisições externas nem envia mensagens.

Para revisão visual, confira o menu em uma tela estreita, o contraste nos dois temas e os links de demonstração. As capas de Fut Style e Xexéu carregam imagens dos respectivos sites no GitHub Pages.
