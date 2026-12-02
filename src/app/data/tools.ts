import type { Tool } from '../types';

export const toolsText = {
  title: { en: 'AI Tools', ru: 'AI-инструменты' },
  subtitle: {
    en: 'What we built and set up with AI — with links, so nobody has to search again.',
    ru: 'Что мы сделали и настроили через AI — со ссылками, чтобы не искать заново.'
  },
  live: { en: 'Live', ru: 'Работает' },
  wip: { en: 'In progress', ru: 'В работе' },
  stage: { en: 'Stage', ru: 'Этап' },
  openCalculator: { en: 'Open calculator', ru: 'Открыть калькулятор' }
};

export const toolsData: Tool[] = [
  {
    id: 'maestro',
    name: 'Maestro',
    status: 'live',
    stages: ['02', '03'],
    description: {
      en: 'AI product assistant on top of Claude Code, connected to YouTrack, GitLab, Amplitude and Figma. Takes a feature from research to a spec, wireframes and published tasks. Also builds landing pages, slides and decks.',
      ru: 'AI-ассистент поверх Claude Code с интеграциями YouTrack, GitLab, Amplitude и Figma. Ведёт фичу от ресерча до спеки, вайрфреймов и опубликованных задач. Также собирает лендинги, слайды и презентации.'
    },
    commands: ['/cortana', '/research', '/wireframe-*', '/studio-general', '/publish'],
    setup: {
      label: { en: 'How to set up', ru: 'Как подключить' },
      steps: [
        {
          title: { en: 'Install Maestro', ru: 'Поставить Maestro' },
          description: {
            en: 'Instructions for macOS and Windows are on ctrader-maestro.pages.dev. The installer sets up the dependencies and asks for your tokens.',
            ru: 'Инструкция для macOS и Windows на ctrader-maestro.pages.dev. Установщик поднимет зависимости и спросит токены.'
          },
          link: 'https://ctrader-maestro.pages.dev/'
        },
        {
          title: { en: 'YouTrack token', ru: 'Токен YouTrack' },
          description: {
            en: 'Create a permanent token: Profile → Account Security → Permanent Tokens.',
            ru: 'Создать permanent token: Profile → Account Security → Permanent Tokens.'
          }
        },
        {
          title: { en: 'GitLab token (optional)', ru: 'Токен GitLab (по желанию)' },
          description: {
            en: 'Without it Maestro works, with less context about the code. Name it ctrader-maestro-mcp, scopes read_api and read_repository, one year.',
            ru: 'Без него Maestro работает, просто с меньшим контекстом по коду. Имя ctrader-maestro-mcp, scopes read_api и read_repository, срок год.'
          }
        },
        {
          title: { en: 'First run', ru: 'Первый запуск' },
          description: {
            en: 'Run /cortana on a small practice feature to see the whole cycle from spec to wireframe.',
            ru: 'Прогнать /cortana на маленькой учебной фиче: увидишь весь цикл от спеки до вайрфрейма.'
          }
        },
        {
          title: { en: 'Your first wireframe', ru: 'Первый вайрфрейм' },
          description: {
            en: 'Build a wireframe with the command of your lane (for example /studio-mobile) and deploy it with /studio-deploy.',
            ru: 'Сделать вайрфрейм командой своего лейна (например, /studio-mobile) и задеплоить через /studio-deploy.'
          }
        },
        {
          title: { en: 'Reference tickets', ru: 'Эталонные тикеты' },
          description: {
            en: 'Read a few examples in knowledge-base/examples/yt-tickets/ to see how we write tasks.',
            ru: 'Прочитать пару примеров в knowledge-base/examples/yt-tickets/: так у нас принято ставить задачи.'
          }
        }
      ]
    },
    links: [{ label: { en: 'Open Maestro', ru: 'Открыть Maestro' }, url: 'https://ctrader-maestro.pages.dev/' }]
  },
  {
    id: 'art-director',
    name: 'SW Art Director',
    status: 'live',
    stages: ['04'],
    description: {
      en: 'ChatGPT agent that generates on-brand 3D illustrations in the Soft Glass style: product visuals, empty states, onboarding, marketing. It always shows a grid of light options first and makes the dark variant after you approve one.',
      ru: 'ChatGPT-агент, который генерирует 3D-иллюстрации в фирменном стиле Soft Glass: продуктовые визуалы, empty states, онбординг, маркетинг. Сначала всегда сетка вариантов в светлой теме, тёмный вариант — после выбора одного.'
    },
    links: [
      { label: { en: 'Workspace agent (corporate)', ru: 'Workspace-агент (корпоративный)' }, url: 'https://chatgpt.com/agents/a/agt_69faf78b0b4481919b91fc494cc7032d' },
      { label: { en: 'GPT (personal account)', ru: 'GPT (личный аккаунт)' }, url: 'https://chatgpt.com/g/g-69f2fef054088191be660b04f8998dbb-sw-art-director' },
      { label: { en: 'Guide', ru: 'Гайд' }, url: 'https://yt.ctrader.com/articles/DSGN-A-4' }
    ]
  },
  {
    id: 'motion-atlas',
    name: 'Motion Atlas',
    status: 'live',
    stages: ['04'],
    description: {
      en: 'Our tool to configure animations, preview them and hand them off to development.',
      ru: 'Наш инструмент: настроить анимации, посмотреть на них и передать в разработку.'
    },
    links: [{ label: { en: 'Open Motion Atlas', ru: 'Открыть Motion Atlas' }, url: 'https://motion-atlas-web.vercel.app/' }]
  },
  {
    id: 'sp-calculator',
    name: 'SP Calculator',
    status: 'live',
    description: {
      en: 'Estimate a design task in story points (SP) by choosing which workflow stages it needs. 1 SP is about 4–5 hours; one person has 16 SP per week.',
      ru: 'Оценка дизайн-задачи в story points (SP) по нужным этапам воркфлоу. 1 SP — примерно 4–5 часов, на человека приходится 16 SP в неделю.'
    },
    internal: 'calculator'
  },
  {
    id: 'assets-generator',
    name: 'Broker Assets Generator',
    status: 'live',
    description: {
      en: 'One broker logo plus brand colours gives the full tree of 245 white-label assets for every cTrader platform. From hours of manual work to about 4 minutes.',
      ru: 'Логотип брокера и брендовые цвета превращаются в 245 white-label ассетов для всех платформ cTrader. Вместо часов ручной работы — около 4 минут.'
    },
    links: [{ label: { en: 'Open generator', ru: 'Открыть генератор' }, url: 'https://assets-generator.vibe.spotwa.re/' }]
  },
  {
    id: 'presentation-generator',
    name: { en: 'Presentation Generator', ru: 'Генератор презентаций' },
    status: 'live',
    description: {
      en: 'Upload a broker logo and name, see how the brand looks across all cTrader apps and platforms, and download a ready presentation. Send the link straight to brokers so they can try branding themselves.',
      ru: 'Загрузите логотип и название брокера, посмотрите, как бренд выглядит во всех приложениях и на всех платформах cTrader, и скачайте готовую презентацию. Ссылку можно отправлять брокерам напрямую: они сами пробуют варианты брендинга и сразу видят результат.'
    },
    links: [{ label: { en: 'Open generator', ru: 'Открыть генератор' }, url: 'https://masrus.github.io/ai-in-design-team/branding-sop/#presentation' }]
  },
  {
    id: 'feedback-analyzer',
    name: { en: 'Feedback Analyzer', ru: 'Фидбек Аналайзер' },
    status: 'live',
    description: {
      en: 'Analyses app reviews in the store. Password protected; designers have the password.',
      ru: 'Анализирует отзывы в сторе. Доступ по паролю, пароль у дизайнеров.'
    },
    links: [{ label: { en: 'Open Feedback Analyzer', ru: 'Открыть Фидбек Аналайзер' }, url: 'https://feedback-analyzer.swdesign.workers.dev/' }]
  },
  {
    id: 'studio-product',
    name: 'studio-product',
    status: 'live',
    description: {
      en: 'Converts competitor UI into the Spotware Design System and generates a working frontend.',
      ru: 'Конвертирует UI конкурентов в Spotware Design System и генерирует рабочий фронтенд.'
    },
    commands: ['/studio-product']
  },
  {
    id: 'studio-cadmin',
    name: 'studio-cadmin',
    status: 'wip',
    description: {
      en: 'Generates interfaces for products where a UX/UI mistake is cheap. Works reliably only for cTrader so far.',
      ru: 'Генерирует интерфейсы для продуктов с низкой ценой UX/UI-ошибки. Пока стабильно работает только для cTrader.'
    },
    commands: ['/studio-cadmin']
  },
  {
    id: 'design-system',
    name: 'AI-ready Design System',
    status: 'wip',
    description: {
      en: 'Our Design System prepared for AI tools such as Figma Make, so generated screens use real components.',
      ru: 'Наша Design System, подготовленная для AI-инструментов вроде Figma Make, чтобы сгенерированные экраны использовали настоящие компоненты.'
    },
    links: [{ label: { en: 'Open', ru: 'Открыть' }, url: 'https://ctdsgn.pages.dev/#/figma-make' }]
  }
];
