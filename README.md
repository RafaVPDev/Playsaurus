# Playsaurus

**English** · [Português (Brasil)](README.pt-BR.md)

Playsaurus turns one set of Markdown files into two documentation sites. Your team can read the full technical documentation, while customers see only the sections you choose to publish.

Use the local dashboard or the command line to preview both editions, capture screenshots with Playwright, and export PDFs in each supported language. The generated site includes navigation and search. You can serve it alongside your application as static files.

[Read the sample user guide](projetos/exemplo/i18n/en/usabilidade/index.md) · [Explore the architecture](projetos/exemplo/i18n/en/arquitetura/index.md) · [View a sample PDF](projetos/exemplo/static/pdf/documentacao-cliente.en.pdf)

## Try the example

Install [Node.js](https://nodejs.org/) 20 or later, then run the following commands. The example documents Playsaurus itself. You can preview it without an application repository or login credentials.

```bash
git clone https://github.com/RafaVPDev/Playsaurus.git
cd Playsaurus
npm ci
npm run start -- exemplo
```

Open [the English portal](http://127.0.0.1:3000/docs/en/) and select **Using Playsaurus**. The terminal prints the server address if you use a different port. The [Portuguese version](http://127.0.0.1:3000/docs/) uses the same build.

To try an edit, change the first paragraph of [the English guide](projetos/exemplo/i18n/en/usabilidade/index.md). Stop the server with **Ctrl+C**, run `npm run start -- exemplo` again, and refresh the browser.

## Compare the two editions

Run `npm run painel` from the repository root. On Windows, you can also double-click `painel.bat`. The dashboard opens at [127.0.0.1:4321](http://127.0.0.1:4321) by default. Keep the terminal open.

1. Choose **English** in the upper-right corner and select **Playsaurus** from **Project**. The ID of the sample project is `exemplo`.
2. Select **Save** beside **Project repository** to confirm the path for this session. For the sample, leave it blank and save. You only need a destination when you copy the site.
3. Clear **Include Architecture in the customer site** and select **Build docs**.
4. Open **Internal preview**. You should see **Playsaurus architecture** in the navigation.
5. Return to the dashboard and open **Customer preview**. The Architecture section should be gone. Opening a new preview stops the previous server.

The checkbox updates `projetos/exemplo/projeto.json`. Select it again to restore the sample configuration.

| Edition | Output folder | Contents |
| --- | --- | --- |
| Internal | `projetos/exemplo/output/interno/` | All sections |
| Customer | `projetos/exemplo/output/cliente/` | Sections eligible for publication |

## Document your application

Choose **Project → + New project…**. Enter the repository path (for example, `C:\Work\my-app`) or its parent folder (`C:\Work`) and select **Find repositories**. Playsaurus checks that folder and its immediate subfolders for `.git` or `package.json`.

You can build, preview, and export PDFs without a `public/` folder. The default copy destination requires `public/`. Changing the repository path on the sample card only changes where the sample is copied. Each project builds its own Markdown.

1. Select the repository and check its name and ID. The ID becomes the project folder name and the argument for CLI commands.
2. Enter the application URL, such as `https://example.com`. Keep the documentation path at `/docs/` if the portal will live at `https://example.com/docs/`.
3. Choose the source language and brand color, then select **Create project**.
4. Open `projetos/my-app/docs/` and replace the starter pages. Use your own project ID in place of `my-app`.

### Write a page

Each section starts with `index.md`. For example, create `projetos/my-app/docs/usabilidade/01-sign-in.md` with the following content.

```markdown
# Sign in

1. Open the application and select **Sign in**.
2. Enter your email address and password.
3. Select **Continue**. Your dashboard opens.

[Back to the user guide](./index.md)
```

The numeric prefix controls page order. The resulting URL is `/docs/usabilidade/sign-in`. You can use relative links, tables, code blocks, Mermaid diagrams, and callouts. Put images in `static/img/` and reference them as `![Sign-in screen](/img/sign-in.png)`.

### Control what customers see

In `projeto.json`, add `"publicar": false` to any object in `secoes` that should stay internal. The build excludes that section from the customer site. The article field `publico: admin` only filters help-center results. It does not restrict access.

**Review downloads before publishing.** Rebuild PDFs after changing visibility. An older PDF in `static/pdf/` can still contain material you removed from the website.

## Work in two languages

The **dashboard language** controls the interface. It starts in Brazilian Portuguese for Portuguese-language browsers and English otherwise. Your choice is saved in this browser. Switching languages leaves project files and unsaved form entries intact.

The **project language** determines the source Markdown and screenshots. The sample uses Brazilian Portuguese in `docs/` and English in `i18n/en/`. Both versions use the same file paths, as shown in the [sample configuration](projetos/exemplo/projeto.json).

To add a translation to your project, add its locale to `idiomas.disponiveis` in `projeto.json`. Keep the source locale in the list. Then run the following commands, translating the new files between steps.

```bash
npm run i18n:init -- my-app
# Translate the files in i18n/<locale>/ and remove PLAYSAURUS_TRANSLATION_PENDING.
npm run i18n:check -- my-app
npm run build -- my-app
```

Run `i18n:init` before editing. It can overwrite files that still contain the pending marker. Incomplete translations are skipped unless `idiomas.exigirTraducoes` is `true`, in which case the build fails. The dashboard opens a preview in the selected language when available and falls back to the project’s default otherwise.

## Automate screenshots and PDFs

Install Chromium once for these optional tasks.

```bash
npx playwright install chromium
```

For screenshots, copy the project’s `.env.example` to `.env`, enter demo credentials, and adapt the login flow and selectors in `playwright/` to your running application. Keep credentials out of version control.

```bash
npm run screenshots -- my-app
npm run pdf -- my-app
```

PDF export prints the generated documentation. It works without application credentials. To try PDF export on the included sample, run `npm run pdf -- exemplo`.

## Publish the customer site

Save the application repository path and the production **Public URL** in the dashboard. Review **Customer preview** and the downloadable PDFs before selecting **Copy to repository**.

> **This replaces the destination folder.** The default is `public/docs` inside the application repository. Keep hand-written files outside that folder.

The equivalent command is `npm run publish -- my-app`. It rebuilds both editions and copies only `output/cliente/`. Review the changes in the application repository and deploy through your usual hosting provider.

The package includes `index.html`, `help-index.json` for in-app help, PDFs when available, and `sitemap.xml` when a valid public URL is set. Configure your host to serve existing files first and route documentation page requests such as `/docs/en/usabilidade` to `/docs/index.html`. This keeps deep links working on refresh.

## Command reference

Run commands from the repository root. Replace `<id>` with a folder name under `projetos/`.

| Command | Purpose |
| --- | --- |
| `npm run painel` | Open the dashboard |
| `npm run start -- <id>` | Build and serve the internal site |
| `npm run build -- <id>` | Build both editions |
| `npm run serve -- <id>` | Serve the existing internal build |
| `npm run i18n:init -- <id>` | Create or refresh pending translations |
| `npm run i18n:check -- <id>` | Report missing or unfinished translations |
| `npm run screenshots -- <id> --locale=en` | Capture screenshots for one configured language |
| `npm run pdf -- <id>` | Generate PDFs for both editions |
| `npm run publish -- <id>` | Replace the destination with the customer site |

The [sample reference](projetos/exemplo/i18n/en/referencia/index.md) explains project files and optional tools. Local repository paths are stored in `caminhos.local.json`. Generated builds and temporary files live in each project’s `output/` and `.playsaurus/` folders.

## License

[MIT](LICENSE)
