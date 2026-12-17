# Using Playsaurus

Build the sample documentation, compare what your team and customers see, and try the workflow with your own application.

## Preview this guide locally

With Node.js 20 or later installed, open a terminal in the Playsaurus folder and run these commands.

```bash
npm ci
npm run start -- exemplo
```

Open the English guide on the local server, normally at `http://127.0.0.1:3000/docs/en/usabilidade`. You can edit `projetos/exemplo/i18n/en/usabilidade/index.md`, stop the server with Ctrl+C, and run the start command again to preview your changes.

## Use the dashboard

1. Run `npm run painel`. On Windows, you can also double-click `painel.bat`. Keep the terminal open.
2. Choose **English** in the upper right. The dashboard remembers the choice in this browser.
3. Select **Playsaurus** under **Project**. The small label `exemplo` is the ID used in terminal commands.
4. Confirm the application repository path with **Save** to enable the main actions. For a preview of this example, you can leave the path empty and select **Save**. Copying requires a real destination.

## Compare the two editions

Clear **Include Architecture in the customer site** and select **Build docs**. This setting changes `projeto.json`. The internal edition keeps the Architecture section.

- Open **Internal preview** and look for the Architecture link.
- Open **Customer preview** and verify that the link is gone. Only one preview server runs at a time.
- Restore the checkbox if you want Architecture in the example’s customer edition.

A preview opens in the dashboard language when that translation is complete. Use the portal’s own language menu to switch versions of an article.

## Start a project

Choose **+ New project…**, enter the repository path or its parent folder, and select **Find repositories**. The dashboard checks the folder and its immediate subfolders for `.git` or `package.json`. You only need `public/` when copying to the default destination.

Select a repository. Check the project ID and display name, enter the application URL, and keep `/docs/` if that is where the portal will be served. Choose a **Default language** for your source files and a brand color. Select **Create project**.

Edit the starter pages under `projetos/<id>/docs/`. Each section starts with `index.md`. Add a file such as `usabilidade/01-login.md` to create an article.

## Capture screenshots and export PDFs

Install Chromium with `npx playwright install chromium`. To capture an application, adapt the login flow and selectors in `playwright/` and fill in a local `.env` using `.env.example`. Use a demo account. Select **Tools** and then **Capture screenshots**.

Select **Export PDF** to create an A4 document for each edition and complete language. The example produces files such as `documentacao-cliente.en.pdf` and `documentacao-equipe.en.pdf`. Regenerate PDFs after changing the content or section visibility.

## Copy the customer site

Save the production origin under **Public URL** so the sitemap uses the correct hostname. Check the destination and the customer preview, including downloads. **Copy to repository** replaces the destination directory, usually `public/docs`. Confirm only when that folder contains generated documentation you intend to replace.

Review the changes in the application repository and deploy them through your usual hosting workflow.

## Manage local files

**Options** lets you open the project or output folder and clear the cache or builds. **Delete this project** removes the documentation source and generated files under `projetos/<id>/`. The application repository keeps its published copy.
