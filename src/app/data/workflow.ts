import type { Language, Stage, ViewMode } from '../types';

export const workflowText = {
  // The hero title is split over two lines; each string is one line.
  heroTitle: {
    en: ['AI-First', 'Design Workflow.'],
    ru: ['AI-First', 'Design Workflow.']
  } as Record<Language, string[]>,
  tableTitle: { en: 'AI-First Design Workflow', ru: 'AI-First Design Workflow' },
  viewMode: {
    cards: { en: 'Cards', ru: 'Карточки' },
    table: { en: 'Table', ru: 'Таблица' }
  } as Record<ViewMode, Record<Language, string>>,
  tableHeaders: {
    stage: { en: 'Stage', ru: 'Этап' },
    productAnalyst: { en: 'Product Analyst', ru: 'Продакт-аналитик' },
    designer: { en: 'Designer', ru: 'Дизайнер' },
    result: { en: 'Result', ru: 'Результат' }
  }
};

export const workflowLede: Record<Language, string> = {
  en: 'How a feature moves from brief to design review: what product and design expect from each other at every stage, and where AI helps.',
  ru: 'Как фича проходит путь от брифа до дизайн-ревью: что продакт и дизайн ждут друг от друга на каждом этапе и где помогает AI.'
};

export const stagesData: Record<Language, Stage[]> = {
  en: [
    {
      number: '01',
      title: 'Brief',
      subtitle: 'Task Definition',
      productExpectation: 'Problem, goals, and constraints aligned.',
      designerExpectation: 'Scope and constraints understood.',
      result: 'Aligned brief. Shared understanding of the problem and scope.',
      resultLabel: 'Result',
      productRole: 'Product Analyst',
      designerRole: 'Designer'
    },
    {
      number: '02',
      title: 'Research',
      subtitle: 'Information Search',
      productExpectation: 'Problem explored. Key options outlined.',
      designerExpectation: 'Options explored. Feasible directions identified.',
      result: 'Research summary. Feasible directions identified and documented.',
      resultLabel: 'Result',
      methodLabel: 'AI-assisted steps',
      productRole: 'Product Analyst',
      designerRole: 'Designer',
      methodology: [
        {
          title: 'AI Maestro',
          description: 'Run the task statement through AI Maestro to surface key questions and gaps.',
          link: 'https://ctrader-maestro.pages.dev/'
        },
        {
          title: 'Sync with analyst or PM',
          description: 'Discuss results and task understanding with an analyst or product manager.'
        }
      ]
    },
    {
      number: '03',
      title: 'Concepts & Drafts',
      subtitle: 'Core Work',
      productExpectation: 'Options reviewed. Direction selected.',
      designerExpectation: 'Options tested. One direction chosen.',
      result: 'Approved direction. Draft reviewed and agreed with the team.',
      resultLabel: 'Result',
      productRole: 'Product Analyst',
      designerRole: 'Designer',
      isCore: true,
      coreLabel: 'Core Stage',
      methodLabel: 'Method: Progressive JPG',
      hint: { label: 'You can bring the draft to the Friday meeting', to: 'rhythm' },
      methodology: [
        {
          title: 'Block diagrams',
          description: 'Flow & transition maps — understand scope and all interconnections before any visual work.'
        },
        {
          title: 'Page wireframes',
          description: 'Low-fi page layouts where transitions are obvious — Balsamiq level of fidelity.'
        },
        {
          title: 'AI-draft',
          description: 'Feed the design system + step 2 output to AI. Review the AI result with the team.',
          link: 'https://ctrader-maestro.pages.dev/'
        }
      ]
    },
    {
      number: '04',
      title: 'Design',
      subtitle: 'Main Scenario Mockups',
      productExpectation: 'Flows and requirements clarified.',
      designerExpectation: 'Flows and screens refined. Ready for handoff.',
      result: 'Final mockups for the main user flow. Ready for handoff.',
      resultLabel: 'Result',
      productRole: 'Product Analyst',
      designerRole: 'Designer',
      resourceLink: { label: 'Illustration guide — setup & prompts', url: 'https://yt.ctrader.com/articles/DSGN-A-4' },
      methodLabel: 'AI-assisted steps',
      methodology: [
        {
          title: 'Illustrations',
          description: 'When a screen needs a visual, ask SW Art Director for an on-brand Soft Glass 3D illustration. Pick one option from the light-theme grid, then request the dark variant.',
          link: 'https://chatgpt.com/agents/a/agt_69faf78b0b4481919b91fc494cc7032d'
        },
        {
          title: 'Motion design',
          description: 'After the main flow is done: define transitions and animations for the key screens. Export specs for the developer.',
          link: 'https://motion-atlas-web.vercel.app/'
        }
      ],
      rules: {
        label: 'Design system rules',
        steps: [
          { title: 'Deprecated components', description: 'Components marked 🚫 are deprecated. Each one has a replacement in the same library.' },
          { title: 'accent/* is for meaning only', description: 'Use it for P&L, errors and buy/sell. Do not use it as a normal selected state.' },
          { title: 'Background layers go in order', description: 'background/secondary → background/primary → buttonBackground/*.' }
        ]
      }
    },
    {
      number: '05',
      title: 'Handoff to Dev',
      subtitle: '',
      productExpectation: 'Specs approved. Ready for build.',
      designerExpectation: 'Specs and assets ready. Support during build.',
      result: 'All scenarios and corner cases covered. Specs and assets handed off. Support started.',
      resultLabel: 'Result',
      productRole: 'Product Analyst',
      designerRole: 'Designer'
    },
    {
      number: '06',
      title: 'Design Review',
      subtitle: 'Quality Control',
      productExpectation: 'Implementation reviewed against specs.',
      designerExpectation: 'Build reviewed. Discrepancies logged and resolved.',
      result: 'Build approved. Quality confirmed. Task closed.',
      resultLabel: 'Result',
      productRole: 'Product Analyst',
      designerRole: 'Designer',
      methodLabel: 'How to conduct a design review',
      methodology: [
        {
          title: 'Open mockup and implementation',
          description: 'Compare the Figma design with the interface in the test environment.'
        },
        {
          title: 'Check visual alignment',
          description: 'Spacing, sizes, typography, colours, icons, component states, and responsiveness.'
        },
        {
          title: 'Check behaviour',
          description: 'Interactions, transitions, loading states, errors, and edge cases.'
        },
        {
          title: 'Log discrepancies',
          description: 'Attach screenshots, describe the issue and the expected result.'
        },
        {
          title: 'Create fix tasks',
          description: 'Hand off the found issues to the developer.'
        },
        {
          title: 'Verify fixes',
          description: 'Re-check the implementation against the mockup.'
        },
        {
          title: 'Confirm the result',
          description: 'Close comments after review or document remaining issues.'
        }
      ]
    }
  ],
  ru: [
    {
      number: '01',
      title: 'Бриф',
      subtitle: 'Постановка задачи',
      productExpectation: 'Согласованы проблема, цели и ограничения.',
      designerExpectation: 'Понятны рамки и ограничения.',
      result: 'Согласованный бриф. Общее понимание задачи и скоупа.',
      resultLabel: 'Результат',
      productRole: 'Продакт-аналитик',
      designerRole: 'Дизайнер'
    },
    {
      number: '02',
      title: 'Ресерч',
      subtitle: 'Поиск информации, исследование',
      productExpectation: 'Проблема изучена. Намечены варианты.',
      designerExpectation: 'Варианты изучены. Понятны реализуемые направления.',
      result: 'Саммари ресёрча. Зафиксированы реализуемые направления.',
      resultLabel: 'Результат',
      methodLabel: 'AI-шаги',
      productRole: 'Продакт-аналитик',
      designerRole: 'Дизайнер',
      methodology: [
        {
          title: 'AI Maestro',
          description: 'Прогнать постановку через AI Maestro — выявить ключевые вопросы и пробелы.',
          link: 'https://ctrader-maestro.pages.dev/'
        },
        {
          title: 'Синк с аналитиком или продактом',
          description: 'Обсудить с аналитиком или продактом результаты и понимание задачи.'
        }
      ]
    },
    {
      number: '03',
      title: 'Концепты и драфты',
      subtitle: 'Основная работа',
      productExpectation: 'Варианты рассмотрены. Выбрано направление.',
      designerExpectation: 'Варианты проверены. Выбрано решение.',
      result: 'Согласованное направление. Драфт обсуждён и принят командой.',
      resultLabel: 'Результат',
      productRole: 'Продакт-аналитик',
      designerRole: 'Дизайнер',
      isCore: true,
      coreLabel: 'Основной этап',
      methodLabel: 'Метод Progressive JPG:',
      hint: { label: 'Драфт можно обсудить на пятничной встрече', to: 'rhythm' },
      methodology: [
        {
          title: 'Блок-схемы',
          description: 'Схема переходов — понять объём работы и взаимосвязи до любой визуализации.'
        },
        {
          title: 'Схемы страниц',
          description: 'Лоу-фай макеты с очевидными переходами — уровень Balsamiq.'
        },
        {
          title: 'AI-драфт',
          description: 'Скармливаем дизайн-систему + результат шага 2. Обсуждаем AI-результат с командой.',
          link: 'https://ctrader-maestro.pages.dev/'
        }
      ]
    },
    {
      number: '04',
      title: 'Дизайн',
      subtitle: 'Макеты основного сценария',
      productExpectation: 'Уточнены флоу и требования.',
      designerExpectation: 'Флоу и экраны доработаны. Готово к передаче.',
      result: 'Финальные макеты основного пользовательского флоу. Готово к передаче.',
      resultLabel: 'Результат',
      productRole: 'Продакт-аналитик',
      designerRole: 'Дизайнер',
      resourceLink: { label: 'Гайд по иллюстрациям — настройка и промпты', url: 'https://yt.ctrader.com/articles/DSGN-A-4' },
      methodLabel: 'AI-шаги',
      methodology: [
        {
          title: 'Иллюстрации',
          description: 'Если экрану нужен визуал, попросить SW Art Director сгенерировать 3D-иллюстрацию в стиле Soft Glass. Выбрать вариант из сетки в светлой теме, затем запросить тёмный.',
          link: 'https://chatgpt.com/agents/a/agt_69faf78b0b4481919b91fc494cc7032d'
        },
        {
          title: 'Motion design',
          description: 'После основного флоу: определить переходы и анимации для ключевых экранов. Подготовить спеки для разработчика.',
          link: 'https://motion-atlas-web.vercel.app/'
        }
      ],
      rules: {
        label: 'Правила дизайн-системы',
        steps: [
          { title: 'Устаревшие компоненты', description: 'Компоненты с 🚫 устарели. У каждого есть замена в той же библиотеке.' },
          { title: 'accent/* — только для смысла', description: 'P&L, ошибки, buy/sell. Не использовать как обычное selected-состояние.' },
          { title: 'Слои фона идут по порядку', description: 'background/secondary → background/primary → buttonBackground/*.' }
        ]
      }
    },
    {
      number: '05',
      title: 'Передача в разработку',
      subtitle: '',
      productExpectation: 'Спеки согласованы. Готово к разработке.',
      designerExpectation: 'Спеки и ассеты готовы. Поддержка разработки.',
      result: 'Проработаны все сценарии и корнер-кейс. Спеки и ассеты переданы в разработку. Начата поддержка.',
      resultLabel: 'Результат',
      productRole: 'Продакт-аналитик',
      designerRole: 'Дизайнер'
    },
    {
      number: '06',
      title: 'Дизайн-ревью',
      subtitle: 'Контроль качества',
      productExpectation: 'Реализация проверена по спекам.',
      designerExpectation: 'Разработка проверена. Расхождения зафиксированы и устранены.',
      result: 'Разработка принята. Качество подтверждено. Задача закрыта.',
      resultLabel: 'Результат',
      productRole: 'Продакт-аналитик',
      designerRole: 'Дизайнер',
      methodLabel: 'Как проводить дизайн-ревью',
      methodology: [
        {
          title: 'Открыть макет и реализацию',
          description: 'Сравнить дизайн в Figma с интерфейсом в тестовой среде.'
        },
        {
          title: 'Проверить визуальное соответствие',
          description: 'Отступы, размеры, типографика, цвета, иконки, состояния компонентов и адаптивность.'
        },
        {
          title: 'Проверить поведение',
          description: 'Взаимодействия, переходы, состояния загрузки, ошибки и граничные сценарии.'
        },
        {
          title: 'Зафиксировать расхождения',
          description: 'Приложить скриншоты, описать проблему и ожидаемый результат.'
        },
        {
          title: 'Создать задачи на исправление',
          description: 'Передать разработчику найденные проблемы.'
        },
        {
          title: 'Проверить исправления',
          description: 'Повторно сверить реализацию с макетом.'
        },
        {
          title: 'Подтвердить результат',
          description: 'Закрыть замечания после проверки или зафиксировать оставшиеся проблемы.'
        }
      ]
    }
  ]
};
