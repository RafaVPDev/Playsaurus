# Modular guided tours for complex applications

This guide describes a reusable approach to contextual tours in applications with real data, business rules, and role-based permissions. It covers safe interactions, reusable modules, and content versioning.

The approach originated in NasaMotor and was adapted for other products. It serves as an architecture and design reference for product, UX, engineering, QA, support, and domain specialists.

## Executive summary

**A guided tour teaches people how an operation works while leaving the decision to perform it in their hands.**

A tour can navigate, highlight controls, open read-only content, and switch views. It must respect permissions and handle missing data. It must never create or edit records, approve requests, make payments, publish changes, trigger synchronization, or otherwise change operational state.

Divide the content into independent modules with their own versions. Assemble those modules into a learning path for each role. Several roles can share a module without duplicating its content.

> A safe guided tour combines reusable modules into role-specific paths, adapts to the current application state, and explains business operations without performing them.

## 1. Problems this approach addresses

- Different roles need different onboarding paths, often with overlapping content.
- Long tutorials are difficult to complete, maintain, and version as a single unit.
- Real workflows involve empty lists, conditional permissions, asynchronous loading, and varying routes.
- Sensitive operations need explanations that leave production data untouched.
- People need to resume across sessions, review completed material, and discover updates.
- Contextual guidance needs a direct connection to in-depth documentation.
- A change to one screen or rule should be easy to reflect across affected paths.

## 2. Design principles

### 2.1 Explain business operations safely

| The tour may do this automatically | The tour must leave this to the user |
| --- | --- |
| Navigate to a safe route | Create or edit data |
| Scroll to an element | Save or submit forms |
| Open a record in read-only mode | Approve or reject requests |
| Switch tabs that only affect presentation | Record payments |
| View history, attachments, or details | Close, reopen, or cancel financial operations |
| Close a read-only dialog | Publish workflows or settings |
| Display a centered explanation | Grant or revoke access |
| Open documentation in a new tab | Change roles, balances, or settings |
| | Trigger synchronization or external processing |

**Rule of thumb** — If a click could change data, affect finances, alter permissions, or start external processing, explain what the click would do and leave the control untouched.

### 2.2 Use existing records

When a step needs an example, the tour may open an existing record the user already has permission to view. If no suitable record exists, explain the concept without creating sample data or pretending the record exists.

### 2.3 Expect different application states

A list may be empty. History may be unavailable. Records may be incomplete. The current role may grant partial access or hide the target entirely. A page may load slowly, the route may differ from the expected route, or a dialog may already be open or closed.

Treat these as normal conditions and decide how the tour should handle each one.

### 2.4 Let people leave

Preserve progress when someone closes the tour, changes pages, or interrupts the session. Avoid rolling back operations, forcing the previous route to reopen, or trapping users in the sequence.

### 2.5 Give each module a stable identity

Roles determine which modules appear in a path. A module such as Navigation, Expenses, or Delegations keeps the same identity and version across every path that uses it.

## 3. Architecture

Use the tour library for visual presentation. Keep application logic in a separate layer.

| Layer | Responsibility |
| --- | --- |
| Module catalog | Records each module’s key, title, version, main route, roles, availability, and readiness. |
| Role-based paths | Arrange existing modules in a useful order for each role or context. |
| Tour definition | Declares steps, targets, copy, routes, conditions, fallbacks, and help links. |
| Runner | Navigates, waits for the DOM, positions the spotlight, handles missing targets, and manages pause, resume, and completion. |
| Persistence | Stores progress by user, module, and version. |
| UI instrumentation | Provides stable `data-tour` targets and marks protected actions. |
| Knowledge base | Supplies detailed documentation for **Learn more** links. |

The reference implementation used **Driver.js** for spotlights and popovers. The application handled product-specific decisions outside the library.

## 4. Modules and learning paths

### 4.1 Define a module around a concept

A module teaches one concept. It may fit on a single page or span several routes. Use the learning goal and the workflow to decide where the module begins and ends. Menu structure is only one consideration.

### 4.2 Keep role-based paths manageable

An administrator’s path might include the following independent modules.

- Navigation
- Expenses
- Approvals
- Delegations
- Payments
- Archive
- Companies and access
- Users
- Cost centers
- Categories and subcategories
- Provisioning
- Consumption and processing

Another role can use a subset of these modules. A change to a shared module then reaches every relevant path.

### 4.3 Offer guided paths and topic browsing

| Entry point | Purpose |
| --- | --- |
| **Learning path by role** | Follow a sequence tailored to the work a person performs. |
| **Browse by topic** | Find or revisit one specific subject. |

Cards and tags can appear alphabetically for easy scanning. The path definition still determines the order in which modules run.

## 5. Operational safety

### 5.1 Mark protected business actions

Enforce the editorial rule in the interface. Mark sensitive controls so the runner can distinguish them from safe interactions.

```html
<button
  data-tour="payment.confirm"
  data-tour-business-action="true"
>
  Record payment
</button>
```

The runner can highlight this target and explain the consequences. It must prevent the tour from activating the payment action.

### 5.2 Limit automatic interaction to presentation

The tour may switch a display-only tab, open a read-only panel, close an informational dialog, navigate to a safe route, or scroll to a target. Verify that each interaction has no business side effects.

### 5.3 Restrict `beforeEnter`

Use `beforeEnter` to prepare the interface for the next step. It may open a read-only tab. It must never activate **Save**, **Approve**, **Sync**, **Grant access**, or equivalent actions.

## 6. Missing targets and unexpected states

Each step should specify what happens when its target is unavailable.

| Fallback | Use it when | Behavior |
| --- | --- | --- |
| `skip` | The step is optional or covers a minor detail. | Move on silently. |
| `explain` | The concept matters, but the relevant record or control is missing. | Show a centered explanation without a spotlight. |
| `pause` | An essential part of the interface is missing or the route is still unavailable. | Pause and preserve progress for later. |

### 6.1 When to use `explain`

A person can learn how to inspect an expense before the first expense exists. The same applies when a user list is empty, a company has no cost centers, synchronization has no history, or a filter returns no results.

Explain what would normally appear and how the person would use it. Keep the description accurate for the current state.

### 6.2 Wait for the DOM and asynchronous data

Set a finite wait time for targets that depend on asynchronous data. Essential layout elements may need more time. Give `explain` and `skip` steps shorter timeouts so the tour stays responsive.

## 7. Stable targets with `data-tour`

Use semantic identifiers. CSS classes, `nth-child`, visible text, internal DOM structure, and screen position can all change during routine interface updates.

```html
<input data-tour="company-users.search" />
<section data-tour="cost-centers.list"></section>
<button
  data-tour="company-access.grant"
  data-tour-business-action="true"
></button>
```

### 7.1 What makes a good target

- Its name describes the concept or action.
- Its identity stays stable when the layout changes.
- Its boundaries are small enough for a precise spotlight.
- It appears only where the tour needs it.
- Reusable components can optionally accept a `tourId` or `tourPrefix`.

### 7.2 Verify visual alignment

A technically correct selector can still produce an unclear highlight. Watch for oversized wrappers, scrolling inside dialogs, spotlights that cover multiple controls, and popovers positioned far from the relevant field.

Check both the spotlight boundaries and the popover position in the actual interface.

## 8. A step definition

The details vary by product. A useful step definition includes navigation, conditions, missing-target behavior, and links alongside the target and text.

```ts
type TourStep = {
  id: string
  route?: string
  target?: string
  title: string
  description: string
  missingTarget?: 'skip' | 'explain' | 'pause'
  condition?: (context) => boolean
  beforeEnter?: () => void | Promise<void>
  waitForTargetMs?: number
  helpArticleId?: string
}
```

Reserve `beforeEnter` for safe navigation and visual preparation.

At a minimum, the runner needs the current route, authenticated user, roles and permissions, module and version, saved progress, current UI state, and interaction safety policy.

## 9. Persistence, resuming, and versioning

Store progress on the backend.

| Data | Purpose |
| --- | --- |
| `module_key` | Stable module identity |
| `module_version` | Content version in progress or completed |
| `status` | In progress or completed |
| `current_step` | Where to resume |
| Timestamps | Start, last update, and completion times |
| Invitation state | Stored separately from tour progress |

### 9.1 User-facing states

- **Not started** means the person has never started this version.
- **In progress** means the person has completed part of the module.
- **Completed** means the person finished the current version.
- **Updated** means the person completed an earlier version and a newer one is available.

### 9.2 Continue, review, and view updates

- **Continue** resumes from the saved step.
- **Review** starts at the first step and preserves the previous completion record.
- **View update** opens the latest version of a previously completed module.

### 9.3 Let progress follow the person

In an application with multiple companies or contexts, the active company determines permissions and availability. The reference implementation associates learning progress with the person’s profile, allowing it to follow them between companies.

### 9.4 Combine pending writes

In a long tour, queuing every step can leave the backend several steps behind the interface. The reference implementation uses this strategy.

1. While a write is in progress, retain only the latest pending state.
2. Discard intermediate states that newer updates have superseded.
3. Wait for the final write to succeed before displaying the module as completed.

## 10. Manage invitations without overwhelming users

Track the initial invitation separately from learning progress.

- Wait until authentication, current context, and roles are resolved.
- Show an invitation only when at least one module is ready and available.
- Treat **Not now** as dismissal of that invitation.
- Avoid a series of pop-ups within one session.
- Avoid separate invitations for every module associated with an already recognized role.
- Consider another invitation for a genuinely new role or a significant update.
- If reading progress or invitation state fails, suppress the invitation until you can determine whether it is appropriate.

## 11. Connect tours to documentation with Learn more

A popover should answer **“What is this, and why does it matter right now?”** The linked article should explain the full rules, exceptions, scenarios, and details.

### 11.1 Resolve links from a single source

Use the official documentation index to resolve each help article’s published URL. The tour can then follow changes to the documentation without depending on the physical file structure.

### 11.2 Offer several links when appropriate

Modules covering approvals, categories and financial rules, accounting, provisioning, or integrations can offer different **Learn more** links at different steps. Keep each popover focused on the decision at hand.

## 12. Write steps that teach

Each step should answer at least one useful question.

- **Orientation** — Where am I?
- **Meaning** — What does this value represent?
- **Rule** — When does this apply?
- **Consequence** — What happens if I perform this action?
- **Connection** — How does this relate to another process?

### 12.1 Examples

| Avoid | Prefer |
| --- | --- |
| “Here is the search field.” | “Use search to find a record without paging through the entire list.” |
| “Click Save.” | “Saving applies these changes to this company. The tour leaves your changes unsaved.” |
| “This is the cost center.” | “Choose an active cost center belonging to the current company, even if you also work with other companies.” |
| Explaining every technical detail in the popover | Explain the immediate rule and provide a **Learn more** link. |

## 13. Suggested module structure

1. **Context** — Introduce the area and the learning goal.
2. **Navigation** — Identify the main tabs, lists, and filters.
3. **Finding information** — Show how to find records and interpret their status.
4. **Real example** — Open an existing record in read-only mode if available.
5. **Business rules** — Explain fields, dependencies, and consequences without modifying data.
6. **Sensitive actions** — Describe what each action would do while leaving it untouched.
7. **History and audit** — Show where to check what happened afterward.
8. **Closing** — Reinforce the main rule and let people stay on the page or return to Tutorials.

## 14. Common pitfalls

| Pattern | Why it causes problems |
| --- | --- |
| Creating demo data during a tour | Pollutes the live environment and may affect reporting or integrations. |
| Requiring users to perform a sensitive action | Turns a training exercise into a live operation. |
| Depending on CSS or layout selectors | Routine design changes can break the tour. |
| Building one long tour for each role | Duplicates content, complicates maintenance, and makes completion harder. |
| Putting an entire article in a popover | Makes contextual guidance difficult to scan. |
| Failing when no data exists | Turns a normal application state into a tour error. |
| Resetting progress during review | Erases history and obscures the original completion. |
| Queuing every progress update | Leaves the backend behind the interface. |
| Forcing users back to a route after they leave | Interrupts work and makes the tour feel difficult to escape. |

## 15. Prepublication checklist

### Content and user experience

- [ ] The module has a clear goal and a manageable length.
- [ ] Every step teaches something useful.
- [ ] Terminology matches the actual product.
- [ ] The spotlight aligns with its target.
- [ ] Complex rules have **Learn more** links.

### Safety

- [ ] Every `beforeEnter` hook is free of business operations.
- [ ] Sensitive buttons carry a protection marker.
- [ ] The tour creates no sample records.
- [ ] Existing records open in read-only mode.
- [ ] Automatic tab changes have no business side effects.

### Reliability

- [ ] Test empty lists.
- [ ] Test partial permissions.
- [ ] Account for slow loading.
- [ ] Assign an appropriate `skip`, `explain`, or `pause` fallback to every missing target.
- [ ] Verify that Back and Next keep dialogs and routes consistent.
- [ ] Confirm that completion is saved before returning to Tutorials.

### Maintenance

- [ ] `data-tour` identifiers are stable and meaningful.
- [ ] The module has an explicit version.
- [ ] Documentation links exist in the published index.
- [ ] The catalog accurately describes roles and availability conditions.
- [ ] Regression checks confirm that other modules still behave as expected.

## 16. Apply the approach to another product

The design works across frameworks and tour libraries. Keep responsibilities separate, whether or not you use React or Driver.js.

### Implementation steps

1. Map user roles and work goals.
2. Divide the product into reusable modules with specific learning goals.
3. Choose a spotlight and popover library.
4. Build an application-specific runner around it.
5. Create a central catalog of modules, versions, routes, roles, and readiness.
6. Add semantic targets to the interface.
7. Mark protected business actions explicitly.
8. Implement `skip`, `explain`, `pause`, and bounded waits for routes and DOM elements.
9. Persist progress by user, module, and version.
10. Store invitations separately.
11. Connect the knowledge base.
12. Release a pilot module.
13. Validate operational safety, resuming, and visual quality.
14. Expand into other domains using the same step contract.

### 16.1 What varies across products

| Product-specific details | Reusable approach |
| --- | --- |
| Roles, permissions, and rules | Module catalog and path composition |
| Routes and components | Step contract and semantic `data-tour` targets |
| Documentation articles | **Learn more** pattern |
| States and terminology | `skip`, `explain`, and `pause` |
| Backend and database tables | Progress by user, module, and version |
| Sensitive domain operations | Explain the consequences and prevent automatic execution |

## 17. Recommended metrics

Measure more than how many people reach the last step. Track the following indicators.

- Start rate by module and role
- Completion rate
- Resume rate
- Steps with the highest exit or pause rates
- Frequency of `explain` and `pause` fallbacks
- Clicks on **Learn more**
- Voluntary reviews of completed modules
- Runner errors
- Average wait time for a target

> A low completion rate can mean someone learned what they needed before reaching the end. Interpret the numbers alongside qualitative feedback and the work people were doing.

## 18. Governance

Guided tours are functional content inside the application. An outdated explanation can lead someone to make a mistake even when the software behaves correctly.

- Review affected modules whenever significant business rules change.
- Preserve or update `data-tour` identifiers during structural UI changes.
- Consider a version increment after meaningful content changes.
- Ask domain specialists to review financial rules, permissions, and integrations.
- Maintain backend authorization, validation, logging, and audit controls independently of the tour.

These guidelines cover architecture, user experience, and operational safety. They do not constitute legal or regulatory advice.

## 19. Template for a new module

| Field | Question to answer |
| --- | --- |
| Name and key | What concept will the module teach, and what is its stable identifier? |
| Version | Is this the first release or a significant update? |
| Roles | Who has access? Are there additional conditions? |
| Starting route | Where can the tour begin safely? |
| Objective | What should the learner understand by the end? |
| Essential steps | Which targets must exist? |
| Optional data | Which missing examples can use `explain`? |
| Protected actions | Which buttons and workflows must the tour never activate? |
| Documentation | Which articles explain the detailed rules? |
| Completion | Where should the tour leave the user, and what should the final message reinforce? |

## 20. Definition of done

- [ ] Domain specialists have reviewed the content and terminology.
- [ ] Stable targets are in place and visually verified.
- [ ] Business actions are protected.
- [ ] Empty states and partial permissions have been tested.
- [ ] Back, Next, pause, resume, review, and completion have been tested.
- [ ] Progress remains saved after completion.
- [ ] All **Learn more** links work.
- [ ] The module version and catalog are current.
- [ ] The tour creates or edits no business records.
- [ ] The module is available through the intended learning paths, topic browser, or both.

## 21. Presentation talking points

Use these seven points to summarize the approach in a meeting.

1. Independent, versioned modules form role-based paths.
2. A lightweight visual library handles presentation. A dedicated runner handles application logic.
3. Stable `data-tour` attributes identify targets.
4. The tour explains sensitive operations and prevents automatic execution.
5. The `skip`, `explain`, and `pause` fallbacks handle unpredictable application states.
6. Saved progress and separate invitations support resuming, reviewing, and discovering updated material.
7. Documentation links keep explanations short while giving readers access to detailed rules.

### Closing message

Treat guided tours as a learning system within the product. When an application handles multiple roles, permissions, real data, and sensitive operations, its learning system needs its own architecture, safety controls, versioning, and governance.
