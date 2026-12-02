import type { LostSection } from '../types';
import { T } from './i18n';

export const lostText = {
  nav: { en: "I'm lost", ru: 'Я потерялся' },
  title: { en: "I'm lost", ru: 'Я потерялся' },
  subtitle: {
    en: 'Where things live in the design team, and where to go when you are stuck.',
    ru: 'Где что лежит в дизайн-команде и куда идти, если запутался.'
  },
  termsTitle: { en: 'Terms', ru: 'Термины' },
  termsIntro: {
    en: 'Short definitions of the words we use. Underlined words on other pages show the same definitions.',
    ru: 'Короткие определения наших слов. Подчёркнутые слова на других страницах показывают те же определения.'
  }
};

export const FIGMA = 'https://www.figma.com/files/1319594932253726065';
export const YT = 'https://yt.ctrader.com/projects';

export const lostSections: LostSection[] = [
  {
    id: 'start',
    title: T('Start here', 'С чего начать'),
    items: [
      {
        label: T('How we run a task', 'Как мы ведём задачу'),
        text: T('Six stages from brief to design review, and what product and design expect at each one.', 'Шесть этапов от брифа до дизайн-ревью и что на каждом ждут продакт и дизайн.'),
        to: 'workflow'
      },
      {
        label: T('Concepts & Drafts', 'Концепты и драфты'),
        text: T('Stage 03 is the core of our process. This is where we differ from a usual one.', 'Этап 03 — ядро нашего процесса. Здесь мы отличаемся от обычного.'),
        to: 'workflow/stage-03'
      },
      {
        label: T('Team rhythm', 'Ритм команды'),
        text: T('Weekly meetings, Peer Review and the team chats.', 'Встречи, Peer Review и чаты команды.'),
        to: 'rhythm'
      },
      {
        label: T('AI tools', 'AI-инструменты'),
        text: T('Everything we built and set up with AI, with links.', 'Всё, что мы сделали и настроили через AI, со ссылками.'),
        to: 'tools'
      },
      {
        label: T('Maestro', 'Maestro'),
        text: T('Our AI product assistant: research, spec, wireframes, published tasks.', 'Наш AI-ассистент для продукта: ресерч, спека, вайрфреймы, опубликованные задачи.'),
        to: 'tools/maestro'
      },
      {
        label: T('AI in the design team', 'AI в дизайн-команде'),
        text: T('An overview of what the team has built and set up around AI: goals and results.', 'Обзор того, что команда уже собрала и настроила вокруг AI: цели и результаты.'),
        href: 'https://masrus.github.io/ai-in-design-team/'
      },
      {
        label: T('Estimate a task', 'Оценить задачу'),
        text: T('Count story points by the stages the task needs.', 'Посчитать story points по нужным задаче этапам.'),
        to: 'tools/sp-calculator'
      },
      {
        label: T('A word you do not know', 'Непонятное слово'),
        text: T('Short definitions of our terms, at the bottom of this page.', 'Короткие определения наших слов, внизу этой страницы.'),
        to: 'lost/terms'
      }
    ]
  },
  {
    id: 'tasks',
    title: T('Where tasks live', 'Где лежат задачи'),
    intro: T(
      'Tasks live in YouTrack, in the Design Team project group. Pick the project by direction.',
      'Задачи живут в YouTrack, в группе проектов Design Team. Проект выбирается по направлению.'
    ),
    items: [
      { label: T('MD', 'MD'), text: T('Design: Mobile. Mobile apps.', 'Design: Mobile. Мобильные приложения.'), href: `${YT}/MD` },
      { label: T('DWM', 'DWM'), text: T('Design: cTrader Web, Mac, Windows. Everything about desktop cTrader.', 'Design: cTrader Web, Mac, Windows. Всё по десктопному cTrader.'), href: `${YT}/DWM` },
      { label: T('DST', 'DST'), text: T('Design: Store. The web store and the store inside the app.', 'Design: Store. Веб-стор и стор внутри приложения.'), href: `${YT}/DST` },
      { label: T('DC', 'DC'), text: T('Design: cAdmin. The broker back-office, and cBridge.', 'Design: cAdmin. Брокерский бэк-офис, там же cBridge.'), href: `${YT}/DC` },
      { label: T('DSB', 'DSB'), text: T('Design: Sandbox. Our own broker, TopFX.', 'Design: Sandbox. Наш брокер TopFX.'), href: `${YT}/DSB` },
      { label: T('XD', 'XD'), text: T('Branding Design. Branding and presentations only.', 'Branding Design. Только брендинг и подготовка презентаций.'), href: `${YT}/XD` },
      { label: T('DSGN', 'DSGN'), text: T('The general design project and the team knowledge base.', 'Общий дизайнерский проект и база знаний команды.'), href: `${YT}/DSGN/articles/DSGN-A-5/DSGN-Knowledge-Base` }
    ]
  },
  {
    id: 'files',
    title: T('Where files and design systems live', 'Где макеты и дизайн-системы'),
    intro: T(
      'Figma, team “Designers”. Folders follow the directions.',
      'Figma, команда «Designers». Папки собраны по направлениям.'
    ),
    items: [
      { heading: T('Mobile', 'Основное для мобайла') },
      { label: T('Mobile', 'Мобилки'), text: T('Product files of the mobile direction.', 'Продуктовые файлы мобильного направления.'), href: `${FIGMA}/folder/178868209` },
      { label: T('Design systems', 'Дизайн-системы'), text: T('Summer 2025, Atlas and the other libraries.', 'Summer 2025, Atlas и остальные библиотеки.'), href: `${FIGMA}/folder/234556274` },
      { label: T('TopFX', 'TopFX'), text: T('Our own broker.', 'Наш собственный брокер.'), href: `${FIGMA}/folder/625607062` },
      { heading: T('Nearby and useful', 'Рядом и полезно') },
      { label: T('For work', 'For work'), text: T('Working drafts.', 'Рабочие черновики.'), href: `${FIGMA}/folder/542492516` },
      { label: T('Chartix', 'Chartix'), text: T('Graphs and charts.', 'Графики и чарты.'), href: `${FIGMA}/folder/701997111` },
      { label: T('Copy', 'Copy'), text: T('Texts and copywriting.', 'Тексты и копирайт.'), href: `${FIGMA}/folder/293521006` },
      { label: T('Desktop & Web', 'Десктоп и веб'), text: T('cTrader Web, Windows.', 'cTrader Web, Windows.'), href: `${FIGMA}/folder/202845346` },
      { label: T('Mac cTrader', 'Mac cTrader'), text: T('The desktop app for macOS.', 'Десктопное приложение под macOS.'), href: `${FIGMA}/folder/182017255` },
      { heading: T('Other directions', 'Другие направления') },
      { label: T('Store', 'Store'), text: T('The web store and the store inside the app.', 'Веб-стор и стор внутри приложения.'), href: `${FIGMA}/folder/178854089` },
      { label: T('cTrader Admin', 'cTrader Admin'), text: T('The broker back-office.', 'Брокерский бэк-офис.'), href: `${FIGMA}/folder/292909951` },
      { label: T('Marketing', 'Маркетинг'), text: T('Landings, emails, promo.', 'Лендинги, письма, промо.'), href: `${FIGMA}/folder/182390712` },
      { label: T('HR and internal products', 'HR и внутренние продукты'), text: T('Internal company tools.', 'Внутренние инструменты компании.'), href: `${FIGMA}/folder/448025425` },
      { label: T('Mailer', 'Mailer'), text: T('Email campaigns.', 'Почтовые рассылки.'), href: `${FIGMA}/folder/287379096` },
      { heading: T('Teams', 'Команды') },
      { label: T('Designers', 'Designers'), text: T('The main team. All the folders above are inside it.', 'Основная команда — все папки выше внутри неё.'), href: `${FIGMA}/team/1319984029441159338` },
      { label: T('cBridge', 'cBridge'), text: T('A separate team: cBridge, antifraud, internal CRM.', 'Отдельная команда: cBridge, antifraud, внутренняя CRM.'), href: `${FIGMA}/team/1472694981105698297` },
      { heading: T('Design systems', 'Дизайн-системы') },
      {
        label: T('DS cTrader Summer 2025', 'DS cTrader Summer 2025'),
        text: T('The design system that ships in cTrader. The source of truth for product tasks.', 'Дизайн-система, которая реально используется в cTrader. Источник правды для продуктовых задач.')
      },
      {
        label: T('Atlas', 'Atlas'),
        text: T('The new design system, built for AI. It has drifted from Summer 2025 in places. If they differ, trust Summer 2025 and tell the team.', 'Новая дизайн-система, заточенная под AI. Местами разъехалась с Summer 2025. Видишь расхождение — считай правильным Summer 2025 и скажи команде.')
      },
      {
        label: T('File structure', 'Структура файлов'),
        text: T('Figma files follow JTBD scenarios, for example Discovery or Trading from Watchlist.', 'Файлы в Figma организованы по JTBD-сценариям, например Discovery или Trading from Watchlist.')
      }
    ]
  },
  {
    id: 'apps',
    title: T('Apps to try', 'Приложения'),
    intro: T(
      'Install them and go through the main flows. It is the quickest way to learn the screens you design.',
      'Поставь и пройди основные сценарии. Это самый быстрый способ узнать экраны, которые мы проектируем.'
    ),
    items: [
      {
        label: T('cTrader', 'cTrader'),
        text: T('The main app, on the App Store.', 'Основное приложение, App Store.'),
        href: 'https://apps.apple.com/cy/app/ctrader-cfd-trading-charts/id767428811'
      },
      {
        label: T('TopFX cTrader, App Store', 'TopFX cTrader, App Store'),
        text: T('The TopFX version of cTrader. Compare its branding and user experience with the regular app.', 'Версия cTrader для TopFX. Сравни её брендинг и пользовательский опыт с обычным приложением.'),
        href: 'https://apps.apple.com/cy/app/topfx-ctrader-forex-stocks/id850238682'
      },
      {
        label: T('TopFX cTrader, Google Play', 'TopFX cTrader, Google Play'),
        text: T('The same app on Android.', 'То же приложение на Android.'),
        href: 'https://play.google.com/store/apps/details?id=com.topfx.ct'
      }
    ]
  },
  {
    id: 'access',
    title: T('Access', 'Доступы'),
    items: [
      {
        label: T('VPN', 'VPN'),
        text: T('Needed for the test environment and internal resources. Open the instruction to set it up.', 'Нужен для тестового стенда и внутренних ресурсов. Как настроить — в инструкции.'),
        href: 'https://docs.google.com/document/d/1PV8mOzwxy8EsVnvHBqOd4dQQ76HICid62UAaef-lIjc/edit'
      },
      {
        label: T('Mobbin', 'Mobbin'),
        text: T('A shared team account. The login is in the designers chat.', 'Общий аккаунт команды, доступ лежит в чате дизайнеров.')
      },
      {
        label: T('Maestro', 'Maestro'),
        text: T('Install steps and tokens are on the Maestro card.', 'Установка и токены описаны на карточке Maestro.'),
        to: 'tools/maestro'
      },
      {
        label: T('Equipment and licences', 'Техника и лицензии'),
        text: T('Create a task in YouTrack, project NOC.', 'Задача в YouTrack, проект NOC.'),
        href: `${YT}/NOC`
      }
    ]
  },
  {
    id: 'company',
    title: T('About the company and Cyprus', 'Про компанию и Кипр'),
    intro: T('Two internal materials. Both open only through VPN.', 'Два внутренних материала. Оба открываются только через VPN.'),
    items: [
      {
        label: T('Benefits Directory', 'Benefits Directory'),
        meta: T('VPN only', 'Только через VPN'),
        text: T('Benefits for Spotware employees.', 'Бенефиты сотрудников Spotware.'),
        href: 'https://studio.vibe.spotwa.re/product/pr-002-benefits-directory/'
      },
      {
        label: T('Cyprus Guide', 'Cyprus Guide'),
        meta: T('VPN only', 'Только через VPN'),
        text: T('Life and adaptation in Cyprus for newcomers.', 'Жизнь и адаптация на Кипре для новичков.'),
        href: 'https://studio.vibe.spotwa.re/general/cyprus-guide/'
      }
    ]
  },
  {
    id: 'ask',
    title: T('Where to ask', 'Где спросить'),
    items: [
      {
        label: T('Chats and meetings', 'Чаты и встречи'),
        text: T('Where the team talks and meets each week.', 'Где команда общается и встречается каждую неделю.'),
        to: 'rhythm'
      },
      {
        label: T('UX research', 'UX-исследования'),
        text: T('Ask the UX researcher for research and interface testing. This role is not in the designers chat, so write directly.', 'К UX-исследователю — за исследованиями и тестированием интерфейсов. Этой роли нет в чате дизайнеров, пиши напрямую.')
      },
      {
        label: T('AI questions', 'Вопросы про AI'),
        text: T('Ask the designer who leads most of the team’s AI activities.', 'К дизайнеру, который ведёт большинство AI-активностей команды.')
      },
      {
        label: T('OKR and reports', 'OKR и отчёты'),
        text: T('The team table.', 'Таблица команды.'),
        href: 'https://docs.google.com/spreadsheets/d/1DGNITe_tW3OqsJY0zDqxb6FjosqfMZhM9-J9RyLAlHk/edit?gid=586685272#gid=586685272'
      },
      {
        label: T('HR portal', 'HR-портал'),
        text: T('PeopleForce: profile, leave, documents, performance.', 'PeopleForce: профиль, отпуска, документы, performance.'),
        href: 'https://spotware.peopleforce.io/'
      },
      {
        label: T('Retros and boards', 'Ретро и доски'),
        text: T('Miro.', 'Miro.')
      }
    ]
  },
  {
    id: 'maestro',
    title: T('Inside Maestro', 'Внутри Maestro'),
    items: [
      {
        label: T('Knowledge base', 'База знаний'),
        text: T('knowledge-base/: company, principles, users, team learnings.', 'knowledge-base/: company, principles, users, team-learnings.')
      },
      {
        label: T('Trading glossary', 'Глоссарий трейдинга'),
        text: T('knowledge-base/domain.md: trading terms. Useful in the first weeks.', 'knowledge-base/domain.md: трейдинговые термины. Пригодится в первые недели.')
      },
      {
        label: T('Component index', 'Каталог компонентов'),
        text: T('studio/.ds-index.md: every Atlas component with its props. The source of truth for props.', 'studio/.ds-index.md: все компоненты Atlas с пропсами. Источник правды по пропсам.')
      }
    ]
  },
  {
    id: 'refs',
    title: T('References', 'Референсы'),
    items: [
      { label: T('iOS', 'iOS'), text: T('Apple Human Interface Guidelines.', 'Apple Human Interface Guidelines.'), href: 'https://developer.apple.com/design/human-interface-guidelines/designing-for-ios' },
      { label: T('Apple resources', 'Apple ресурсы'), text: T('SF Pro and more.', 'SF Pro и другое.'), href: 'https://developer.apple.com/design/resources/' },
      { label: T('Android', 'Android'), text: T('Material Design 3.', 'Material Design 3.'), href: 'https://m3.material.io/' },
      { label: T('Icons', 'Иконки'), text: T('Google Fonts Icons.', 'Google Fonts Icons.'), href: 'https://fonts.google.com/icons' },
      { label: T('Team moodboard', 'Мудборд команды'), text: T('Pinterest.', 'Pinterest.'), href: 'https://ru.pinterest.com/mamyrin/mood-board-sw/' }
    ]
  }
];
