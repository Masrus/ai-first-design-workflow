# AI-First Design Workflow

A bilingual (EN/RU) reference site for the SW Design Team: how a feature moves from brief to design review, which AI tools we use, and where to find things.

Live: https://masrus.github.io/ai-first-design-workflow/

## Pages

The site uses hash routes, so it works on GitHub Pages without a server.

| Route | What it shows |
|---|---|
| `#/workflow` | The six stages as cards |
| `#/workflow/table` | The same stages as a table |
| `#/workflow/stage-03` | Jumps to one stage (`stage-01` to `stage-06`) |
| `#/tools` | AI tools we built and set up |
| `#/tools/maestro` | Jumps to one tool card |
| `#/tools/sp-calculator` | The SP calculator |
| `#/rhythm` | Team rhythm: weekly meetings, Peer Review and the team chats |
| `#/lost` | "I'm lost": where things live in the team |
| `#/lost/terms` | Glossary |

Add `?lang=ru` to a route to open the Russian version. The site also picks the language from the browser and remembers the last choice.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:5173/ai-first-design-workflow/

## Deploy

```bash
npm run deploy
```

This builds the site and publishes `dist/` to the `gh-pages` branch. The source in `main` is not touched, so commit and push your changes separately.

The pages are marked `noindex, nofollow`. Search engines should skip them, but anyone with the link can open them.

## Where things are

- `src/app/data/` holds all site copy, in EN and RU, one file per section. To change a text, edit it here:
  - `workflow.ts`: the six stages (`stagesData`), the page lede and the workflow page labels
  - `tools.ts`: the tool cards (`toolsData`) and the Tools page labels
  - `rhythm.ts`: the Team rhythm page (`rhythmSections`)
  - `lost.ts`: the "I'm lost" page (`lostSections`)
  - `glossary.ts`: glossary terms (`glossary`) and the glossary panel labels
  - `calculator.ts`: the SP calculator stages, presets and labels
  - `ui.ts`: navigation and footer
  - `i18n.ts`: the `T(en, ru)` helper for bilingual strings
- `src/app/types.ts` describes the shape of that data.
- `src/app/App.tsx` holds the pages and components that render the data.
- `src/styles/theme.css` holds the base colours, corner radii and typography.
- `public/sp-calculator-main/` is the old standalone SP calculator. It is still served at `/sp-calculator-main/`.
