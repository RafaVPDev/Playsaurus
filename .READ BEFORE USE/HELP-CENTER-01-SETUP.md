# Help Center, step 1 — Build the interface

Use this prompt first. It creates the Help Center pages, routes, and visual layout. [Step 2](HELP-CENTER-02-CONNECT-DOCS.md) connects the published documentation.

This English edition uses English interface copy and keeps the original route names. The Tutorials page stays empty until a separate tutorial system is ready.

## Prompt

```text
Inspect the current application before changing any files.

Build a Help Center within the application. Reuse its design system, router, components, typography, icons, and conventions.

Limit this step to the structure, routes, components, and appearance. Leave /docs/help-index.json disconnected. Do not read articles, fabricate FAQs or tutorials, or implement the tutorial engine. We will connect documentation in a separate step.

1. GENERAL REQUIREMENTS

- Write all interface text in English.
- Identify the actual product name and substitute it for <Project name> wherever needed.
- Remove references to unrelated products, sample systems, and external projects.
- Reuse the existing design system and architecture. Keep authentication, permissions, application shell, and navigation intact.
- Use short, direct copy.
- Use light neutral surfaces, thin borders, slightly rounded corners, and generous whitespace. Avoid decorative gradients, unnecessary illustrations, and distracting effects.
- Make the Help Center feel native to the application.

Prepare the interface to receive external data later. It must work before the documentation is published.

2. ROUTES

Use the existing router. Reuse equivalent routes if they already exist.

- /ajuda — Help Center home
- /ajuda/tutoriais — Tutorials and guided tours
- /ajuda/documentacao — Documentation

Keep all three pages inside the existing authenticated layout. Add a Back button on the Tutorials and Documentation pages that returns to /ajuda.

3. REUSABLE COMPONENTS

Share the common layout across all three pages. Follow the conventions of the current stack. Provide reusable components for at least the following elements.

- Help Center hero
- Search bar
- Navigation card
- Section heading
- Subtle empty state
- FAQ list and accordion
- Article row

Design the search bar so it can accept a result source later. It should support typing and focus without querying documentation or tutorials. Leave results empty.

4. HOME — /ajuda

Top bar

Title         Help Center
Subtitle      Tutorials and documentation for <Project name>

Hide the application's usual global search in this bar if it competes visually with the Help Center search.

Hero

Use a large, light, neutral area with centered content and a simple help or discovery icon.

Heading       How can we help?
Description   Learn to use <Project name> with guided tours or browse the published documentation.
Placeholder   Search tutorials, articles, and FAQs…

Center a wide search field below the description. Keep it disconnected from all data sources during this step.

Navigation cards

Place exactly two cards directly below search. Display them side by side on desktop and stack them on mobile.

Card 1

Title         Tutorials and guided tours
Description   Learn the main features step by step with interactive paths tailored to your role.
Action        Browse tutorials
Destination   /ajuda/tutoriais

Card 2

Title         Documentation
Description   Search articles and open the official guides for <Project name>.
Action        Browse documentation
Destination   /ajuda/documentacao

Both cards may use a subtle “Available” badge.

Frequently asked questions

Place this section below the main content.

Heading       Frequently asked questions
Description   Quick answers from the official <Project name> documentation.

Reserve space for horizontal category filters, an accordion container, and a future control to expand or collapse the list.

Leave categories and questions empty. Do not hardcode answers or connect help-index.json. If the layout needs a placeholder, use a discreet neutral empty state.

5. DOCUMENTATION — /ajuda/documentacao

Top bar

Title         Documentation
Subtitle      Articles and guides for <Project name>
Button        Back
Destination   /ajuda

Hero

Use a simple book or document icon.

Heading       Find the information you need
Description   Search the entire Help Center or browse documentation by category.
Placeholder   Search tutorials, articles, and FAQs…

Reuse the Help Center search bar directly below the description. Leave article search disconnected.

Full documentation button

Place a working “Open full documentation” button directly below search. Link to /docs/ in a new tab with target="_blank" and rel="noopener noreferrer". This button must work in step 1.

Category browser

Heading       Browse by category
Description   Choose a documentation area to see its guides.

Prepare exactly two category cards, Reference and Usability. Exclude Architecture. The cards can exist before integration. Leave counts, summaries, and articles empty until the data is available.

Display both cards side by side on desktop and stack them on mobile. Selecting a card should prepare the area beneath it to display that category’s articles.

Article list

Create the empty list structure. Each row will need a simple document icon, title, short summary, and right-aligned arrow or indicator. Do not create sample articles.

6. TUTORIALS — /ajuda/tutoriais

The tutorial system belongs to a separate workflow. Create only the page layout. Keep documentation data and sample tutorials out of this page.

Top bar

Title         Tutorials and guided tours
Subtitle      Interactive paths to help you learn the application
Button        Back
Destination   /ajuda

Hero

Use a simple learning or tutorial icon.

Heading       Learn at your own pace
Description   Explore guided paths and topics to learn the main features of <Project name>.

Keep the search bar at the top for visual consistency. Leave it disconnected from tutorial and documentation data.

Below the hero, create exactly two sections.

Heading       Your learning paths
Description   Follow a complete path to learn the application's main tasks.

Leave this section empty. Omit cards, modules, progress indicators, demo data, and sample tutorials.

Heading       Browse by topic
Description   Find a specific topic when you only need help with one task.

Leave this section empty as well. Prepare the layout for the future tutorial engine without prominent “under construction” messages.

7. VISUAL LAYOUT

Keep the following order on each page.

Help Center
1. “How can we help?” and search
2. Tutorials and guided tours card, then Documentation card
3. Frequently asked questions with an empty data container

Documentation
1. Back
2. “Find the information you need”, search, and Open full documentation
3. Browse by category with Reference and Usability
4. Empty article list until step 2

Tutorials and guided tours
1. Back
2. “Learn at your own pace” and search
3. Your learning paths, empty
4. Browse by topic, empty

Use generous spacing, white or pale gray surfaces, thin borders, subtle corner radii, simple icons, compact bold headings, short descriptions, wide centered search, and restrained cards. Keep the visual hierarchy clear at every screen size.

8. ACCESSIBILITY

- Support keyboard navigation and visible focus.
- Use type="button" where appropriate.
- Give search fields accessible labels.
- Use aria-expanded on accordion controls.
- Use rel="noopener noreferrer" for external links.
- Keep all content available on smaller screens.

9. OUT OF SCOPE

Do not fetch /docs/help-index.json, read Markdown, hardcode FAQs or articles, or create dummy documentation lists. Do not create tutorials or connect either search source. Exclude Architecture. Leave /docs/ unchanged and avoid duplicating the documentation portal inside the application. Never copy another product's text, names, routes, or branding.

10. ACCEPTANCE CRITERIA

Verify all of the following before reporting completion.

1. /ajuda includes the top bar, “How can we help?” hero, search, both navigation cards, and the FAQ layout.
2. /ajuda/documentacao includes Back, the hero, search, a working Open full documentation button, Reference and Usability cards, and an empty article list.
3. /ajuda/tutoriais includes Back, the hero, search, and empty Your learning paths and Browse by topic sections.
4. No fabricated content appears anywhere.
5. Documentation data remains disconnected.
6. All interface copy is in English.
7. The design matches the existing application.
8. No hardcoded text, visual elements, or structures reference another project.

When finished, report only the files created, files modified, routes added, reusable components created, and any actual limitations encountered.
```
