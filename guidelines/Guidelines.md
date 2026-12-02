# Guidelines

Rules for anyone, human or AI, who edits the copy, data or look of this site. The site is a bilingual (EN/RU) reference for the SW Design Team: how a feature moves from brief to design review, which AI tools we use, and where things live.

Code structure, commands and deploy are in `CLAUDE.md` and `README.md`.

---

# Writing

## Voice

The site reads like a colleague explaining how things work, not like a corporate handbook.

- Short, plain sentences. One idea per sentence.
- Say what to do and where. "Tasks live in YouTrack, in the Design Team project group." not "Task management is handled via our tracking system."
- Use "we" and "our" for the team: "our method", "how we write tasks".
- Address the reader directly. In English use the imperative ("Share your work", "Run /cortana"). In Russian use informal **ты** and the imperative ("Выкладывай наработки", "увидишь весь цикл"). Never use "вы".
- Be concrete: real names, numbers, links, commands. "1 SP is about 4–5 hours, and one person has 16 SP per week."
- No hype or filler: no "seamless", "powerful", "leverage", "unlock", "revolutionary". No exclamation marks.
- Give the reason when a rule is not obvious: "Without it Maestro works, with less context about the code."
- Say who owns a fix when something is off: "If they differ, trust Summer 2025 and tell the team."

## Length and shape

| Element | Shape | Example |
|---|---|---|
| Page title | 1–3 words | `Team rhythm` / `Ритм команды` |
| Page subtitle | One sentence, says what the page is for | `Where things live in the design team, and where to go when you are stuck.` |
| Card or row label | A noun phrase or a short imperative | `Estimate a task`, `YouTrack token` |
| Card or row text | 1–2 sentences | `Count story points by the stages the task needs.` |
| Stage expectations | Two short sentences ending in full stops | `Options reviewed. Direction selected.` |
| Glossary definition | 1–3 sentences, starts with what the thing is | `Our unit for estimating a design task. …` |
| Button | Verb + object | `Open calculator`, `Open Maestro` |

Use sentence case everywhere ("Team rhythm", not "Team Rhythm"). Proper names keep their own casing: Maestro, SW Art Director, Motion Atlas, YouTrack, cAdmin, TopFX.

## Punctuation

- English copy: avoid em dashes. Use a full stop, a comma or a colon instead. Use the en dash only in ranges: `4–5 hours`, `12:00–12:30`.
- Russian copy: the em dash (—) is normal where Russian grammar needs it ("1 SP — примерно 4–5 часов").
- Quotes: «ёлочки» in Russian, ‘curly’ or "straight" in English, consistently within one string.
- Menu paths use `→`: `Profile → Account Security → Permanent Tokens`.
- Commands, file paths and token names stay in Latin and are not translated: `/studio-mobile`, `knowledge-base/examples/yt-tickets/`, `read_api`.

## Terms

- Keep our working vocabulary as the team says it. In Russian that means design and product loanwords: `ресерч`, `спека`, `вайрфрейм`, `драфт`, `скоуп`, `продакт`, `лейн`. Spell `ресерч` without ё.
- Do not translate product, tool and method names: Progressive JPG, Soft Glass, Maestro, Peer Review, Design Planning, JTBD, white-label.
- Each term the site relies on has one entry in the glossary (`glossary` in `src/app/App.tsx`). If you add a new term to the copy that a newcomer would not know, add a glossary entry too. Fill `match` with the exact spellings to underline; the first occurrence in each text block becomes a dotted, clickable term.
- Stage names are fixed: 01 Brief / Бриф, 02 Research / Ресерч, 03 Concepts & Drafts / Концепты и драфты, 04 Design / Дизайн, 05 Handoff to Dev / Передача в разработку, 06 Design Review / Дизайн-ревью. Stage 03 is the core stage; refer to it by number and name.

---

# Bilingual EN/RU

The site is fully bilingual. A reader must get the same content in either language.

1. **Every user-facing string exists in both languages.** No English-only or Russian-only cards, rows, steps or links. If you add something in one language, add it in the other in the same change.
2. **Same meaning, natural phrasing.** Translate the meaning, not word by word. Russian may be slightly longer, but keep the same facts, numbers, links and order.
3. **English is the default.** The language comes from `?lang=ru`, then the saved choice, then the browser. Do not hard-code one language anywhere.
4. **Use the existing patterns** (see `CLAUDE.md` for code):
   - `T('English', 'Русский')` for short pairs in `lostSections` and `rhythmSections`.
   - `{ en: '…', ru: '…' }` objects for text in `toolsData`, `glossary` and the `*Text` dictionaries.
   - `stagesData` has two parallel arrays, `en` and `ru`. Any change to one stage must be made in both arrays, at the same index, with the same `number`, links and structure.
5. **Names and identifiers are the same in both languages** unless a Russian name is already used by the team (for example `Генератор презентаций`).
6. **Internal links keep the language.** Build them with `linkTo()` / `navigate()` so `?lang=ru` survives. Links to our own site in docs use `…#/route?lang=ru` for the Russian version.

---

# Content structure

The site has four pages. Put new content where a reader would look for it, and do not repeat the same item on two pages; link instead.

| Page | Route | What belongs here | Data |
|---|---|---|---|
| AI Workflow | `#/workflow`, `#/workflow/table` | The six stages: what product and design expect at each one, the result, and AI-assisted steps | `stagesData` |
| Tools | `#/tools` | AI tools the team built or set up: what each does, which stages it helps, setup steps and links | `toolsData` |
| Team rhythm | `#/rhythm` | Regular meetings, Peer Review and team chats | `rhythmSections` |
| I'm lost | `#/lost` | Where things live: start-here links, YouTrack projects, Figma, the glossary | `lostSections`, `glossary` |

Rules:

- **A stage** has the same fields in both languages: title, subtitle, product and designer expectations, result, roles. AI-assisted steps go in `methodology`, design system rules in `rules`, a pointer to another page in `hint`.
- **A tool** has an `id` (kebab-case, used in `#/tools/<id>`), a `status` (`live` = people use it today, `wip` = in progress), the `stages` it helps with, a description and links. Setup steps go in `setup`, one action per step.
- **Rows** on the Lost and Rhythm pages have a label and one or two sentences. Use `to` for internal routes and `href` for external links. `meta` is for when ("Monday, 12:00–12:30"), `emoji` only where the team already uses one.
- **Links** go to the source of truth (YouTrack article, Figma team, tool URL), not to copies.
- **The SP calculator** keeps its numbers in line with the glossary: 1 SP ≈ 4–5 hours, 16 SP per person per week.
- `onboarding-mobile-designer.md` is a Russian onboarding draft that links to the site. When a route or page name changes, update its links too.

## What not to publish

The site is public by link (it is only `noindex`). Do not add passwords, tokens, credentials, personal phone numbers or private chat invite links. Say where to get them instead: "Access by password, the designers have it." The footer email is split in code on purpose, so keep it that way.

---

# Visual design

The site has its own small visual language. It does not use the shadcn components in `src/app/components/ui/`; those are leftovers from the Figma Make export.

- **Colours:** page background `#fbfbfd`, text `#1d1d1f`, secondary text `#6e6e73`, dividers `#d2d2d7`, cards white. The one accent is brand green `ACCENT = #007a3b` (use the constant). Use the accent for status and emphasis, not as decoration.
- **Type:** Work Sans for everything; Cormorant Garamond (light, 300) only for the big hero title. Base size 16px; secondary text 0.875rem.
- **Shapes:** large rounded cards (`rounded-3xl`) with a soft shadow; pill buttons and links (`pillBase`, `pillLink`).
- **Touch targets:** at least 44px on touch screens (`pointer-coarse:min-h-[44px]`).
- **Motion:** subtle fades and slides via `motion/react`. Everything runs inside `MotionConfig reducedMotion="user"`; respect `useReducedMotion()` for anything driven by scroll.
- **Layout:** works from phone width up, no horizontal scroll. Prefer flex and grid; absolute positioning only for decoration.
- **Accessibility:** real links (`<a href>`) for navigation, buttons for actions, visible focus, `aria-*` labels on icon-only controls, `lang` on `<html>` follows the selected language.
