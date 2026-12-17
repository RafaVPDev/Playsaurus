// Mensagens do painel em português brasileiro e inglês. Os argumentos são texto puro.
const mensagens = {
  exemplo: ["Este exemplo gera o site e os PDFs do Playsaurus. O caminho abaixo só define onde copiar o site. Para documentar outro produto, escolha Projeto → + Novo projeto…", "This sample builds the Playsaurus site and PDFs. The path below only sets the copy destination. To document your app, choose Project → + New project…"],
  semDestino: ["Para copiar, confira se a pasta que contém {0} existe no repositório. A prévia e os PDFs continuam disponíveis.", "To copy the site, make sure the parent folder of {0} exists in the repository. You can still preview the docs and export PDFs."],
  idiomaPainel: ["Idioma do painel", "Dashboard language"],
  instalado: ["Instalado em", "Installed in"],
  intro: ["— escolha um projeto, confira o caminho do repositório e gere a documentação.", "— choose a project, check its repository path, and build the docs."],
  titulo: ["Playsaurus — documentação de produtos", "Playsaurus — Product documentation"],
  tagline: ["Documentação de projetos com Playwright, Markdown, screenshots, PDF.", "Build documentation from Markdown, capture screenshots with Playwright, and export PDFs."],
  projeto: ["Projeto", "Project"],
  escolha: ["Escolha um projeto", "Choose a project"],
  carregando: ["Carregando…", "Loading…"],
  novo: ["Novo projeto", "New project"],
  novoDica: ["Selecione o repositório para criar páginas iniciais em Markdown. O Playsaurus não escreve a documentação a partir do código.", "Select a repository to create starter Markdown pages. Playsaurus does not generate articles from source code."],
  pasta: ["Repositório ou pasta que contém os repositórios", "Repository or parent folder"],
  procurar: ["Procurar", "Find repositories"],
  id: ["Identificador", "Project ID"],
  idDica: ["Vira o nome da pasta e o argumento dos comandos.", "Used as the folder name and in terminal commands."],
  nome: ["Nome do projeto", "Project name"],
  nomeDica: ["Aparece no título e na navegação do portal.", "Appears in the portal title and navigation."],
  app: ["Endereço do app", "Application URL"],
  appDica: ["Onde o projeto fica no ar. Serve para montar o sitemap.", "The base URL of your app, used to generate the sitemap."],
  base: ["Caminho da documentação", "Documentation path"],
  baseDica: ["A barra final é obrigatória.", "Include the trailing slash."],
  idioma: ["Idioma padrão", "Default language"],
  idiomaDica: ["Define o idioma fonte da documentação e das capturas.", "Sets the source language for documentation and screenshots."],
  cor: ["Cor da marca", "Brand color"],
  cinza: ["Tons de cinza", "Grayscale"],
  corDica: ["Escolha uma cor, informe o HEX ou arraste o degradê para um tom neutro.", "Pick a color, enter a hex code, or drag the slider to select a shade of gray."],
  criar: ["Criar projeto", "Create project"],
  cancelar: ["Cancelar", "Cancel"],
  copiar: ["Copiar", "Copy"],
  limpar: ["Limpar", "Clear"],
  rodape: ["O painel funciona enquanto a janela do console estiver aberta — fechá-la desliga o servidor.", "Keep the terminal open while you use the dashboard. Closing it stops the local server."],
  publicar: ["Copiar para Repositório", "Copy to repository"],
  modal: ["O Playsaurus vai gerar a documentação e substituir a pasta de destino. O sitemap e os links canônicos usarão esta URL.", "Playsaurus will build the docs and replace the destination folder. The sitemap and canonical links will use this URL."],
  localAviso: ["⚠ Esta é uma URL local. O site publicado ficaria com endereços apontando para a sua máquina.", "⚠ This is a local URL. Published links would point to your own computer."],
  confirmar: ["Confirmar e copiar", "Confirm and copy"],
  mostrar: ["Mostrar pastas conhecidas", "Show known folders"],
  seletorCor: ["Seletor visual da cor da marca", "Pick a brand color"],
  hex: ["Hexadecimal da cor da marca", "Brand color hex code"],
  tom: ["Selecionar tom de cinza", "Select a shade of gray"],
  exPasta: ["C:\\Users\\...\\Projetos", "C:\\Users\\...\\Projects"],
  exUrl: ["https://meuprojeto.com", "https://example.com"],
  env: ["variável {0}", "env variable {0}"],
  configurado: ["configurado aqui", "saved locally"],
  padrao: ["caminho padrão", "default path"],
  ausente: ["não configurado", "not configured"],
  disco: ["Esta página foi aberta direto do disco.", "You opened this page directly from disk."],
  semServidor: ["Não consegui falar com o servidor do painel.", "Cannot reach the dashboard server."],
  bat: ["Abra pelo painel.bat", "Start the dashboard with painel.bat"],
  offline: ["O painel não está no ar", "Dashboard offline"],
  precisa: ["O painel precisa de um servidor local para gerar a documentação — abrir o index.html no navegador não é suficiente.", "The dashboard needs a local server to build the docs. Opening index.html on its own will not start the server."],
  servidorErro: ["O servidor precisa estar rodando ({0}).", "Check that the server is running ({0})."],
  abrirBat: ["Feche esta aba e dê dois cliques em painel.bat, na pasta da documentação. O navegador abre sozinho no endereço certo.", "Close this tab and run npm run painel from the Playsaurus folder, or double-click painel.bat on Windows. Your browser will open automatically."],
  reiniciar: ["Dê dois cliques em painel.bat, ou rode \"npm run painel\" no terminal.", "Run \"npm run painel\" in your terminal or double-click painel.bat on Windows."],
  invalidoId: ["{0} — projeto.json inválido", "{0} — invalid projeto.json"],
  maisNovo: ["+ Novo projeto…", "+ New project…"],
  idiomabr: ["Português (Brasil)", "Portuguese (Brazil)"],
  idiomapt: ["Português (Portugal)", "Portuguese (Portugal)"],
  idiomaen: ["Inglês (Estados Unidos)", "English (United States)"],
  idiomaes: ["Espanhol (Espanha)", "Spanish (Spain)"],
  semPasta: ["Nenhuma pasta conhecida ainda.", "No matching folders."],
  semProjeto: ["Nenhum projeto ainda — escolha \"+ Novo projeto\" para criar o primeiro.", "Select \"+ New project\" to create your first project."],
  invalido: ["projeto.json inválido", "invalid projeto.json"],
  repoEx: ["C:\\caminho\\para\\o\\repositorio", "C:\\path\\to\\repository"],
  salve: ["Salve o caminho do repositório para liberar os botões abaixo.", "Save the repository path to enable the actions below."],
  salvar: ["Salvar", "Save"],
  erroCaminho: ["Não consegui salvar o caminho: {0}", "Could not save the path: {0}"],
  repo: ["Repositório do projeto (a doc vai para {0})", "Project repository (docs go to {0})"],
  pastaInvalida: ["Essa pasta não existe. Corrija o caminho antes de copiar.", "This folder does not exist. Correct the path before copying."],
  fora: ["Atenção: este caminho não é o padrão do projeto ({0}). Copiar vai substituir {1} da pasta acima.", "This path differs from the project default ({0}). Copying will replace {1} in the folder above."],
  semEnv: ["Sem projetos/{0}/.env — os screenshots precisam das credenciais da conta de demonstração.", "Missing projetos/{0}/.env. Add demo account credentials to capture screenshots."],
  erroOpcao: ["Não consegui salvar a opção: {0}", "Could not save this setting: {0}"],
  arquitetura: ["Publicar a Arquitetura no site do cliente", "Include Architecture in the customer site"],
  sim: ["incluída", "included"],
  nao: ["só interna", "internal only"],
  publicaEx: ["https://meu-produto.com", "https://example.com"],
  erroUrl: ["Não consegui salvar a URL: {0}", "Could not save the URL: {0}"],
  publica: ["URL pública (usada ao copiar para o repositório)", "Public URL (used when copying to the repository)"],
  local: ["A URL ainda aponta para localhost. Atualize antes de copiar.", "The URL still points to localhost. Update it before copying."],
  build: ["Gerar build", "Build docs"],
  interno: ["Visualizar (interno)", "Internal preview"],
  primeiro: ["Gere o build antes de visualizar.", "Build the docs before opening this preview."],
  cliente: ["Visualizar (cliente)", "Customer preview"],
  pdf: ["Exportar PDF", "Export PDF"],
  tarefa: ["{0} — {1}", "{0} — {1}"],
  configEnv: ["Configure o .env do projeto antes de gerar screenshots.", "Set up the project’s .env file before capturing screenshots."],
  opcoes: ["Opções", "Options"],
  abrir: ["Abrir pasta", "Open project folder"],
  saida: ["Abrir Saída", "Open output folder"],
  cache: ["Limpar Cache", "Clear cache"],
  builds: ["Limpar Build", "Clear builds"],
  ferramentas: ["Ferramentas", "Tools"],
  capturas: ["Gerar screenshots", "Capture screenshots"],
  excluirProjeto: ["Excluir este projeto", "Delete this project"],
  apagar: ["Apagar projetos/{0}/ e o build? O repositório do projeto não é tocado.", "Delete projetos/{0}/ and its builds? The application repository will stay intact."],
  excluir: ["Excluir", "Delete"],
  apagarCache: ["Apagar cache e temporários deste projeto? Tudo pode ser regenerado.", "Clear the cache and temporary files for this project? They can be regenerated."],
  apagarBuilds: ["Apagar os builds interno e cliente deste projeto? Eles podem ser gerados novamente.", "Delete the internal and customer builds for this project? You can rebuild them later."],
  concluido: ["concluído", "completed"],
  falhou: ["falhou", "failed"],
  codigo: ["falhou (código {0})", "failed (exit code {0})"],
  visualizar: ["Visualizar", "Preview"],
  gerarCliente: ["Gerar build (cliente) — {0}", "Build customer docs — {0}"],
  ativo: ["Pré-visualização no ar: ", "Preview running at "],
  parar: ["Parar", "Stop"],
  copiado: ["Copiado", "Copied"],
  falha: ["Falhou", "Failed"],
  procurando: ["Procurando…", "Searching…"],
  informePasta: ["Informe o caminho do repositório ou da pasta que o contém e clique em Procurar.", "Enter the repository path or its parent folder and select Find repositories."],
  naoExiste: ["A pasta {0} não existe.", "The folder {0} does not exist."],
  semRepo: ["Não encontrei .git nem package.json em {0} ou nas subpastas imediatas. Confira o caminho.", "No .git or package.json found in {0} or its immediate subfolders. Check the path."],
  usado: ["já documentado ({0})", "already documented ({0})"],
  semPublic: ["Pronto para documentar · sem public/ para copiar", "Ready for docs · no public/ folder for copying"],
  pronto: ["pronto para documentar", "ready to document"],
  escolhaRepo: ["Escolha um repositório antes.", "Choose a repository first."],
  corInvalida: ["Informe uma cor válida no formato #RRGGBB.", "Enter a valid color in #RRGGBB format."],
  criado: ["Projeto \"{0}\" criado", "Created project \"{0}\""],
  proximos: ["projetos/{0}/\n{1}\n\nEscreva em projetos/{0}/docs/. Para preparar e conferir traduções, use npm run i18n:init -- {0} e npm run i18n:check -- {0}.\nAjuste playwright/ para capturar telas por idioma. A publicação copia apenas output/cliente/.", "projetos/{0}/\n{1}\n\nWrite your pages in projetos/{0}/docs/. To prepare and check translations, run npm run i18n:init -- {0} and npm run i18n:check -- {0}.\nCustomize playwright/ to capture screenshots for each language. Publishing copies only output/cliente/."],
  erroBusca: ["Não foi possível buscar repositórios: {0}", "Could not search for repositories: {0}"],
};

// Só o painel usa esta preferência. O idioma de origem de cada projeto continua independente.
const chaveIdioma = 'playsaurus.dashboard.language';
let idiomaPainel = /^pt\b/i.test(navigator.language) ? 'pt-BR' : 'en';
try {
  const salvo = localStorage.getItem(chaveIdioma);
  if (salvo === 'pt-BR' || salvo === 'en') idiomaPainel = salvo;
} catch { /* Armazenamento indisponível: a escolha ainda vale nesta aba. */ }

function msg(chave, ...args) {
  return idioma => mensagens[chave][idioma === 'en' ? 1 : 0].replace(/\{(\d+)\}/g, (_, i) => {
    const arg = args[i];
    return typeof arg === 'function' ? arg(idioma) : arg;
  });
}

// Atualiza só propriedades textuais, sem recriar inputs, menus ou conexões SSE.
// O WeakMap permite que cartões removidos sejam coletados normalmente.
const bindings = new WeakMap();
function localizar(no, valor, prop = 'textContent') {
  if (typeof valor === 'function') {
    if (!bindings.has(no)) {
      bindings.set(no, new Map());
      no.dataset.traduzir = '';
    }
    bindings.get(no).set(prop, valor);
    no[prop] = valor(idiomaPainel);
  } else {
    bindings.get(no)?.delete(prop);
    no[prop] = valor;
  }
}

function iniciarIdioma() {
  const seletor = document.querySelector('#idiomaPainel');
  seletor.value = idiomaPainel;
  document.documentElement.lang = idiomaPainel;
  for (const [atributo, prop] of [['i18n', 'textContent'], ['aria', 'ariaLabel'], ['placeholder', 'placeholder']]) {
    for (const no of document.querySelectorAll(`[data-${atributo}]`)) {
      localizar(no, msg(no.dataset[atributo]), prop);
    }
  }
  seletor.addEventListener('change', () => {
    idiomaPainel = seletor.value;
    document.documentElement.lang = idiomaPainel;
    try { localStorage.setItem(chaveIdioma, idiomaPainel); } catch { /* Só nesta aba. */ }
    for (const no of document.querySelectorAll('[data-traduzir]')) {
      for (const [prop, formatar] of bindings.get(no)) no[prop] = formatar(idiomaPainel);
    }
  });
}

function nomeSecao(rotulo, idioma) {
  const padrao = [
    ['Arquitetura', 'Architecture'],
    ['Usabilidade', 'Usability'],
    ['Referência', 'Reference'],
  ];
  const par = padrao.find(nomes => nomes.includes(rotulo));
  return par ? par[idioma === 'en' ? 1 : 0] : rotulo;
}

// A API e os processos de CLI emitem texto em português. Traduzir apenas mensagens
// conhecidas do Playsaurus, preservando caminhos, identificadores e erros externos.
const respostas = new Map([
  ['Informe um identificador.', 'Enter a project ID.'],
  ['Use apenas letras minúsculas, números e hífen, começando por letra ou número.', 'Use lowercase letters, numbers, and hyphens. Start with a letter or number.'],
  ['Informe o nome do produto.', 'Enter a project name.'],
  ['Informe o repositório do produto.', 'Select an application repository.'],
  ['Idioma padrão inválido. Use pt-BR, pt-PT, en ou es.', 'Invalid default language. Use pt-BR, pt-PT, en, or es.'],
  ['Caminho inesperado — exclusão abortada.', 'Unexpected path. Deletion canceled.'],
  ['Cache e temporários removidos.', 'Cache and temporary files cleared.'],
  ['Builds interno e cliente removidos.', 'Internal and customer builds deleted.'],
  ['Corpo da requisição grande demais.', 'Request body too large.'],
  ['[conexão com o painel interrompida]', '[dashboard connection lost]'],
  ['Etapa 1/3 · Lendo Markdown e montando o modelo de páginas...', 'Step 1/3 · Reading Markdown and building the page model…'],
  ['Etapa 2/3 · Gerando standalone interno...', 'Step 2/3 · Building the internal site…'],
  ['Etapa 3/3 · Gerando standalone cliente...', 'Step 3/3 · Building the customer site…'],
  ['Gerando build único para cliente + equipe...', 'Building the customer and internal sites…'],
  ['PDFs prontos. Os previews já podem baixá-los sem rodar outro build.', 'PDFs ready. Download them from the previews without rebuilding.'],
  ['Confira o caminho do repositório em `npm run painel`.', 'Check the repository path with `npm run painel`.'],
  ['Rode `npm run painel` e corrija o caminho.', 'Run `npm run painel` and correct the path.'],
  ['Mermaid não está instalado. Rode `npm install` antes de gerar a documentação.', 'Mermaid is missing. Run `npm install` before building the docs.'],
]);

const formatos = [
  [/^Já existe um produto com o id "(.+)"\.$/, 'A project with ID "$1" already exists.'],
  [/^A pasta (.+) já existe\.$/, 'Folder already exists: $1.'],
  [/^A pasta (.+) não existe\.$/, 'Folder does not exist: $1.'],
  [/^Produto "(.+)" não existe\.$/, 'Project "$1" does not exist.'],
  [/^Projeto desconhecido: (.+)$/, 'Unknown project: $1'],
  [/^Ferramenta desconhecida: (.+)$/, 'Unknown tool: $1'],
  [/^Ação desconhecida: (.+)$/, 'Unknown action: $1'],
  [/^Seção "(.+)" não existe em (.+)\.$/, 'Section "$1" does not exist in $2.'],
  [/^Já existe uma tarefa rodando \((.+)\)\. Aguarde terminar\.$/, 'Wait for the current task ($1) to finish.'],
  [/^Falha ao iniciar: (.+)$/, 'Could not start: $1'],
  [/^projeto\.json de "(.+)" não é um JSON válido: (.+)$/, 'Invalid JSON in $1/projeto.json: $2'],
  [/^projeto\.json de "(.+)": falta o campo "(.+)"\.$/, '$1/projeto.json: missing field "$2".'],
  [/^projeto\.json de "(.+)": "secoes" precisa ser uma lista não vazia\.$/, '$1/projeto.json: "secoes" must be a nonempty array.'],
  [/^projeto\.json de "(.+)": "baseUrl" precisa terminar com barra .+$/, '$1/projeto.json: "baseUrl" needs a trailing slash, e.g. "/docs/".'],
  [/^projeto\.json de "(.+)": cada seção precisa de "id" e "rotulo"\.$/, '$1/projeto.json: each section needs "id" and "rotulo".'],
  [/^projeto\.json de "(.+)": seção "(.+)" não existe em (.+)\.$/, '$1/projeto.json: missing section "$2" in $3.'],
  [/^projeto\.json de "(.+)": "idiomas" precisa ter "padrao" e uma lista "disponiveis"\.$/, '$1/projeto.json: "idiomas" needs "padrao" and a "disponiveis" array.'],
  [/^projeto\.json de "(.+)": idiomas.padrao precisa existir em idiomas.disponiveis\.$/, '$1/projeto.json: include idiomas.padrao in idiomas.disponiveis.'],
  [/^projeto\.json de "(.+)": existem locales duplicados em idiomas.disponiveis\.$/, '$1/projeto.json: duplicate locales in idiomas.disponiveis.'],
  [/^projeto\.json de "(.+)": cada idioma precisa de "locale" e "rotulo"\.$/, '$1/projeto.json: each language needs "locale" and "rotulo".'],
  [/^Gerando a documentação do (.+) — interno \+ cliente\.\.\.$/, 'Building internal and customer docs for $1…'],
  [/^Idiomas com tradução pendente, fora deste build: (.+)$/, 'Incomplete translations excluded from this build: $1'],
  [/^Traduções obrigatórias pendentes: (.+)\. Rode (npm run i18n:check -- .+) para ver os arquivos faltantes\.$/, 'Required translations pending: $1. Run $2 to list missing files.'],
  [/^Build interno: (.+)$/, 'Internal build: $1'],
  [/^Build cliente: (.+)$/, 'Customer build: $1'],
  [/^Build de (.+) não foi gerado\.$/, 'Missing build for $1.'],
  [/^Build não gerou (.+)$/, 'The build did not generate $1'],
  [/^O arquivo (.+) não é um build standalone válido do Playsaurus\.$/, '$1 is not a valid standalone Playsaurus build.'],
  [/^Imagem não encontrada em (.+)$/, 'Missing image in $1'],
  [/^Link quebrado em (.+)$/, 'Broken link in $1'],
  [/^(.+) terminou com código (.+)$/, '$1 exited with code $2'],
  [/^Capturando (.+) · (.+) → (.+)$/, 'Capturing $1 · $2 → $3'],
  [/^Falta (.+) com as credenciais da conta de demonstração\.$/, 'Missing $1 with demo account credentials.'],
  [/^Copie (.+) e preencha\.$/, 'Copy $1 and fill in the credentials.'],
  [/^Exportando a documentação do (.+) em PDF\.\.\.$/, 'Exporting $1 documentation to PDF…'],
  [/^Standalone pronto em (.+)$/, 'Standalone site ready at $1'],
  [/^Standalone não encontrado: (.+)$/, 'Standalone site not found: $1'],
  [/^Standalone inválido: playsaurus-data ausente em (.+)$/, 'Invalid standalone site: missing playsaurus-data in $1'],
  [/^Standalone inválido: playsaurus-data não pôde ser lido (.+)$/, 'Invalid standalone site: cannot read playsaurus-data $1'],
  [/^Standalone (.+) não contém idiomas para exportar\.$/, 'No languages to export in the $1 build.'],
  [/^  (.+): (\d+) páginas$/, '  $1: $2 pages'],
  [/^  sitemap.xml: (\d+) URLs públicas$/, '  sitemap.xml: $1 public URLs'],
  [/^Produto:\s+(.+)$/, 'Project:     $1'],
  [/^Repositório:\s+(.+)$/, 'Repository:  $1'],
  [/^Destino:\s+(.+)$/, 'Destination: $1'],
  [/^Build público não encontrado em (.+)$/, 'Customer build not found in $1'],
  [/^Substituindo (.+)\.\.\.$/, 'Replacing $1…'],
  [/^Artefato publicado: (.+)$/, 'Copied files: $1'],
  [/^Documentação publicada em (.+)$/, 'Documentation copied to $1'],
  [/^Falta o último passo, manual: publicar o (.+) pela plataforma de hospedagem\.$/, 'Next, deploy $1 through your hosting provider.'],
];

function traduzirLinha(linha) {
  if (respostas.has(linha)) return respostas.get(linha);
  if (/^\[(cliente|equipe)[/\]]/.test(linha)) {
    return linha.replace(/^\[cliente/, '[customer').replace(/^\[equipe/, '[internal')
      .replace(' páginas. Imprimindo...', ' pages. Printing…')
      .replace('Exportando a partir do standalone existente...', 'Exporting from the current build…')
      .replace('PDFs incorporados ao standalone.', 'PDFs added to the standalone site.');
  }
  for (const [formato, ingles] of formatos) {
    if (formato.test(linha)) return linha.replace(formato, ingles);
  }
  return linha;
}

function doServidor(texto) {
  const en = texto.split('\n').map(traduzirLinha).join('\n');
  return idioma => idioma === 'en' ? en : texto;
}

function anexarLog(linha) {
  const item = document.createElement('span');
  localizar(item, doServidor(linha + '\n'));
  document.querySelector('#logTexto').append(item);
}
