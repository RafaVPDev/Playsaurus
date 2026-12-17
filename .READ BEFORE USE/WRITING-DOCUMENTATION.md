# Writing product documentation

This guide covers the content formats supported by Playsaurus V2. Replace `<id>` with your project ID when running commands.

## 1. Where to put your files

Write pages in the default language under `projetos/<id>/docs/`. Each section has its own folder.

```text
docs/
├── arquitetura/
├── usabilidade/
└── referencia/
```

Use `.md` files. Each section opens on its `index.md` page.

## 2. Page names and order

Prefix filenames with numbers to control the order of pages.

```text
usabilidade/
├── index.md
├── 01-getting-started.md
├── 02-sign-in.md
├── 03-dashboard.md
└── 10-settings.md
```

The build removes the number from the URL. For example, `02-sign-in.md` becomes `/usabilidade/sign-in` relative to the documentation root.

## 3. Basic article structure

Plain Markdown works for most articles.

```md
# Signing in

Sign in to access your dashboard and account settings.

## Sign in to your account

1. Open the sign-in page.
2. Enter your email address and password.
3. Select **Sign in**.

## Common problems

Describe relevant errors and limitations here.
```

Playsaurus uses the first level-one heading (`#`) as the page title. Omit the title from front matter.

## 4. When to use front matter

Add front matter only when you need metadata that affects how the product uses the page. Preserve the configuration keys and accepted values in every language.

### Help Center audience

```md
---
publico: admin
---

# Managing users
```

The supported values are `todos` (everyone) and `admin` (administrators). The Help Center can use this field to filter results. Anyone with access to the generated files can still read their contents.

### Administrator FAQ categories

```md
---
faq_admin:
  - Administration
  - Security
---

# Frequently asked questions
```

Match each entry to the category heading in that language.

## 5. Links between pages

Prefer relative links.

```md
See [Getting started](./01-getting-started.md).

Check [Permissions](../referencia/02-permissions.md).
```

You can link directly to a heading.

```md
[Reset your password](./02-sign-in.md#reset-password)
```

The build validates internal links. The customer edition disables links to sections excluded from that edition.

## 6. Headings and anchors

Organize articles with level-two and level-three headings.

```md
## Settings

### Users

### Permissions
```

Playsaurus generates anchors automatically. To keep an anchor stable when the heading changes, specify it explicitly.

```md
## Reset your password {#reset-password}
```

## 7. Images

Store images in `projetos/<id>/static/img/`. Reference them from `/img/` in Markdown.

```md
![Sign-in screen](/img/usabilidade/login.png)
```

Playsaurus embeds the required images in the standalone site. Automated screenshots usually go in `static/img/usabilidade/geradas/`.

## 8. Tables

Use standard Markdown tables.

```md
| Role | Can edit | Can view |
|---|---:|---:|
| Administrator | Yes | Yes |
| User | No | Yes |
```

## 9. Code blocks

Use fenced code blocks and specify the language.

````md
```json
{
  "ativo": true
}
```
````

## 10. Mermaid

Use a Mermaid diagram when readers can follow a process more easily as a diagram than as a written explanation. Use diagrams selectively.

````md
```mermaid
flowchart LR
  A[Sign in] --> B[Dashboard]
```
````

## 11. Notes and warnings

Playsaurus supports simple callouts.

```md
:::info
Add useful background here.
:::

:::warning Before you continue
Explain the risk and what the reader can do to avoid it.
:::
```

Supported types are `note`, `tip`, `info`, `warning`, `caution`, and `danger`.

## 12. What belongs in each section

### Architecture

Write for the technical team. Cover the system overview, technology stack, key dependencies, authentication and authorization, database, integrations, technical workflows, significant decisions, security, and operations.

If you exclude Architecture from publication in the dashboard, it remains in the internal build and disappears from the customer site.

### Usability

Organize the content around what users want to accomplish. Cover getting started, signing in, navigating the application, using key screens and features, following procedures, understanding errors, and troubleshooting. Use the terms readers see in the product.

### Reference

Make it easy to look up terms, permissions, product rules, frequently asked questions, limits, and important behavior.

## 13. FAQ format

Playsaurus automatically recognizes a page named `perguntas-frequentes.md`. Keep this filename even when writing in English. Use `##` for categories and `###` for questions.

```md
# Frequently asked questions

## General

### How do I sign in?

Open the sign-in page, enter your credentials, and select **Sign in**.

## Administration

### How do I remove a user?

Open user management, select the user, and choose the removal action.
```

If an entire category applies only to administrators, add its exact heading to `faq_admin` in the front matter.

## 14. Translations

The source language lives in `docs/`. Mirror its file structure for each translation.

```text
docs/usabilidade/02-login.md
i18n/en/usabilidade/02-login.md
i18n/es/usabilidade/02-login.md
```

Configure additional locales in `projeto.json`, then generate the starter files.

```bash
npm run i18n:init -- <id>
```

Translate the files and remove the `PLAYSAURUS_TRANSLATION_PENDING` marker when each page is ready. Running initialization again can overwrite files that still have this marker.

```bash
npm run i18n:check -- <id>
```

Preserve links, image paths, explicit anchors, and functional metadata.

## 15. Check your work as you write

In the dashboard, select **Build docs**, then **Internal preview** or **Customer preview**. For an internal preview from the terminal, run these commands.

```bash
npm run build -- <id>
npm run serve -- <id>
```

Before publishing, check navigation, internal links, images, light and dark themes, the customer edition, PDFs where applicable, and all configured translations.

## 16. Publish the customer site

Publishing copies only `projetos/<id>/output/cliente/` into the application repository. The source files stay in Playsaurus. Check the destination carefully because publishing replaces that folder.

```bash
npm run publish -- <id>
```

## 17. A final check

A useful page answers four questions quickly.

1. **What is this for?**
2. **How do I use it?**
3. **What could go wrong?**
4. **Where can I learn more?**

Cut passages that do little to help readers complete a task or understand the product.
