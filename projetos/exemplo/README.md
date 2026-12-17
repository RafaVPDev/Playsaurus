# Playsaurus sample project

[English guide](i18n/en/usabilidade/index.md) · [Guia em português](docs/usabilidade/index.md)

This project documents Playsaurus in Brazilian Portuguese and English. From the [repository root](../../README.md), install dependencies with `npm ci` and run `npm run start -- exemplo`.

| Language | Local site | Source files | Sample PDF |
| --- | --- | --- | --- |
| English | [Open site](http://127.0.0.1:3000/docs/en/) | [i18n/en/](i18n/en/) | [Customer edition](static/pdf/documentacao-cliente.en.pdf) |
| Português (Brasil) | [Abrir portal](http://127.0.0.1:3000/docs/) | [docs/](docs/) | [Versão cliente](static/pdf/documentacao-cliente.pt-BR.pdf) |

## Update the sample

1. Edit the source page and its translation. Keep the same relative filename in both languages.
2. Run `npm run i18n:check -- exemplo`. Both languages must be complete for the bilingual preview.
3. Run `npm run build -- exemplo` to refresh the HTML, help index, and customer sitemap.
4. To update downloads, install Chromium with `npx playwright install chromium` and run `npm run pdf -- exemplo`. This regenerates the team and customer PDFs in both languages.

The sample includes Playwright templates for an application with a login page. Adapt the selectors and provide a local demo account before running screenshot tests.

For the full dashboard workflow and publishing instructions, see the [English README](../../README.md) or the [guia em português](../../README.pt-BR.md).
