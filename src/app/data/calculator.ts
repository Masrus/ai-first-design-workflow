import type { Language } from '../types';

export type CalculatorStageKey = 'brief' | 'research' | 'draft' | 'mainFlow' | 'prep' | 'review';

export interface CalculatorStage {
  key: CalculatorStageKey;
  title: string;
  sp: string;
  desc: string;
}

export const calculatorText = {
  title:    { en: 'SP Calculator',                    ru: 'SP Calculator' },
  subtitle: { en: 'Choose the workflow stages your task needs. SP are story points: 1 SP is about 4–5 hours, and one person has 16 SP per week.',
              ru: 'Выберите этапы воркфлоу, которые нужны задаче. SP — story points: 1 SP это примерно 4–5 часов, на человека приходится 16 SP в неделю.' },
  back:     { en: 'Tools',                            ru: 'Инструменты' },
  total:    { en: 'Total',                            ru: 'Итого' },
  reset:    { en: 'Reset',                            ru: 'Сбросить' },
  warn16:   { en: 'Over 16 SP — won\'t fit in a week. Break it down.',
              ru: 'Больше 16 SP — не влезет в неделю. Раздроби на части.' },
  // `total` is the already formatted SP number.
  warnHalf: { en: (total: string) => `${total} SP — over half a week. Consider splitting.`,
              ru: (total: string) => `${total} SP — больше половины недели. Стоит раздробить.` },
};

export const calculatorStages: Record<Language, CalculatorStage[]> = {
  ru: [
    { key: 'brief',    title: '01 · Бриф',                   sp: 'до 0,5 SP',  desc: 'Согласовать проблему, цели и ограничения. Не больше часа.' },
    { key: 'research', title: '02 · Ресерч и декомпозиция', sp: 'до 2 SP',  desc: 'Исследование задачи, уточнение требований, декомпозиция, построение основного сценария.' },
    { key: 'draft',    title: '03 · Концепты и драфты',              sp: '~6 SP',    desc: 'Быстрая визуализация решения, проверка UX-гипотез. Грубый макет вручную или с AI.' },
    { key: 'mainFlow', title: '04 · Дизайн (основной макет)',          sp: '2–16 SP',  desc: 'Детальная проработка main flow. Финальный макет основного пользовательского сценария.' },
    { key: 'prep',     title: '05 · Передача в разработку',            sp: '~4 SP',    desc: 'Проработка corner cases, спецификация, подготовка состояний интерфейса.' },
    { key: 'review',   title: '06 · Дизайн-ревью',                       sp: '1 SP',     desc: 'Проверка соответствия реализации макетам, фиксация расхождений.' },
  ],
  en: [
    { key: 'brief',    title: '01 · Brief',                  sp: 'up to 0.5 SP', desc: 'Align on the problem, goals and constraints. Up to one hour.' },
    { key: 'research', title: '02 · Research & decomposition',    sp: 'up to 2 SP', desc: 'Clarify requirements, build main scenario, decompose into subtasks.' },
    { key: 'draft',    title: '03 · Concepts & Drafts',                       sp: '~6 SP',      desc: 'Quick solution visualisation, UX hypothesis check. Rough mockup — manual or AI.' },
    { key: 'mainFlow', title: '04 · Design (Main Flow)',                   sp: '2–16 SP',    desc: 'Detailed main flow design. Final mockups for the primary user scenario.' },
    { key: 'prep',     title: '05 · Handoff to Dev',                    sp: '~4 SP',      desc: 'Corner cases, specs, interface states and details.' },
    { key: 'review',   title: '06 · Design Review',               sp: '1 SP',       desc: 'Check implementation against mockups, log discrepancies.' },
  ],
};

/** Preset sizes for the main flow slider. */
export const calculatorQuickPicks: Record<Language, { label: string; sp: number }[]> = {
  ru: [{ label: 'Правка иконок', sp: 2 }, { label: 'Форма регистрации', sp: 6 }, { label: 'Корзина с состояниями', sp: 10 }, { label: 'Редизайн раздела', sp: 16 }],
  en: [{ label: 'Icon fix', sp: 2 }, { label: 'Registration form', sp: 6 }, { label: 'Cart with states', sp: 10 }, { label: 'Section redesign', sp: 16 }],
};
