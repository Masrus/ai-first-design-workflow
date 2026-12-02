# CLAUDE.md

Guidance for Claude Code (and other agents) working in this repository.

## What this is

A bilingual (EN/RU) single-page reference site for the SW Design Team: the AI-first design workflow, AI tools, team rhythm and "I'm lost" pages. It started as a Figma Make export and is now a plain Vite + React 18 + Tailwind 4 app published to GitHub Pages.

Live: https://masrus.github.io/ai-first-design-workflow/

**Before changing any copy or content, read `guidelines/Guidelines.md`.** It defines the tone, the EN/RU rules, where content belongs and the visual rules.

## Commands

```bash
npm install
npm run dev      # http://localhost:5173/ai-first-design-workflow/
npm run build    # vite build into dist/
npm run deploy   # build, then publish dist/ to the gh-pages branch
```

There are no tests, linter or `tsconfig`. `npm run build` is the check: run it after every change and make sure it passes.

## Deploy

- `npm run deploy` runs `npm run build && gh-pages -d dist`. It pushes the built site to the `gh-pages` branch, which GitHub Pages serves.
- It does not commit or push source. Commit and push to `main` separately, ideally before deploying, so the live site matches `main`.
- Deploying publishes to everyone with the link. Only deploy when the person asks for it; opening a PR is not a reason to deploy.
- `base: '/ai-first-design-workflow/'` in `vite.config.ts` must match the repository name. Do not change it.

## Where things are

Almost everything is in **`src/app/App.tsx`** (one file, about 2,400 lines): routing, components, and all copy and data.

| Name in `App.tsx` | What it holds |
|---|---|
| `stagesData` | The six workflow stages, as two parallel arrays `en` and `ru` |
| `toolsData` | Tool cards on the Tools page |
| `lostSections` | The "I'm lost" page |
| `rhythmSections` | The Team rhythm page |
| `glossary` | Terms; `match` lists spellings that get auto-underlined by `<Gloss>` |
| `navText`, `toolsText`, `lostText`, `rhythmText`, `glossaryText`, `translations`, `workflowLede` | UI strings |
| `parseHash`, `App` | Hash routing and language state |
| `SpCalculator` | The SP calculator at `#/tools/sp-calculator` |

Other files:

- `src/styles/` – Tailwind entry, theme tokens and the Google Fonts import (Work Sans, Cormorant Garamond).
- `src/assets/logo.svg` – the header logo.
- `public/sp-calculator-main/` – the old standalone calculator, still served at `/sp-calculator-main/`. This is the copy that ships. `sp-calculator-main/` in the root is an older original; edit the one in `public/`.
- `onboarding-mobile-designer.md` – Russian onboarding draft that links to the site.
- `src/app/components/ui/`, `default_shadcn_theme.css` – unused Figma Make leftovers. Do not import them into the site and do not spend time on them.

## Routing and language

- Hash routes so the site works on GitHub Pages: `#/workflow`, `#/workflow/table`, `#/workflow/stage-0N`, `#/tools`, `#/tools/<tool-id>`, `#/tools/sp-calculator`, `#/rhythm`, `#/lost`, `#/lost/<section-id>`. A new deep link needs a matching `id` in the DOM (`stage-…`, `tool-…`, `lost-…`).
- Language: `?lang=ru` in the hash, else `localStorage.lang`, else the browser language. English is the default.
- Build internal links with `linkTo(path)` and move with `navigate(path)` from `useApp()`, so the language parameter is kept.

## Bilingual rules for code

- Every user-facing string needs both `en` and `ru`. Use `T('en', 'ru')` or `{ en, ru }` (`Record<Language, string>`), as the surrounding code does.
- When you edit a stage, edit `stagesData.en[i]` and `stagesData.ru[i]` together, and keep `number`, links and structure identical.
- Wrap free text that may contain glossary terms in `<Gloss>` so the terms get underlined.
- When you add a new term to the copy, add a `glossary` entry in both languages.

## Conventions

- Keep the single-file structure; add data to the existing arrays rather than new files, unless the person asks for a refactor.
- Use Tailwind classes and the existing constants (`ACCENT`, `pillBase`, `pillLink`, `lostCard`, `lostHeading`). Do not add a UI library.
- Animations use `motion/react` and must respect reduced motion.
- Keep `<meta name="robots" content="noindex, nofollow">` in `index.html`.
- Never add secrets, passwords or tokens to the site; it is public by link.
- Commit messages: short imperative summary, optionally with a `feat:` / `docs:` / `fix:` prefix, as in the git log.
- When you change routes, pages or deploy steps, update `README.md` too.
