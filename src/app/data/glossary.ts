import type { GlossaryTerm } from '../types';

export const glossary: GlossaryTerm[] = [
  {
    id: 'sp',
    term: { en: 'SP (story points)', ru: 'SP (story points)' },
    match: ['SP'],
    def: {
      en: 'Our unit for estimating a design task. 1 SP is about 4–5 hours, and one person has 16 SP per week. SP predict volume; do not convert them to hours.',
      ru: 'Наша единица оценки дизайн-задачи. 1 SP — примерно 4–5 часов, на человека приходится 16 SP в неделю. SP предсказывают объём, в часы их напрямую не переводят.'
    }
  },
  {
    id: 'core-stage',
    term: { en: 'Core stage', ru: 'Основной этап' },
    match: ['Core Stage', 'Основной этап'],
    def: {
      en: 'Stage 03, Concepts & Drafts. It sets our process apart from a usual one: the direction is chosen and agreed with the team before any final design.',
      ru: 'Этап 03, «Концепты и драфты». Он отличает наш процесс от обычного: направление выбирается и согласуется с командой до финального дизайна.'
    }
  },
  {
    id: 'progressive-jpg',
    term: { en: 'Progressive JPG', ru: 'Progressive JPG' },
    match: ['Progressive JPG'],
    def: {
      en: 'Our method for stage 03. The design gets sharper in passes (block diagram, page wireframes, AI draft), like a progressive JPG loading from blurry to sharp.',
      ru: 'Наш метод для этапа 03. Дизайн проясняется проходами (блок-схема, схемы страниц, AI-драфт), как progressive JPG загружается от размытого к чёткому.'
    }
  },
  {
    id: 'soft-glass',
    term: { en: 'Soft Glass', ru: 'Soft Glass' },
    match: ['Soft Glass'],
    def: {
      en: 'Our 3D illustration style: one isolated object made of frosted translucent glass or glossy jelly acrylic, with glowing edges and soft studio light. The main colour is brand green #009345.',
      ru: 'Наш стиль 3D-иллюстраций: один изолированный объект из матового прозрачного стекла или глянцевого акрила, со светящимися краями и мягким студийным светом. Основной цвет — брендовый зелёный #009345.'
    }
  },
  {
    id: 'maestro',
    term: { en: 'Maestro', ru: 'Maestro' },
    match: [],
    def: {
      en: 'Our AI product assistant on top of Claude Code. It takes a feature from research to a spec, wireframes and published tasks.',
      ru: 'Наш AI-ассистент для продукта поверх Claude Code. Ведёт фичу от ресерча до спеки, вайрфреймов и опубликованных задач.'
    }
  },
  {
    id: 'lane',
    term: { en: 'Studio lane', ru: 'Лейн (lane)' },
    match: [],
    def: {
      en: 'One track of Maestro Studio for one kind of UI: mobile, desktop, cadmin, store, general or product. Each lane has its own command, for example /studio-mobile.',
      ru: 'Отдельная дорожка Maestro Studio под один тип интерфейса: mobile, desktop, cadmin, store, general или product. У каждой своя команда, например /studio-mobile.'
    }
  },
  {
    id: 'ds-summer-2025',
    term: { en: 'DS cTrader Summer 2025', ru: 'DS cTrader Summer 2025' },
    match: [],
    def: {
      en: 'The design system that ships in cTrader. The source of truth for product tasks.',
      ru: 'Дизайн-система, которая реально используется в cTrader. Источник правды для продуктовых задач.'
    }
  },
  {
    id: 'atlas',
    term: { en: 'Atlas', ru: 'Atlas' },
    match: [],
    def: {
      en: 'Our new design system, built for AI. It should match DS cTrader Summer 2025 but has drifted in places. If they differ, trust Summer 2025 and tell the team.',
      ru: 'Наша новая дизайн-система, заточенная под AI. Должна повторять Summer 2025, но местами уже разъехалась. Видишь расхождение — считай правильным Summer 2025 и скажи команде.'
    }
  },
  {
    id: 'jtbd',
    term: { en: 'JTBD', ru: 'JTBD' },
    match: ['JTBD'],
    def: {
      en: 'Jobs To Be Done. Our Figma files are organised by JTBD scenarios, for example Discovery or Trading from Watchlist.',
      ru: 'Jobs To Be Done. Файлы в Figma организованы по JTBD-сценариям, например Discovery или Trading from Watchlist.'
    }
  },
  {
    id: 'cadmin',
    term: { en: 'cAdmin', ru: 'cAdmin' },
    match: ['cAdmin'],
    def: {
      en: 'cTrader Admin: the back-office for brokers.',
      ru: 'cTrader Admin: брокерский бэк-офис.'
    }
  },
  {
    id: 'white-label',
    term: { en: 'White-label', ru: 'White-label' },
    match: ['white-label'],
    def: {
      en: 'cTrader under a broker’s own brand: its logo, colours and icons on every platform.',
      ru: 'cTrader под собственным брендом брокера: его логотип, цвета и иконки на каждой платформе.'
    }
  },
  {
    id: 'topfx',
    term: { en: 'TopFX', ru: 'TopFX' },
    match: ['TopFX'],
    def: {
      en: 'Our own broker. Not a separate platform: it is the broker version of cTrader, where only TopFX accounts work, while the regular app supports many brokers.',
      ru: 'Наш собственный брокер. Не отдельная платформа, а брокерская версия cTrader: в ней работают только аккаунты TopFX, тогда как обычное приложение поддерживает разных брокеров.'
    }
  },
  {
    id: 'peer-review',
    term: { en: 'Product Design Peer Review', ru: 'Product Design Peer Review' },
    match: ['Peer Review'],
    def: {
      en: 'A weekly post in the chat. Each designer has their own day to share screens, findings and forks. Other teams take solutions from here, and reports are built from these posts.',
      ru: 'Еженедельная публикация в чате. У каждого дизайнера свой день: экраны, находки, развилки. Отсюда другие команды берут решения, и из этих постов собираются отчёты.'
    }
  }
];

export const glossaryText = {
  title: { en: 'Glossary', ru: 'Глоссарий' },
  search: { en: 'Search a term', ru: 'Найти термин' },
  empty: { en: 'Nothing found', ru: 'Ничего не найдено' },
  close: { en: 'Close', ru: 'Закрыть' }
};
