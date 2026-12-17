# Help Center, step 2 — Connect the Playsaurus documentation

Use this prompt after [building the interface](HELP-CENTER-01-SETUP.md). It connects the published documentation to the Help Center home and Documentation pages. Tutorials remain independent.

This English edition requests `en` first. Keep the existing route names and JSON keys.

## Prompt

```text
Inspect the Help Center already implemented in this application. The visual layout, routes, and Tutorials page should already exist.

Connect the documentation published by Playsaurus. Use /docs/help-index.json as the sole documentation source.

Keep tutorial development separate. Never use articles as tutorials. Leave /ajuda/tutoriais untouched unless a shared-code change causes a technical issue that requires a fix there. Keep the Tutorials search field disconnected.

Derive content, names, routes, and behavior from the current project and its current help-index.json. Limit the integration to these five areas.

1. Home search
2. Home FAQs
3. Documentation search
4. Reference and Usability categories
5. Documentation article list

Keep articles out of application source code. Do not read Markdown directly or change the portal under /docs/.

1. LOAD THE PLAYSAURUS INDEX

Create one shared service or adapter for /docs/help-index.json. Reuse the application's query and caching infrastructure, including React Query, TanStack Query, SWR, or an equivalent library if available. Avoid duplicate requests across screens.

Locale

Use an English interface. Resolve the documentation in this order.

1. The en entry in porLocale
2. The entry for defaultLocale declared by the index
3. The flat paginas and faqs arrays if the index uses that format

Never invent translations for an unavailable locale.

Expected data

Page fields
- id
- titulo
- secao
- secaoId
- url
- publico
- headings
- resumo
- texto

FAQ fields
- pergunta
- resposta
- categoria
- publico
- ancora
- url

Inspect the actual help-index.json. Adapt the service to small differences in the available fields. Avoid assumptions about fields that do not exist.

Handle loading, errors with a retry action, and empty results.

2. FILTER BY AUDIENCE

Respect the publico field before generating search results, lists, categories, or counts.

- todos — visible to authenticated users who can access the Help Center.
- admin — visible only when the application can confirm an equivalent administrator role.

If there is no compatible administrator role, show only todos. Never infer permissions. This is a display filter. Private material must remain outside the published package.

3. HOME AND DOCUMENTATION SEARCH

Connect the existing search bars on /ajuda and /ajuda/documentacao. Leave /ajuda/tutoriais disconnected.

Return only articles and FAQs. A separate workflow will add tutorials later.

Searchable fields and suggested weights

Article field              Weight
Title (titulo)                12
Headings (headings)            7
Summary (resumo)               4
Section (secao)                3
Body (texto)                   1

FAQ field                  Weight
Question (pergunta)           12
Category (categoria)           5
Answer (resposta)              2

Normalization and ranking

Ignore case and accents. Normalize whitespace and split the query into terms. Every term must occur somewhere in the combined searchable fields of an individual result. Sort by descending score. Reuse an existing search implementation if it preserves this behavior.

Opening results

Open articles directly at page.url in a new tab. For FAQs, open the URL and anchor supplied by the index in a new tab. Use target="_blank" and rel="noopener noreferrer". Keep article rendering in the published portal.

4. POPULATE THE HOME FAQ SECTION

Preserve the layout of /ajuda. Populate “Frequently asked questions” exclusively from the faqs collection in help-index.json.

Description   Quick answers from the official <Project name> documentation.

Categories

Derive horizontal filter pills from faq.categoria. Give the selected category greater contrast. When the category changes, close any expanded answer, reset the list limit, and show only questions in the selected category.

Accordion

Each item displays the question and a right-aligned arrow. Reveal the answer when expanded. Use aria-expanded and keep at most one question open at a time.

Limit

Show up to six questions from the selected category initially. If more are available, provide “View all X questions” with the actual count. After expansion, offer “Show fewer questions”.

Use a subtle empty state when there are no published FAQs. Leave sample questions out.

5. POPULATE DOCUMENTATION CATEGORIES

On /ajuda/documentacao, populate only the existing two categories.

- Reference — secaoId === "referencia"
- Usability — secaoId === "usabilidade"

Exclude Architecture even if the index contains it.

Category cards

Derive each section name, actual accessible article count, and a short summary from the section landing page when available.

Identify the landing page from the index contract, secaoId, URL, and route. Prefer a page whose URL represents the section itself. Avoid relying on a physical filename extension.

Display the cards side by side on desktop and stack them on mobile. Selecting a card updates the list below it on the same page. Reset the initial article limit on each category change.

6. POPULATE THE ARTICLE LIST

Below the cards, show articles from the selected category. Use the category name as the section title.

Description   Open an article to read the published documentation.

Each row needs a simple document icon, the title, a short summary if available, and a right-aligned arrow.

Open page.url directly in a new tab using target="_blank" and rel="noopener noreferrer". Avoid intermediate article routes or embedded copies of the article.

Limit

Show up to ten articles initially. If there are more, offer “View all X articles” with the actual count. After expansion, offer “Show fewer articles”.

7. KEEP THE FULL DOCUMENTATION BUTTON

Keep “Open full documentation” directly below the search bar on the Documentation page. It should link to /docs/ in a new tab with target="_blank" and rel="noopener noreferrer". Preserve this direct link to the published portal.

8. LEAVE TUTORIALS UNCHANGED

The /ajuda/tutoriais page must retain the top bar, Back button, hero, visual search field, and empty “Your learning paths” and “Browse by topic” sections from step 1.

Do not load help-index.json on this route, display articles or FAQs, turn articles into tutorials, add tutorial cards, create modules, track progress, implement tours, or reuse the Documentation list here.

9. LOADING, ERROR, AND EMPTY STATES

Loading

Use a restrained skeleton or loading indicator consistent with the application.

Error

Show a short message with a “Try again” action. If /docs/ exists, keep “Open full documentation” available even when the index fails to load.

Empty

Describe the actual absence of content. For example, use “No FAQs have been published yet” or “No articles are available in this category”. Never fabricate entries.

10. ACCESSIBILITY

Support keyboard navigation and visible focus. Give search fields accessible labels. Use aria-expanded on accordions. Expose the selected state of FAQ filters and category cards to assistive technologies. Use rel="noopener noreferrer" on external links.

11. OUT OF SCOPE

Keep /docs/ unchanged. Do not duplicate index generation, read Markdown directly, hardcode article or FAQ content, expose Architecture, create internal article pages, or copy article bodies into TS, TSX, or JS files.

Leave Tutorials disconnected and empty. Use a single shared search service. Avoid hardcoded references to other products and never copy their text, categories, routes, or branding.

12. ACCEPTANCE CRITERIA

1. /ajuda retains the step 1 layout. Search finds real articles and FAQs. The FAQ section uses the index, derives its filters from the data, and initially shows up to six questions.
2. /ajuda/documentacao searches real articles and FAQs. “Open full documentation” remains below search. Only Reference and Usability appear, with accurate counts and real summaries where available. The selected category initially shows up to ten articles. Each opens its published URL in a new tab.
3. /ajuda/tutoriais looks unchanged, receives no index data, and contains no invented tutorials.
4. The shared service uses /docs/help-index.json as its sole documentation source.
5. The publico filter respects confirmed permissions.
6. All interface copy remains in English.
7. Republishing documentation in Playsaurus updates search, FAQs, and article lists without manual changes to application code.
8. No hardcoded references to unrelated products remain.

When finished, report only the files created and changed, the index service or adapter, the search integration points, the FAQ and article integration points, explicit confirmation that Tutorials remains disconnected, and any actual limitations.
```
