<!-- BEGIN:nextjs-agent-rules -->

# AGENTS.md

Instructions for AI coding agents (and humans) working in this repository.
These are defaults, not immutable laws. Deviate only with a clear reason, and say what the reason is.

---

## 1. Core Rules

### 1.1 Keep every file under 200 lines

**No source file should exceed 200 lines.** This applies to components, pages, hooks, services, styles, tests, and utilities.

- Split big files by responsibility: UI pieces into components, data access into services, reusable logic into hooks or helpers, validation into schemas, static content into data files.
- Treat 150 lines as a signal to review the file and look for a natural split.
- Do not cheat the limit with very long lines or artificial splits. Each file should have one clear purpose.
- **Exceptions are allowed only when splitting is unavoidable or would make the code harder to understand.** Examples: generated code, lockfiles, large static data or configuration tables, and one cohesive unit with no natural seam. Add a short comment at the top of the file explaining why it is over the limit, and mention it in your summary or PR.

### 1.2 Every section of a page is its own component

When building a website or any page made of visual sections (header, hero, features, pricing, testimonials, FAQ, call to action, footer, and so on):

- **Each section is its own component in its own file.** Never build a whole page in one file.
- The page file only **composes** sections in order. It should contain almost no markup or logic of its own.
- Repeated items inside a section (cards, list rows, plan tiers, FAQ entries) are their own small components, rendered from a list.
- Keep content (copy, links, image paths, list items) separate from layout where practical: pass it as props or keep it in a data file, instead of burying it in long markup.
- Name section components after what they are: `HeroSection`, `PricingSection`, `FaqSection`.

```
Page
├── HeaderNav
├── HeroSection
├── FeaturesSection
│   └── FeatureCard (repeated)
├── PricingSection
│   └── PricingCard (repeated)
├── FaqSection
│   └── FaqItem (repeated)
└── Footer
```

### 1.3 Reuse before you build

Before creating any component, hook, utility, style, or type:

1. Search the project for something that already does the job or nearly does. Check shared UI folders, the current feature or module, and existing utilities.
2. If something almost fits, extend it with a prop, option, or variant instead of making a near-duplicate.
3. Create something new only when nothing suitable exists, and put it where similar code already lives.
4. Never copy and paste a component to tweak it. Share one implementation.

Commonly reusable: buttons, inputs, form fields, badges, cards, modals, tables, page headers, empty states, loaders.

---

## 2. Working in This Repository

- **Read before writing.** Look at how similar code is already written (structure, naming, patterns, libraries) and follow it. Consistency beats personal preference.
- **Respect the existing stack.** Use the package manager, framework, styling approach, and libraries the project already uses. Detect them from lockfiles, config files, and `package.json` (or the equivalent). Do not introduce a second tool for the same job.
- **Stay in scope.** Do only what was asked. Do not mix in unrelated refactors, renames, or file moves.
- **Do not add dependencies casually.** Check whether the project already has a library for the need. If you add one, say why.
- **Do not invent things that are not defined.** If an API, type, environment variable, or design is missing, ask, or use a clearly marked placeholder and say so.
- **Ask when unsure.** A short question is cheaper than a wrong guess.

---

## 3. Project Commands

```bash
# install dependencies:
pnpm install

# run in development:
pnpm dev

# build for production:
pnpm build

# lint:
pnpm lint

# type check:
pnpm typecheck

# run tests:
pnpm test
```

Before reporting work as done, run the lint, type check, test, and build commands that exist, and report any failures honestly.

---

## 4. Code Quality

- **Naming:** use clear, descriptive names. Follow the casing conventions already used in the project. Files, components, functions, and constants should each be named consistently.
- **One purpose per unit.** A function does one thing. A component renders one thing. A file has one job.
- **Keep functions short and readable.** Prefer early returns over deep nesting.
- **No dead code.** Remove commented-out code, unused imports, unused variables, and leftover debug logs.
- **Types:** if the project uses a typed language or TypeScript, avoid `any` and untyped shortcuts. Use `unknown` for untrusted data until it is validated.
- **Comments explain why, not what.** Do not narrate obvious code.
- **Avoid premature abstraction.** Extract shared code after a real reuse pattern appears, not before.
- **Avoid magic values.** Name repeated numbers, strings, and colors, or move them to constants or design tokens.

---

## 5. UI and Frontend

- **Handle every state:** loading, empty, error, success, and disabled or pending. A feature is not finished until these are handled.
- **Responsive by default.** Layouts must work on small, medium, and large screens. Avoid fixed widths that clip on mobile. Tables need a mobile strategy.
- **Accessibility is part of correctness.**
  - Use semantic HTML (`button`, `nav`, `main`, `header`, `footer`, real headings in order).
  - Every form control has a label. Every meaningful image has alt text.
  - Everything interactive works with a keyboard and shows a visible focus state.
  - Do not rely on color alone to convey meaning.
- **Forms:** validate input, show clear error messages, prevent duplicate submissions, and keep what the user typed after a recoverable error.
- **Styling:** use the project's existing styling approach and design tokens. Do not hardcode one-off colors and spacing when a token or shared style exists.
- **Performance:** optimize and size images, lazy-load heavy parts, and paginate large lists.

### 5.1 Page stylesheets with Tailwind `@apply`

Each page or feature has its own stylesheet next to its components: `landing.css`, `about.css`, `contact.css`, and so on. Write these with Tailwind utilities through `@apply`, not with hand-written CSS properties.

- **Semantic classes in JSX, utilities in CSS.** Components use class names like `about-hero-title`. The Tailwind utilities live in the page stylesheet behind `@apply`, so the markup stays readable.
- **Prefix classes by page or section** (`about-`, `contact-`, `landing-`). Page stylesheets are global, and the prefix prevents collisions between pages.
- **Wrap rules in `@layer components`** so utility classes in JSX can still override them. Do not use `!important` or stacked selectors to win a specificity fight. If a rule is being overridden, find the conflicting rule and fix it there.
- **Tokens first, arbitrary values second.** Use theme tokens (colors, spacing, font sizes, radii) wherever they exist. Use arbitrary values such as `text-[clamp(34px,3.13vw,54px)]` or `grid-cols-[748fr_680fr]` only when no token fits, for example exact Figma measurements.
- **Add repeated values to the theme.** If a hex color or size appears in more than one place (brand indigo, slate text, card radius), define it once as a theme token. Do not repeat it as `text-[#62748e]` across files.
- **Mobile first.** Write the base style for small screens and add `md:` and `lg:` variants inside `@apply`.
- **Plain CSS only where Tailwind cannot express it:** keyframes, complex pseudo-selectors, vendor-specific rules. Add a short comment saying why.
- **Shared pieces live in one shared stylesheet** (container, eyebrow, buttons, section headings). Reuse them. Do not redefine them in each page file.
- **Keep each stylesheet under 200 lines.** If a page file grows past that, split it per section (`about-hero.css`, `about-team.css`) and import those from `about.css`.
- **Detect the Tailwind version first** (`package.json`, config files). In Tailwind v4, a separate CSS file that uses `@apply` or theme values needs `@reference "<path to the main stylesheet>";` at the top. In v3, `@apply` works directly.

Example:

```css
/* about-hero.css */
@reference "../../app/globals.css"; /* Tailwind v4 only; remove on v3 */

@layer components {
  .about-hero {
    @apply border-b border-slate-100 pt-32 pb-20;
  }
  .about-hero-grid {
    @apply grid items-center gap-12 lg:grid-cols-[748fr_680fr] lg:gap-[108px];
  }
  .about-hero-title {
    @apply text-[clamp(44px,4.225vw,73px)] leading-[1.123] font-semibold tracking-[-0.022em] text-slate-900;
  }
}
```

---

## 6. Data and State

- Keep state at the **narrowest level** that works: local first, then shared only when several parts truly need it.
- Fetch data in one clear place (a service, hook, or loader), not scattered through components.
- Never trust data from outside the app (user input, URLs, API responses). Validate it before use.
- Show friendly messages to users. Do not expose raw server errors.

---

## 7. Security

- **Never commit secrets** (API keys, tokens, passwords, private keys). Use environment variables and keep `.env` files out of version control.
- Commit an example env file (such as `.env.example`) listing variable names, never real values. Update it when you add a variable.
- Anything running in the browser is visible to the user. Never put secrets in client code.
- Hiding a button is not authorization. Enforce permissions on the server or backend.
- Sanitize or escape untrusted content before rendering it.
- Do not log passwords, tokens, or sensitive personal data.

---

## 8. Testing

- Test behavior that matters: business rules, validation, permissions, and important user flows.
- Test what the user sees and does, not internal implementation details.
- For every bug fix, consider adding a test that would have caught it.
- Do not commit tests that are skipped, flaky, or commented out without a note explaining why.
- Use the testing tools the project already has.

---

## 9. Git and Pull Requests

- Use focused branches and short, clear commit messages (for example `feat: add pricing section`, `fix: stop duplicate form submit`).
- Keep each change small and focused on one thing.
- Describe what changed and why. Include screenshots for visible UI changes and notes on how it was tested.
- Do not commit generated files, build output, or secrets.

---

## 10. Definition of Done

A task is done only when:

- The requirement is fully implemented.
- No file exceeds 200 lines without a documented reason.
- Page sections are separate components, and the page file only composes them.
- Existing components and utilities were reused where they fit.
- Loading, empty, error, and success states are handled.
- The UI is responsive and basic accessibility checks pass.
- Lint, type check, tests, and build pass (where they exist).
- No secrets, debug logs, commented-out code, or unused code remain.
- Any new dependency, placeholder, or deviation is mentioned in the summary.
- Page styles live in per-page stylesheets written with Tailwind `@apply`, with no `!important` and no repeated hardcoded values.
---

## 11. Anti-Patterns

| Do not | Do this instead |
|---|---|
| Build a whole page in one file | One component per section, composed by the page |
| Let files grow past 200 lines | Split into components, hooks, services, and helpers |
| Rebuild something that already exists | Search first, then reuse or extend it |
| Copy and paste a component to tweak it | Add a prop or variant to the original |
| Hardcode content deep inside markup | Pass it as props or keep it in a data file |
| Add a new library for a small task | Use what the project already has |
| Mix unrelated changes into one task | Keep changes focused |
| Ignore loading, empty, and error states | Treat them as part of the feature |
| Trust the client for security | Enforce rules on the server |
| Guess at missing requirements | Ask, or mark the assumption clearly |
| Write long utility strings inline or raw CSS properties in page stylesheets | Semantic class names in JSX, with `@apply` in the page stylesheet |
| Fix an override clash with `!important` or extra selectors | Find the conflicting rule and fix it at the source |
---

*Keep this file short and current. Update it when a recurring problem needs a new rule.*

<!-- END:nextjs-agent-rules -->
