# Playsaurus reference

Look up commands, file locations, and dashboard labels for a Playsaurus project. For this project, replace `<id>` with `exemplo`. Run commands from the Playsaurus root.

## Commands

| Command | Result |
| --- | --- |
| `npm run painel` | Starts the local dashboard |
| `npm run build -- <id>` | Builds both editions |
| `npm run start -- <id>` | Builds and serves the internal site |
| `npm run serve -- <id>` | Serves an existing build |
| `npm run screenshots -- <id>` | Runs the project’s Playwright screenshot tests |
| `npm run pdf -- <id>` | Exports customer and team PDFs |
| `npm run publish -- <id>` | Replaces the application’s documentation folder with the customer build |
| `npm run i18n:init -- <id>` | Creates or refreshes pending translation files |
| `npm run i18n:check -- <id>` | Lists missing and unfinished translations |
| `npm run auditoria -- <id>` | Runs the optional project audit |
| `npm run videos -- <id>` | Runs the optional video workflow |

## Project files

| Path | Purpose |
| --- | --- |
| `projeto.json` | Project name, URLs, sections, languages, and publishing settings |
| `tema.css` | Theme variables |
| `docs/` | Markdown in the source language |
| `i18n/<locale>/` | Translated files with the same relative paths as the source |
| `static/` | Images and PDF files |
| `playwright/` | Login flow and screenshot tests |
| `.env` | Local credentials, excluded from Git |
| `output/interno/` | Full site for the team |
| `output/cliente/` | Site for customers |
| `.playsaurus/` | Temporary files and cache |

## Build output

- `index.html` contains the documentation, navigation, search, theme, and embedded assets.
- `help-index.json` contains page and FAQ data for in-app help.
- `sitemap.xml` lists canonical URLs in the customer edition when a public URL is available.
- `pdf/` contains the downloads available for this edition.

## Article paths

The file `docs/usabilidade/index.md` opens at `/docs/usabilidade`. A prefix such as `02-` controls sort order and drops out of the URL. For instance, `docs/usabilidade/02-login.md` opens at `/docs/usabilidade/login`.

In this example, the English translation of the same article would live in `i18n/en/usabilidade/02-login.md` and open at `/docs/en/usabilidade/login`.

Articles support headings, relative links, images, tables, code blocks, Mermaid diagrams, and callouts such as `:::info`, `:::warning`, and `:::danger`.

## Dashboard status labels

| Label | Meaning |
| --- | --- |
| **Saved locally** | The repository path is stored on this machine. |
| **Not configured** | No repository path is available for copying. |
| **Local** | The public URL still points to localhost. |
| **Internal only** | The section stays out of the customer build. |
| **Included** | The section appears in both editions. |
