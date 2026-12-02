import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CalendarDays, ChevronDown, Ellipsis, Globe, LifeBuoy, Search, X } from 'lucide-react';
import logoUrl from '../assets/logo.svg';
import type { InternalLink, Language, LostItem, MethodologyStep, Page, Stage, Tool, ViewMode } from './types';
import { glossary, glossaryText } from './data/glossary';
import { footerText, navText } from './data/ui';
import { stagesData, workflowLede, workflowText } from './data/workflow';
import { toolsData, toolsText } from './data/tools';
import { lostSections, lostText } from './data/lost';
import { rhythmSections, rhythmText } from './data/rhythm';
import { calculatorQuickPicks, calculatorStages, calculatorText } from './data/calculator';

const ACCENT = '#007a3b';
const pillBase = 'inline-flex items-center justify-center gap-2 px-4 min-h-[36px] pointer-coarse:min-h-[44px] rounded-full text-[0.875rem] font-medium transition-colors';
const pillLink = `${pillBase} hover:underline`;

type Route =
  | { page: 'workflow'; view: ViewMode; stage: string | null }
  | { page: 'tools'; tool: string | null }
  | { page: 'rhythm' }
  | { page: 'lost'; section: string | null };

function detectLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('lang');
    if (saved === 'ru' || saved === 'en') return saved;
  } catch { /* storage unavailable */ }
  return navigator.language?.toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

function parseHash(hash: string): { route: Route; lang: Language | null } {
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?');
  const langParam = new URLSearchParams(query).get('lang');
  const lang: Language | null = langParam === 'ru' || langParam === 'en' ? langParam : null;
  const [first, second] = path.split('/').filter(Boolean);
  if (first === 'tools') return { route: { page: 'tools', tool: second ?? null }, lang };
  if (first === 'rhythm') return { route: { page: 'rhythm' }, lang };
  if (first === 'lost') return { route: { page: 'lost', section: second ?? null }, lang };
  const stage = second && /^stage-0[1-6]$/.test(second) ? second.slice(6) : null;
  return { route: { page: 'workflow', view: second === 'table' ? 'table' : 'cards', stage }, lang };
}

interface AppCtx {
  language: Language;
  linkTo: (path: string) => string;
  navigate: (path: string) => void;
  openGlossary: (id?: string) => void;
}

const AppContext = createContext<AppCtx>({
  language: 'en',
  linkTo: p => `#/${p}`,
  navigate: () => {},
  openGlossary: () => {}
});
const useApp = () => useContext(AppContext);

const glossaryMatchToId = new Map<string, string>();
glossary.forEach(g => g.match.forEach(m => glossaryMatchToId.set(m.toLowerCase(), g.id)));
const glossaryPattern = new RegExp(
  `(?<![A-Za-z])(${[...glossaryMatchToId.keys()]
    .sort((a, b) => b.length - a.length)
    .map(m => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')})(?![A-Za-z])`,
  'gi'
);

function Term({ id, children }: { id: string; children: ReactNode }) {
  const { language, openGlossary } = useApp();
  const entry = glossary.find(g => g.id === id);
  if (!entry) return <>{children}</>;
  return (
    <span className="relative group inline-block">
      <button
        type="button"
        onClick={() => openGlossary(id)}
        className="cursor-help"
        style={{
          background: 'none', border: 'none', padding: 0, font: 'inherit', color: 'inherit',
          letterSpacing: 'inherit', textTransform: 'inherit',
          textDecoration: 'underline dotted', textUnderlineOffset: 3
        }}
      >
        {children}
      </button>
      <span
        role="tooltip"
        className="pointer-events-none invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-200 absolute z-40 left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 max-w-[80vw] rounded-xl bg-[#1d1d1f] text-white p-3 shadow-lg text-left normal-case font-normal"
        style={{ fontSize: '0.875rem', lineHeight: 1.45, letterSpacing: 'normal' }}
      >
        {entry.def[language]}
      </span>
    </span>
  );
}

function Gloss({ children }: { children: string }) {
  const parts: ReactNode[] = [];
  const seen = new Set<string>();
  let last = 0;
  for (const m of children.matchAll(glossaryPattern)) {
    const id = glossaryMatchToId.get(m[1].toLowerCase());
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const start = m.index ?? 0;
    parts.push(children.slice(last, start));
    parts.push(<Term key={start} id={id}>{m[1]}</Term>);
    last = start + m[1].length;
  }
  parts.push(children.slice(last));
  return <>{parts}</>;
}

function GlossaryPanel({ open, focusId, onClose }: { open: boolean; focusId: string | null; onClose: () => void }) {
  const { language } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !focusId) return;
    const timer = setTimeout(() => document.getElementById(`gloss-${focusId}`)?.scrollIntoView({ block: 'center' }), 300);
    return () => clearTimeout(timer);
  }, [open, focusId]);

  const q = query.trim().toLowerCase();
  const items = glossary.filter(
    g => !q || g.term[language].toLowerCase().includes(q) || g.def[language].toLowerCase().includes(q)
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="glossary-overlay"
          className="fixed inset-0 z-[60] bg-black/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
      )}
      {open && (
        <motion.aside
          key="glossary-panel"
          role="dialog"
          aria-label={glossaryText.title[language]}
          className="fixed top-0 right-0 bottom-0 z-[70] w-[26rem] max-w-full bg-white shadow-[-8px_0_48px_rgba(0,0,0,0.12)] flex flex-col"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-between px-6 pt-6 pb-4">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
              {glossaryText.title[language]}
            </h2>
            <button
              onClick={onClose}
              aria-label={glossaryText.close[language]}
              className="w-11 h-11 rounded-full flex items-center justify-center text-[#6e6e73] hover:bg-[#f5f5f7] transition-colors"
              style={{ border: 'none', background: 'none', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>
          <div className="px-6 pb-4">
            <label className="flex items-center gap-2.5 rounded-xl bg-[#f5f5f7] px-4 py-2.5">
              <Search size={16} className="text-[#6e6e73] flex-shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={glossaryText.search[language]}
                className="flex-1 bg-transparent outline-none"
                style={{ fontSize: '1rem', border: 'none' }}
              />
            </label>
          </div>
          <div className="flex-1 overflow-y-auto px-4 pb-8">
            {items.length === 0 && (
              <p className="px-2 py-6 text-[#6e6e73]" style={{ fontSize: '1rem' }}>{glossaryText.empty[language]}</p>
            )}
            {items.map(g => (
              <div
                key={g.id}
                id={`gloss-${g.id}`}
                className="rounded-2xl p-4 transition-colors duration-300"
                style={{ backgroundColor: focusId === g.id ? '#f5f5f7' : 'transparent' }}
              >
                <p className="font-semibold mb-1" style={{ fontSize: '1rem' }}>{g.term[language]}</p>
                <p className="text-[#6e6e73] leading-relaxed" style={{ fontSize: '0.875rem' }}>{g.def[language]}</p>
              </div>
            ))}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const [language, setLanguage] = useState<Language>(() => parseHash(window.location.hash).lang ?? detectLanguage());
  const [glossaryState, setGlossaryState] = useState<{ open: boolean; focusId: string | null }>({ open: false, focusId: null });
  const [scrollTick, setScrollTick] = useState(0);
  const reduceMotion = useReducedMotion();
  const { route } = parseHash(hash);

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash);
      const { lang } = parseHash(window.location.hash);
      if (lang) setLanguage(lang);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const linkTo = useCallback((path: string) => `#/${path}${language === 'ru' ? '?lang=ru' : ''}`, [language]);

  const navigate = useCallback((path: string) => {
    const target = linkTo(path);
    if (window.location.hash === target) setScrollTick(t => t + 1);
    else window.location.hash = target;
  }, [linkTo]);

  const changeLanguage = (l: Language) => {
    setLanguage(l);
    try { window.localStorage.setItem('lang', l); } catch { /* storage unavailable */ }
    const [path] = window.location.hash.replace(/^#/, '').split('?');
    window.history.replaceState(null, '', `#${path || '/'}${l === 'ru' ? '?lang=ru' : ''}`);
  };

  const openGlossary = useCallback((id?: string) => setGlossaryState({ open: true, focusId: id ?? null }), []);
  const closeGlossary = useCallback(() => setGlossaryState(s => ({ ...s, open: false })), []);

  const scrollTarget =
    route.page === 'workflow' && route.stage ? `stage-${route.stage}`
    : route.page === 'tools' && route.tool && route.tool !== 'sp-calculator' ? `tool-${route.tool}`
    : route.page === 'lost' && route.section ? `lost-${route.section}`
    : null;
  const routeKey = hash.split('?')[0];

  useEffect(() => {
    if (!scrollTarget) {
      window.scrollTo(0, 0);
      return;
    }
    const timer = setTimeout(() => {
      document.getElementById(scrollTarget)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }, 150);
    return () => clearTimeout(timer);
  }, [routeKey, scrollTick]);

  const setViewMode = (m: ViewMode) => navigate(m === 'table' ? 'workflow/table' : 'workflow');
  const calcOpen = route.page === 'tools' && route.tool === 'sp-calculator';

  return (
    <AppContext.Provider value={{ language, linkTo, navigate, openGlossary }}>
      <MotionConfig reducedMotion="user">
      <div className="bg-[#fbfbfd] text-[#1d1d1f] overflow-x-hidden" style={{ fontFamily: "'Work Sans', sans-serif" }}>
        <TopBar language={language} setLanguage={changeLanguage} page={route.page} />
        {route.page === 'workflow' && route.view === 'cards' && (
          <Hero language={language} viewMode="cards" setViewMode={setViewMode} />
        )}
        {route.page === 'workflow' && <Workflow language={language} viewMode={route.view} setViewMode={setViewMode} />}
        {route.page === 'tools' && (
          calcOpen
            ? <SpCalculator language={language} onBack={() => navigate('tools')} />
            : <ToolsView language={language} onStage={n => navigate(`workflow/stage-${n}`)} onOpenCalculator={() => navigate('tools/sp-calculator')} />
        )}
        {route.page === 'rhythm' && <RhythmView language={language} />}
        {route.page === 'lost' && <LostView language={language} />}
        {!calcOpen && <Footer language={language} />}
        <GlossaryPanel open={glossaryState.open} focusId={glossaryState.focusId} onClose={closeGlossary} />
      </div>
      </MotionConfig>
    </AppContext.Provider>
  );
}

function NavLink({
  to, active, children, className = 'inline-flex'
}: {
  to: string;
  active: boolean;
  children: ReactNode;
  className?: string;
}) {
  const { linkTo, navigate } = useApp();
  return (
    <a
      href={linkTo(to)}
      onClick={e => { e.preventDefault(); navigate(to); }}
      className={`relative px-2 sm:px-4 min-h-[44px] items-center whitespace-nowrap transition-colors text-[0.875rem] sm:text-[1rem] ${
        active ? 'text-[#1d1d1f]' : 'text-[#6e6e73] hover:text-[#1d1d1f]'
      } ${className}`}
      style={{ fontWeight: active ? 600 : 500 }}
    >
      {children}
      {active && <span className="absolute left-2 right-2 sm:left-4 sm:right-4 -bottom-[10px] h-0.5 rounded-full bg-[#1d1d1f]" />}
    </a>
  );
}

function TopBar({
  language, setLanguage, page
}: {
  language: Language;
  setLanguage: (l: Language) => void;
  page: Page;
}) {
  const { linkTo, navigate } = useApp();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const nextLanguage: Language = language === 'en' ? 'ru' : 'en';
  const moreActive = page === 'rhythm' || page === 'lost';

  useEffect(() => { setMoreOpen(false); }, [page]);

  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMoreOpen(false); };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  const moreItems: { to: Page; label: Record<Language, string>; icon: ReactNode }[] = [
    { to: 'rhythm', label: navText.rhythm, icon: <CalendarDays size={18} /> },
    { to: 'lost', label: lostText.nav, icon: <LifeBuoy size={18} /> }
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6"
      style={{ background: 'rgba(251,251,253,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(210,210,215,0.5)' }}
    >
      <div className="max-w-7xl mx-auto h-16 grid grid-cols-[auto_1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-1 sm:gap-4">
        <a
          href={linkTo('workflow')}
          onClick={e => { e.preventDefault(); navigate('workflow'); }}
          aria-label="SW Design Team"
          className="inline-flex items-center min-h-[44px] justify-self-start"
        >
          <img src={logoUrl} alt="SW Design Team" className="h-8 sm:h-9 w-auto max-w-none shrink-0 block" />
        </a>

        <nav className="flex gap-1 justify-self-center">
          <NavLink to="workflow" active={page === 'workflow'}>{navText.workflow[language]}</NavLink>
          <NavLink to="tools" active={page === 'tools'}>{navText.tools[language]}</NavLink>
          <NavLink to="rhythm" active={page === 'rhythm'} className="hidden md:inline-flex">{navText.rhythm[language]}</NavLink>

          <div ref={moreRef} className="relative md:hidden">
            <button
              onClick={() => setMoreOpen(v => !v)}
              aria-label={navText.more[language]}
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              className="relative px-2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
              style={{ border: 'none', background: 'none', cursor: 'pointer', color: moreActive ? '#1d1d1f' : '#6e6e73' }}
            >
              <Ellipsis size={20} />
              {moreActive && <span className="absolute left-2 right-2 -bottom-[10px] h-0.5 rounded-full bg-[#1d1d1f]" />}
            </button>
            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-white p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.14)]"
              >
                {moreItems.map(item => (
                  <a
                    key={item.to}
                    role="menuitem"
                    href={linkTo(item.to)}
                    onClick={e => { e.preventDefault(); setMoreOpen(false); navigate(item.to); }}
                    className="flex items-center gap-3 px-3 min-h-[44px] rounded-xl hover:bg-[#f5f5f7] transition-colors"
                    style={{ fontSize: '1rem', fontWeight: page === item.to ? 600 : 500 }}
                  >
                    {item.icon}
                    {item.label[language]}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-1 justify-self-end">
          <NavLink to="lost" active={page === 'lost'} className="hidden md:inline-flex gap-2 sm:px-3">
            <LifeBuoy size={18} />
            {lostText.nav[language]}
          </NavLink>
          <button
            onClick={() => setLanguage(nextLanguage)}
            className="h-11 px-2 sm:px-3 rounded-full inline-flex items-center gap-1.5 hover:bg-white/80 transition-colors"
            aria-label={language === 'en' ? 'Switch to Russian' : 'Переключить на английский'}
            style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600 }}
          >
            <Globe size={16} className="hidden sm:block" />
            {nextLanguage.toUpperCase()}
          </button>
        </div>
      </div>
    </header>
  );
}

function MethodBlock({
  label, steps, defaultOpen = false
}: {
  label: string;
  steps: MethodologyStep[];
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        className={`${pillBase} hover:opacity-75`}
        style={{ backgroundColor: `${ACCENT}15`, color: ACCENT, border: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500 }}
      >
        {label}
        <ChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s' }} />
      </button>
      {open && (
        <div className="space-y-2 mt-4">
          {steps.map((item, i) => (
            <div key={i} className="rounded-2xl px-5 py-4" style={{ backgroundColor: `${ACCENT}0d` }}>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="text-[0.875rem] font-semibold tabular-nums" style={{ color: ACCENT }}>{i + 1}</span>
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer"
                    className="font-semibold hover:underline"
                    style={{ fontSize: '1rem', color: ACCENT }}>
                    {item.title}
                  </a>
                ) : (
                  <p className="font-semibold text-[#1d1d1f]" style={{ fontSize: '1rem' }}>{item.title}</p>
                )}
              </div>
              <p className="text-[#6e6e73] leading-relaxed" style={{ fontSize: '0.875rem', paddingLeft: '1.375rem' }}>
                <Gloss>{item.description}</Gloss>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StageHint({ hint }: { hint: InternalLink }) {
  const { linkTo, navigate } = useApp();
  return (
    <a
      href={linkTo(hint.to)}
      onClick={e => { e.preventDefault(); navigate(hint.to); }}
      className={`${pillLink} mt-3`}
      style={{ backgroundColor: `${ACCENT}0d`, color: ACCENT }}
    >
      {hint.label}
    </a>
  );
}

function ViewToggle({
  language, viewMode, setViewMode
}: {
  language: Language;
  viewMode: ViewMode;
  setViewMode: (m: ViewMode) => void;
}) {
  const options: { key: ViewMode; label: Record<Language, string> }[] = [
    { key: 'cards', label: workflowText.viewMode.cards },
    { key: 'table', label: workflowText.viewMode.table },
  ];
  return (
    <div className="inline-flex bg-white rounded-full p-1 shadow-sm">
      {options.map(o => (
        <button
          key={o.key}
          onClick={() => setViewMode(o.key)}
          className={`px-4 min-h-[36px] pointer-coarse:min-h-[44px] rounded-full transition-all duration-300 ${
            viewMode === o.key ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73] hover:text-[#1d1d1f]'
          }`}
          style={{ fontSize: '0.875rem', fontWeight: 500 }}
        >
          {o.label[language]}
        </button>
      ))}
    </div>
  );
}

function Hero({
  language, viewMode, setViewMode
}: {
  language: Language;
  viewMode: ViewMode;
  setViewMode: (m: ViewMode) => void;
}) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.95]);
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      style={reduceMotion ? undefined : { opacity, scale }}
      className="min-h-screen flex flex-col items-center justify-center px-6 relative pt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-5xl"
      >
        <h1
          className="mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: '-0.02em'
          }}
        >
          {workflowText.heroTitle[language][0]}<br />{workflowText.heroTitle[language][1]}
        </h1>
        <p className="text-[#6e6e73] mx-auto max-w-xl" style={{ fontSize: '1.125rem', lineHeight: 1.6 }}>
          {workflowLede[language]}
        </p>
        <div className="mt-8">
          <ViewToggle language={language} viewMode={viewMode} setViewMode={setViewMode} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute bottom-12"
      >
        <div className="w-6 h-10 border-2 border-[#1d1d1f] rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-[#1d1d1f] rounded-full"
          />
        </div>
      </motion.div>
    </motion.section>
  );
}

function ToolCard({
  tool, index, language, onStage, onOpenCalculator
}: {
  tool: Tool;
  index: number;
  language: Language;
  onStage: (number: string) => void;
  onOpenCalculator: () => void;
}) {
  return (
    <motion.div
      id={`tool-${tool.id}`}
      style={{ scrollMarginTop: 120 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08 }}
      className="bg-white rounded-3xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] flex flex-col"
    >
      <div className="flex items-center gap-1.5 mb-3" style={{ fontSize: '0.875rem', fontWeight: 500, color: tool.status === 'live' ? ACCENT : '#6e6e73' }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tool.status === 'live' ? ACCENT : '#c7c7cc' }} />
        {toolsText[tool.status][language]}
      </div>

      <h3 className="mb-2" style={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
        {typeof tool.name === 'string' ? tool.name : tool.name[language]}
      </h3>
      <p className="text-[#6e6e73] leading-relaxed" style={{ fontSize: '1rem' }}>
        <Gloss>{tool.description[language]}</Gloss>
      </p>

      {tool.commands && (
        <div className="flex flex-wrap gap-1.5 mt-4">
          {tool.commands.map(c => (
            <code key={c} className="px-2 py-1 rounded-lg bg-[#f5f5f7] text-[#1d1d1f]" style={{ fontSize: '0.875rem', fontFamily: 'inherit' }}>{c}</code>
          ))}
        </div>
      )}

      {tool.setup && (
        <div className="mt-4">
          <MethodBlock
            label={tool.setup.label[language]}
            steps={tool.setup.steps.map(st => ({ title: st.title[language], description: st.description[language], link: st.link }))}
          />
        </div>
      )}

      {(tool.links || tool.internal || tool.stages) && (
        <div className="flex flex-wrap gap-2 mt-5">
          {tool.stages?.map(st => (
            <button
              key={st}
              onClick={() => onStage(st)}
              className={pillLink}
              style={{ backgroundColor: `${ACCENT}0d`, color: ACCENT, border: 'none', cursor: 'pointer' }}
            >
              {toolsText.stage[language]} {st}
            </button>
          ))}
          {tool.internal === 'calculator' && (
            <button
              onClick={onOpenCalculator}
              className={pillLink}
              style={{ backgroundColor: `${ACCENT}0d`, color: ACCENT, border: 'none', cursor: 'pointer' }}
            >
              {toolsText.openCalculator[language]}
            </button>
          )}
          {tool.links?.map(l => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className={pillLink}
              style={{ backgroundColor: `${ACCENT}0d`, color: ACCENT }}
            >
              {l.label[language]}
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}

function ToolsView({
  language, onStage, onOpenCalculator
}: {
  language: Language;
  onStage: (number: string) => void;
  onOpenCalculator: () => void;
}) {
  return (
    <section className="px-6" style={{ paddingTop: 80, paddingBottom: 128 }}>
      <div className="max-w-5xl mx-auto">
        <h1
          className="mb-4 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', paddingTop: '2rem'
          }}
        >
          {toolsText.title[language]}
        </h1>
        <p className="text-center text-[#6e6e73] mb-12 mx-auto max-w-xl" style={{ fontSize: '1.125rem', lineHeight: 1.6 }}>
          {toolsText.subtitle[language]}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {toolsData.map((tool, i) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              index={i}
              language={language}
              onStage={onStage}
              onOpenCalculator={onOpenCalculator}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const lostCard = 'bg-white rounded-3xl p-8 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)]';
const lostHeading = { fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.01em' } as const;

function LostRow({ item, language }: { item: LostItem; language: Language }) {
  const { navigate, linkTo } = useApp();
  if ('heading' in item) {
    return (
      <p className="pt-3 first:pt-0" style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6e6e73' }}>
        {item.heading[language]}
      </p>
    );
  }
  const linkStyle = { color: ACCENT };
  let label: ReactNode = <span>{item.label[language]}</span>;
  if (item.to) {
    const to = item.to;
    label = (
      <a href={linkTo(to)} onClick={e => { e.preventDefault(); navigate(to); }} className="hover:underline" style={linkStyle}>
        {item.label[language]}
      </a>
    );
  } else if (item.href) {
    label = (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:underline" style={linkStyle}>
        {item.label[language]}
      </a>
    );
  }
  return (
    <div className="grid md:grid-cols-[14rem_1fr] gap-1 md:gap-6">
      <div className="font-semibold" style={{ fontSize: '1rem' }}>
        {label}
        {item.meta && (
          <div className="font-normal text-[#6e6e73]" style={{ fontSize: '0.875rem' }}>{item.meta[language]}</div>
        )}
      </div>
      <p className="text-[#6e6e73] leading-relaxed" style={{ fontSize: '1rem' }}>
        <Gloss>{item.text[language]}</Gloss>
      </p>
    </div>
  );
}

function LostView({ language }: { language: Language }) {
  return (
    <section className="px-6" style={{ paddingTop: 80, paddingBottom: 128 }}>
      <div className="max-w-4xl mx-auto">
        <h1
          className="mb-4 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', paddingTop: '2rem'
          }}
        >
          {lostText.title[language]}
        </h1>
        <p className="text-center text-[#6e6e73] mb-12 mx-auto max-w-xl" style={{ fontSize: '1.125rem', lineHeight: 1.6 }}>
          {lostText.subtitle[language]}
        </p>

        <div className="space-y-6">
          {lostSections.map(sec => (
            <motion.section
              key={sec.id}
              id={`lost-${sec.id}`}
              style={{ scrollMarginTop: 120 }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.6 }}
              className={lostCard}
            >
              <h2 style={lostHeading}>{sec.title[language]}</h2>
              {sec.intro && (
                <p className="mt-2 text-[#6e6e73] leading-relaxed" style={{ fontSize: '1rem' }}>{sec.intro[language]}</p>
              )}
              <div className="mt-6 space-y-5">
                {sec.items.map((it, i) => <LostRow key={i} item={it} language={language} />)}
              </div>
            </motion.section>
          ))}

          <motion.section
            id="lost-terms"
            style={{ scrollMarginTop: 120 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.6 }}
            className={lostCard}
          >
            <h2 style={lostHeading}>{lostText.termsTitle[language]}</h2>
            <p className="mt-2 text-[#6e6e73] leading-relaxed" style={{ fontSize: '1rem' }}>{lostText.termsIntro[language]}</p>
            <div className="mt-6 grid md:grid-cols-2 gap-x-10 gap-y-6">
              {glossary.map(g => (
                <div key={g.id}>
                  <p className="font-semibold mb-1" style={{ fontSize: '1rem' }}>{g.term[language]}</p>
                  <p className="text-[#6e6e73] leading-relaxed" style={{ fontSize: '1rem' }}>{g.def[language]}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </section>
  );
}

function RhythmView({ language }: { language: Language }) {
  return (
    <section className="px-6" style={{ paddingTop: 80, paddingBottom: 128 }}>
      <div className="max-w-4xl mx-auto">
        <h1
          className="mb-4 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', paddingTop: '2rem'
          }}
        >
          {rhythmText.title[language]}
        </h1>
        <p className="text-center text-[#6e6e73] mb-16 mx-auto max-w-xl" style={{ fontSize: '1.125rem', lineHeight: 1.6 }}>
          {rhythmText.subtitle[language]}
        </p>

        <div className="space-y-20">
          {rhythmSections.map(sec => (
            <section key={sec.id} id={`rhythm-${sec.id}`}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 600, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
                {sec.title[language]}
              </h2>
              {sec.intro && (
                <p className="mt-3 text-[#6e6e73]" style={{ fontSize: '1.125rem', lineHeight: 1.6 }}>{sec.intro[language]}</p>
              )}
              <div className="mt-8 border-t border-[#d2d2d7]">
                {sec.items.map((it, i) => {
                  if ('heading' in it) return null;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-5%' }}
                      transition={{ duration: 0.5 }}
                      className="py-8 border-b border-[#d2d2d7]"
                    >
                      {it.meta && (
                        <p className="text-[#6e6e73] mb-2" style={{ fontSize: '1.0625rem' }}>{it.meta[language]}</p>
                      )}
                      <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
                        {it.emoji && <span aria-hidden className="mr-2">{it.emoji}</span>}
                        {it.label[language]}
                      </h3>
                      <p className="mt-3 text-[#515154]" style={{ fontSize: '1.125rem', lineHeight: 1.65 }}>
                        <Gloss>{it.text[language]}</Gloss>
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow({
  language, viewMode, setViewMode
}: {
  language: Language;
  viewMode: ViewMode;
  setViewMode: (m: ViewMode) => void;
}) {
  const stages = stagesData[language];

  return (
    <section className="px-6" style={{ paddingTop: viewMode === 'cards' ? 0 : 80, paddingBottom: 128 }}>
      <div className="max-w-7xl mx-auto">
        {viewMode === 'cards' ? (
          <div className="space-y-48">
            {stages.map((stage, index) => (
              <StageCard key={index} stage={stage} index={index} />
            ))}
          </div>
        ) : (
          <TableView stages={stages} language={language} viewMode={viewMode} setViewMode={setViewMode} />
        )}
      </div>
    </section>
  );
}

function TableRow({ stage, index, isInView }: { stage: Stage; index: number; isInView: boolean }) {
  return (
    <motion.tr
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="border-b border-[#d2d2d7] last:border-b-0 hover:bg-[#fbfbfd] transition-colors duration-200"
      style={stage.isCore ? { backgroundColor: `${ACCENT}05` } : {}}
    >
      <td className="p-6 align-top">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: ACCENT }} />
          <span className="text-[#6e6e73]" style={{ fontSize: '0.875rem', fontWeight: 500 }}>{stage.number}</span>
        </div>
        <h3 className="mb-1" style={{ fontFamily: "'Work Sans', sans-serif", fontSize: '1rem', fontWeight: 600, lineHeight: 1.3 }}>{stage.title}</h3>
        {stage.subtitle && <p className="text-[#6e6e73]" style={{ fontSize: '1rem' }}>{stage.subtitle}</p>}
        {stage.isCore && (
          <div className="mt-3">
            <span className="inline-flex items-center gap-1.5" style={{ color: ACCENT, fontSize: '0.875rem', fontWeight: 600 }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
              <Gloss>{stage.coreLabel ?? ''}</Gloss>
            </span>
          </div>
        )}
      </td>
      <td className="p-6 align-top">
        <p className="text-[#1d1d1f] leading-relaxed" style={{ fontSize: '1rem' }}>{stage.productExpectation}</p>
      </td>
      <td className="p-6 align-top">
        <p className="text-[#1d1d1f] leading-relaxed" style={{ fontSize: '1rem' }}>{stage.designerExpectation}</p>
        {stage.resourceLink && (
          <a href={stage.resourceLink.url} target="_blank" rel="noopener noreferrer"
            className={`${pillLink} mt-3`}
            style={{ backgroundColor: `${ACCENT}0d`, color: ACCENT }}>
            {stage.resourceLink.label}
          </a>
        )}
        {stage.hint && <StageHint hint={stage.hint} />}
        {(stage.methodology || stage.rules) && (
          <div className="mt-4 pt-4 border-t border-[#d2d2d7] space-y-3">
            {stage.methodology && <MethodBlock label={stage.methodLabel ?? ''} steps={stage.methodology} defaultOpen={!!stage.isCore} />}
            {stage.rules && <MethodBlock label={stage.rules.label} steps={stage.rules.steps} />}
          </div>
        )}
      </td>
      <td className="p-6 align-top">
        <p className="text-[#1d1d1f]" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>{stage.result}</p>
      </td>
    </motion.tr>
  );
}

function TableView({
  stages, language, viewMode, setViewMode
}: {
  stages: Stage[];
  language: Language;
  viewMode: ViewMode;
  setViewMode: (m: ViewMode) => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const tableHeaders = workflowText.tableHeaders;

  return (
    <div>
      <h1
        className="mb-4 text-center"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 300,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          color: '#1d1d1f',
          paddingTop: '2rem'
        }}
      >
        {workflowText.tableTitle[language]}
      </h1>
      <p className="text-center text-[#6e6e73] mx-auto max-w-xl" style={{ fontSize: '1.125rem', lineHeight: 1.6 }}>
        {workflowLede[language]}
      </p>
      <div className="flex justify-center mt-6 mb-8">
        <ViewToggle language={language} viewMode={viewMode} setViewMode={setViewMode} />
      </div>
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="bg-white rounded-3xl shadow-[0_8px_48px_rgba(0,0,0,0.08)] overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#d2d2d7]">
              <th className="text-left p-6 bg-gradient-to-b from-[#f5f5f7] to-white"
                style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', width: '18%' }}>
                {tableHeaders.stage[language]}
              </th>
              <th className="text-left p-6 bg-gradient-to-b from-[#f5f5f7] to-white"
                style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', width: '28%' }}>
                {tableHeaders.productAnalyst[language]}
              </th>
              <th className="text-left p-6 bg-gradient-to-b from-[#f5f5f7] to-white"
                style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', width: '32%' }}>
                {tableHeaders.designer[language]}
              </th>
              <th className="text-left p-6 bg-gradient-to-b from-[#f5f5f7] to-white"
                style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', width: '22%' }}>
                {tableHeaders.result[language]}
              </th>
            </tr>
          </thead>
          <tbody>
            {stages.map((stage, index) => (
              <TableRow key={index} stage={stage} index={index} isInView={isInView} />
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
    </div>
  );
}

function StageCard({ stage, index }: { stage: Stage; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <motion.div
      ref={ref}
      id={`stage-${stage.number}`}
      style={{ scrollMarginTop: 160 }}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="grid md:grid-cols-2 gap-12 items-start"
    >
      <div className={`${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16 md:order-2'}`}>
        <motion.div
          initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-baseline gap-6 mb-4">
            <span
              className="opacity-30"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(3rem, 5vw, 5rem)', fontWeight: 300, lineHeight: 1 }}
            >
              {stage.number}
            </span>
            <div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.01em' }}>
                {stage.title}
              </h3>
              {stage.subtitle && (
                <p className="text-[#6e6e73] mt-1" style={{ fontSize: '1.125rem' }}>{stage.subtitle}</p>
              )}
              {stage.isCore && (
                <div className="mt-4">
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: ACCENT, fontSize: '0.875rem', fontWeight: 600 }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
                    <Gloss>{stage.coreLabel ?? ''}</Gloss>
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <div className={`${index % 2 === 0 ? '' : 'md:order-1'}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
          style={{ border: stage.isCore ? `1px solid ${ACCENT}30` : 'none' }}
        >
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENT }} />
                <h4 className="text-[#1d1d1f]" style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  {stage.productRole}
                </h4>
              </div>
              <p className="text-[#1d1d1f] leading-relaxed" style={{ fontSize: '1rem' }}>
                {stage.productExpectation}
              </p>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#d2d2d7] to-transparent" />

            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENT, opacity: 0.6 }} />
                <h4 className="text-[#1d1d1f]" style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  {stage.designerRole}
                </h4>
              </div>
              <p className="text-[#1d1d1f] leading-relaxed" style={{ fontSize: '1rem' }}>
                {stage.designerExpectation}
              </p>
              {stage.resourceLink && (
                <a
                  href={stage.resourceLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${pillLink} mt-3`}
                  style={{ backgroundColor: `${ACCENT}0d`, color: ACCENT }}
                >
                  {stage.resourceLink.label}
                </a>
              )}
              {stage.hint && <StageHint hint={stage.hint} />}
            </div>

            {(stage.methodology || stage.rules) && (
              <>
                <div className="h-px bg-gradient-to-r from-transparent via-[#d2d2d7] to-transparent" />
                <div className="space-y-3">
                  {stage.methodology && <MethodBlock label={stage.methodLabel ?? ''} steps={stage.methodology} defaultOpen={!!stage.isCore} />}
                  {stage.rules && <MethodBlock label={stage.rules.label} steps={stage.rules.steps} />}
                </div>
              </>
            )}

            <div className="h-px bg-gradient-to-r from-transparent via-[#d2d2d7] to-transparent" />
            <div className="rounded-2xl px-5 py-4" style={{ backgroundColor: `${ACCENT}0d` }}>
              <p className="mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: ACCENT }}>
                {stage.resultLabel}
              </p>
              <p className="text-[#1d1d1f] leading-relaxed" style={{ fontSize: '1rem' }}>
                {stage.result}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function SpCalculator({ language, onBack }: { language: Language; onBack: () => void }) {
  const [brief,      setBrief]      = useState(false);
  const [research,   setResearch]   = useState(false);
  const [draft,      setDraft]      = useState(false);
  const [mainFlow,   setMainFlow]   = useState(false);
  const [mainFlowSP, setMainFlowSP] = useState(10);
  const [prep,       setPrep]       = useState(false);
  const [review,     setReview]     = useState(false);

  const total =
    (brief    ? 0.5 : 0) +
    (research ? 2 : 0) +
    (draft    ? 6 : 0) +
    (mainFlow ? mainFlowSP : 0) +
    (prep     ? 4 : 0) +
    (review   ? 1 : 0);

  const fmt = (n: number) => (language === 'ru' ? String(n).replace('.', ',') : String(n));

  const reset = () => {
    setBrief(false); setResearch(false); setDraft(false); setMainFlow(false);
    setMainFlowSP(10);  setPrep(false);  setReview(false);
  };

  const t = calculatorText;
  const stages = calculatorStages[language];

  const checkedMap: Record<string, boolean> = { brief, research, draft, mainFlow, prep, review };
  const setterMap: Record<string, (v: boolean) => void> = {
    brief: setBrief, research: setResearch, draft: setDraft, mainFlow: setMainFlow, prep: setPrep, review: setReview
  };

  const quickPicks = calculatorQuickPicks[language];

  return (
    <section className="px-6 pb-32" style={{ paddingTop: 80 }}>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={onBack}
            className="mb-4 text-[#6e6e73] hover:text-[#1d1d1f] transition-colors"
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: '0.875rem', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}
          >
            {t.back[language]}
          </button>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            {t.title[language]}
          </h1>
          <p className="text-[#6e6e73] mt-3" style={{ fontSize: '1rem', lineHeight: 1.6 }}>
            <Gloss>{t.subtitle[language]}</Gloss>
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Stages */}
          <div className="space-y-3 mb-4">
            {stages.map(stage => (
              <div
                key={stage.key}
                className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-200"
                style={{ border: checkedMap[stage.key] ? '1px solid rgba(29,29,31,0.15)' : '1px solid rgba(0,0,0,0.04)' }}
              >
                <label className="flex items-start gap-4 cursor-pointer px-6 py-5">
                  <input
                    type="checkbox"
                    checked={checkedMap[stage.key]}
                    onChange={e => setterMap[stage.key](e.target.checked)}
                    className="mt-1 flex-shrink-0"
                    style={{ width: 18, height: 18, accentColor: '#1d1d1f', cursor: 'pointer' }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span style={{ fontSize: '1rem', fontWeight: 500 }}>{stage.title}</span>
                      <span className="text-[#6e6e73]" style={{ fontSize: '0.875rem' }}>{stage.sp}</span>
                    </div>
                    <p className="text-[#6e6e73]" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>{stage.desc}</p>
                  </div>
                </label>

                {/* Main Flow slider */}
                {stage.key === 'mainFlow' && checkedMap['mainFlow'] && (
                  <div className="px-6 pb-5 pt-1 border-t border-[#d2d2d7]">
                    <div className="flex items-center gap-3 mb-3">
                      <input
                        type="range" min={2} max={16} value={mainFlowSP}
                        onChange={e => setMainFlowSP(Number(e.target.value))}
                        className="flex-1"
                        style={{ accentColor: '#1d1d1f', height: 3 }}
                      />
                      <span style={{ fontSize: '1rem', fontWeight: 500, minWidth: 48, textAlign: 'right' }}>{mainFlowSP} SP</span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {quickPicks.map(q => (
                        <button
                          key={q.sp}
                          onClick={() => setMainFlowSP(q.sp)}
                          className="transition-all duration-150"
                          style={{
                            fontSize: '0.875rem', padding: '0 16px', minHeight: 40, borderRadius: 100,
                            border: `1px solid ${mainFlowSP === q.sp ? '#1d1d1f' : '#d2d2d7'}`,
                            background: mainFlowSP === q.sp ? '#1d1d1f' : '#f5f5f7',
                            color: mainFlowSP === q.sp ? '#fff' : '#6e6e73',
                            cursor: 'pointer', fontFamily: "'Work Sans', sans-serif"
                          }}
                        >
                          {q.label} — {q.sp} SP
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

        </motion.div>
      </div>

      {/* Sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40" style={{ background: '#1d1d1f' }}>
        {(total > 16 || (total > 8 && total <= 16)) && (
          <div className="max-w-2xl mx-auto px-6 pt-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.5, paddingBottom: 10,
              color: total > 16 ? '#fca5a5' : '#fcd34d' }}>
              {total > 16 ? t.warn16[language] : t.warnHalf[language](fmt(total))}
            </p>
          </div>
        )}
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <span className="text-white/50" style={{ fontSize: '1rem' }}>
              {t.total[language]}:
            </span>
            <span className="text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.25rem', fontWeight: 300, lineHeight: 1 }}>
              {fmt(total)} SP
            </span>
          </div>
          <button
            onClick={reset}
            style={{
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 100, padding: '8px 20px', fontSize: '1rem', fontWeight: 500,
              cursor: 'pointer', color: '#fff', fontFamily: "'Work Sans', sans-serif",
              transition: 'all 0.2s'
            }}
          >
            {t.reset[language]}
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer({ language }: { language: Language }) {
  return (
    <footer className="py-20 px-6 border-t border-[#d2d2d7]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex items-center justify-center"
        >
          <div className="text-center space-y-1">
            <p className="text-[#6e6e73]" style={{ fontSize: '1rem' }}>
              {footerText.copyright[language]}
            </p>
            <p style={{ fontSize: '0.875rem', color: '#6e6e73' }}>
              {'SW Design Team · ' + ['a.mamyrin', 'gmail.com'].join('@')}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
