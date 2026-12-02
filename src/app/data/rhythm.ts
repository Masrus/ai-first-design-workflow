import type { LostSection } from '../types';
import { T } from './i18n';

export const rhythmText = {
  title: { en: 'Team rhythm', ru: 'Ритм команды' },
  subtitle: {
    en: 'How the team spends the week: the meetings where we show work, and the chats where we talk.',
    ru: 'Как команда проводит неделю: встречи, где мы показываем работу, и чаты, где всё обсуждаем.'
  }
};

export const rhythmSections: LostSection[] = [
  {
    id: 'meetings',
    title: T('Two regular team gatherings and a 1:1.', 'Два регулярных сбора команды и 1:1.'),
    items: [
      {
        emoji: '🤟',
        label: T('Design Planning', 'Design Planning'),
        meta: T('Monday, 12:00–12:30', 'Понедельник, 12:00–12:30'),
        text: T('Planning the design team’s week: who takes what, what is a priority, where help is needed.', 'Планирование работы дизайн-команды на неделю: кто что берёт, что в приоритете, где нужна помощь.')
      },
      {
        emoji: '🍳',
        label: T('We review designs, brainstorm and plan', 'Смотрим макеты, штурмим и планируем'),
        meta: T('Friday, 17:00–18:00', 'Пятница, 17:00–18:00'),
        text: T('We review designs together, discuss ideas and brainstorm. People bring finished and rough work here. It is the main place where the whole team discusses decisions.', 'Совместный просмотр макетов, обсуждение идей, мозговой штурм. Сюда приносят и готовое, и сырое — это основное место, где решения обсуждаются всей командой.')
      },
      {
        label: T('1:1 with the team lead', '1:1 с руководителем'),
        meta: T('Once a week', 'Раз в неделю'),
        text: T('Work and non-work questions, plans, what gets in the way and what is missing. For specific projects we meet separately when needed.', 'Рабочие и нерабочие вопросы, планы, что мешает и чего не хватает. По конкретным проектам встречаемся отдельно, когда это нужно.')
      },
      {
        label: T('Product Design Peer Review', 'Product Design Peer Review'),
        meta: T('Once a week, in the chat', 'Раз в неделю, в чате'),
        text: T('Each designer has their own day to post. Share your work: screens, findings, forks. Other teams take solutions from here, and reports are built from these posts.', 'У каждого дизайнера свой день публикации. Выкладывай наработки — экраны, находки, развилки. Отсюда другие команды берут решения, и из этих же постов собираются отчёты.')
      }
    ]
  },
  {
    id: 'chats',
    title: T('Where we talk', 'Где мы общаемся'),
    intro: T('Telegram. Other work chats are added over time.', 'Telegram. В остальные рабочие чаты добавляют постепенно.'),
    items: [
      {
        label: T('Product Design Peer Review', 'Product Design Peer Review'),
        text: T('Scheduled posts of designs. Solutions for reuse come from here.', 'Публикация макетов по расписанию. Отсюда берутся решения для переиспользования.')
      },
      {
        label: T('Inside SW', 'Inside SW'),
        text: T('An internal channel for designers only.', 'Внутренний канал только для дизайнеров.')
      },
      {
        label: T('TopFX CA, Website & Mobile — Design', 'TopFX CA, Website & Mobile — Design'),
        text: T('The whole TopFX design team.', 'Вся дизайн-команда TopFX.')
      },
      {
        label: T('Design: cBridge', 'Design: cBridge'),
        text: T('cBridge, antifraud and the internal CRM.', 'cBridge, antifraud и внутренняя CRM.')
      }
    ]
  }
];
