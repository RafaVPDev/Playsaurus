# Playsaurus architecture

One Playsaurus installation can build documentation for several applications. Each project owns its Markdown, theme, configuration, screenshots, and downloads. All projects share the compiler and the portal code.

## From Markdown to a static site

The build reads Markdown and complete translations into a page model. Each page has a route, a section, a title, and text for search. Playsaurus uses this model to produce two editions, the help index, and the customer sitemap.

```bash
npm run build -- exemplo
```

The internal edition includes all sections. During packaging, the customer edition excludes sections marked with `"publicar": false` in `projeto.json`. Links to excluded pages lose their navigation targets. Check the surrounding text and linked assets before publishing.

Both editions run in the browser. The application serves the generated files, while Node.js and Playwright stay on the author’s machine.

## Components

| Location | Responsibility |
| --- | --- |
| `painel/` | Browser interface for projects, tasks, and live output |
| `scripts/painel.mjs` | Local Node.js server that starts builds, previews, and exports |
| `compartilhado/paginas.mjs` | Page model, routes, translations, and help index |
| `compartilhado/markdown.mjs` | Markdown rendering with markdown-it, links, images, and diagrams |
| `scripts/gerar-standalone.mjs` | Packages the runtime, content, and theme as a static site |
| `compartilhado/standalone/` | Navigation, search, language controls, and styles |
| `scripts/exportar-pdf.mjs` | Prints pages with Playwright and merges them with pdf-lib |
| `extras/` | Optional translation tools, audits, and video workflows |

## Project boundaries

Each project lives in `projetos/<id>/`. The source files belong in version control. Generated sites live in `output/interno/` and `output/cliente/`. The `.playsaurus/` folder contains temporary data, including browser sessions.

The dashboard saves machine-specific repository paths in `caminhos.local.json`. Publishing rebuilds the project and replaces `repositorio.destino` in the application repository with the contents of `output/cliente/`.

## Private content

Keep credentials in the project’s local `.env` file. Use environment variable names in shared configuration.

The `publico: admin` article field helps a help center filter results by audience. Anyone who can download the site can read content included in that build. Keep private pages in excluded sections and review exported PDFs separately.
