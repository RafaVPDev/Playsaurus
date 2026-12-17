# Playsaurus

[English](README.md) · **Português (Brasil)**

Ferramenta local para manter documentação de vários produtos e publicar um portal
standalone dentro de cada aplicação.

O fluxo principal é simples:

```text
Markdown → Playsaurus → output/interno + output/cliente → publicação
```

O Playsaurus compila Markdown diretamente. O artefato publicado não depende de
React, Docusaurus ou de um servidor especial.

## Começando

Instale o [Node.js](https://nodejs.org/) 20 ou superior. Para ver o exemplo sem configurar um repositório de destino ou uma conta de demonstração, execute estes comandos.

```bash
git clone https://github.com/RafaVPDev/Playsaurus.git
cd Playsaurus
npm ci
npm run start -- exemplo
```

Abra [o portal em português](http://127.0.0.1:3000/docs/) ou [em inglês](http://127.0.0.1:3000/docs/en/). Para ver uma alteração, edite [o guia de uso](projetos/exemplo/docs/usabilidade/index.md), encerre o servidor com **Ctrl+C** e execute `npm run start -- exemplo` novamente.

## Painel

Execute `npm run painel` ou abra `painel.bat` no Windows. O endereço padrão é [127.0.0.1:4321](http://127.0.0.1:4321). Mantenha o terminal aberto.

1. Escolha **Português (Brasil)** ou **English** no canto superior direito. O navegador guarda a preferência. O idioma da documentação é uma configuração separada.
2. Selecione **Playsaurus** e confirme o caminho com **Salvar**. Para testar o exemplo, pode deixar o campo vazio e salvar.
3. Desmarque **Publicar a Arquitetura no site do cliente** e clique em **Gerar build**.
4. Compare **Visualizar (interno)** e **Visualizar (cliente)**. A seção de arquitetura aparece apenas na versão interna. Marque a opção novamente para restaurar o exemplo.

Para criar seu próprio projeto, selecione **+ Novo projeto…**, informe o caminho do repositório ou da pasta que o contém e clique em **Procurar**. O painel procura `.git` ou `package.json` nessa pasta e nas subpastas imediatas. A pasta `public/` só é necessária para copiar o site para o destino padrão. O caminho no cartão do exemplo só altera o destino da cópia. Confira o identificador, a URL, o caminho, o idioma padrão e a cor antes de criar.

Para PDFs e screenshots, instale o Chromium com `npx playwright install chromium`. Para capturar telas, adapte os seletores em `playwright/`, copie `.env.example` para `.env` na pasta do projeto e configure uma conta de demonstração.

## Comandos principais

| Comando | O que faz |
|---|---|
| `npm run painel` | Abre o painel local |
| `npm run start -- <id>` | Gera e abre o preview |
| `npm run build -- <id>` | Gera interno + cliente |
| `npm run serve -- <id>` | Serve o standalone já gerado |
| `npm run screenshots -- <id>` | Captura screenshots do produto |
| `npm run pdf -- <id>` | Gera PDFs cliente/equipe |
| `npm run publish -- <id>` | Publica `output/cliente` no repositório do produto |

Ferramentas pouco usadas continuam disponíveis por CLI:

```bash
npm run i18n:init -- <id>
npm run i18n:check -- <id>
npm run videos -- <id>
npm run auditoria -- <id>
```

## Estrutura de um projeto

Tudo que pertence a um produto fica em `projetos/<id>/`:

```text
projetos/<id>/
├── projeto.json
├── tema.css
├── docs/                    # idioma padrão
├── i18n/                    # traduções
│   ├── en/
│   └── es/
├── static/                  # imagens e PDFs fonte
├── playwright/              # screenshots
├── output/
│   ├── interno/
│   └── cliente/
└── .playsaurus/             # temporários/cache descartáveis
```

`output/` pode ser regenerado. `.playsaurus/` pode ser apagado a qualquer
momento sem perder fonte da documentação.

## Documentação

Use arquivos `.md`. O `index.md` é a página inicial de uma seção. As demais
páginas devem usar prefixo numérico quando a ordem importar:

```text
docs/usabilidade/
├── index.md
├── 01-primeiros-passos.md
├── 02-login.md
└── 03-dashboard.md
```

O prefixo numérico não entra na URL final.

As regras completas para escrever conteúdo estão em:

```text
.LER ANTES DE USAR/COMO-PREENCHER-A-DOCUMENTACAO.md
```

## Idiomas

O idioma padrão vive em `docs/`. Cada tradução repete a mesma árvore diretamente
sob `i18n/<locale>/`:

```text
docs/usabilidade/02-login.md
i18n/en/usabilidade/02-login.md
i18n/es/usabilidade/02-login.md
```

Adicione os idiomas a `idiomas.disponiveis` no `projeto.json`. O comando abaixo cria os arquivos de tradução. Ele pode sobrescrever arquivos que ainda tenham o marcador de pendência.

```bash
npm run i18n:init -- <id>
```

Enquanto um arquivo contém `PLAYSAURUS_TRANSLATION_PENDING`, aquele locale não é
considerado completo. Remova o marcador ao traduzir e confira com `npm run i18n:check -- <id>`. Idiomas incompletos ficam fora do build. Se `idiomas.exigirTraducoes` for `true`, uma pendência interrompe o build.

## Interno x cliente

O mesmo conjunto de páginas gera dois artefatos:

```text
output/interno/   todas as seções
output/cliente/   somente seções publicáveis
```

No `projeto.json`, uma seção com:

```json
{
  "id": "arquitetura",
  "publicar": false
}
```

continua disponível internamente, mas não entra no portal do cliente.

O campo `publico: admin` dentro de um artigo tem outro objetivo: ajuda a Central
de Ajuda a filtrar resultados por perfil. Ele não é uma barreira de segurança.
Conteúdo sigiloso deve ficar fora do build cliente por seção.

## Saída

Cada build standalone contém, conforme aplicável:

```text
index.html
help-index.json
sitemap.xml          # cliente
pdf/
```

O `index.html` contém navegação, busca, tema, idiomas, artigos e imagens
necessárias para o portal.

## Publicação

**A cópia substitui a pasta de destino.** Confira o caminho, a URL pública e a versão cliente antes de copiar. Gere os PDFs novamente após mudar a visibilidade de uma seção. A hospedagem deve servir os arquivos existentes e encaminhar as rotas de páginas para `/docs/index.html`.

`npm run publish -- <id>` atualiza o build e copia somente `output/cliente/` para
`repositorio.destino` do produto, normalmente `public/docs`.

O caminho local do repositório pode variar por máquina e é salvo em
`caminhos.local.json`, que não deve ser versionado.

## Novo projeto

O painel cria o esqueleto mínimo:

```text
projetos/<id>/
├── projeto.json
├── tema.css
├── docs/<secao>/index.md
├── static/img/usabilidade/geradas/.gitkeep
├── playwright/
├── .env.example
└── README.md
```

Não é necessário configurar formato de output: o Playsaurus sempre gera
standalone.

## Extras

Recursos que não participam do build normal ficam em `extras/`:

```text
extras/
├── auditoria/
├── i18n/
└── video/
```

Screenshots permanecem no fluxo principal porque servem diretamente à produção
da documentação.
