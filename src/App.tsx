import { useEffect, useRef, useState, type RefObject } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AccordionGroup, type AccordionItem } from './components/Accordion';
import { Icon, type IconName } from './components/Icon';
import { CoverIllustration, Flower, GraduationIllustration, StoryIllustration, TimelineIllustration } from './components/Illustrations';
import { Sidebar, type PageId } from './components/Sidebar';
import { academic, caseBIntro, caseBReflection, introduction, reflection, resources, storyIcons, storyTones } from './data/content';
import { story } from './data/story';

const sectionTransitions = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -5 },
};

function Topline({ menuOpen, onMenu, buttonRef }: { menuOpen: boolean; onMenu: () => void; buttonRef: RefObject<HTMLButtonElement | null> }) {
  return <div className="topline">
    <button ref={buttonRef} className="mobile-menu-button" type="button" aria-controls="main-menu" aria-expanded={menuOpen} onClick={onMenu}>
      <Icon name="menu" /> <span>Menú</span>
    </button>
    <span className="eyebrow">CASO 4 · ACTIVIDAD FINAL</span>
    <Icon name="sparkles" className="top-sparkle" />
  </div>;
}

function Footer() {
  return <footer className="content-footer"><span className="footer-flower"><Flower /></span><em>Aprendiendo hoy, inspirando mañana.</em></footer>;
}

function PageTitle({ tone, icon, eyebrow, title, quote }: { tone: 'pink' | 'mint'; icon: IconName; eyebrow: string; title: string; quote: string }) {
  return <header className={`panel section-title ${tone}`}>
    <Icon name={icon} className="section-title-icon" />
    <span className="eyebrow">{eyebrow}</span>
    <h1>{title}</h1>
    <em>{quote}</em>
  </header>;
}

function AcademicCard() {
  const rows: { label: string; value: string; icon: IconName }[] = [
    { label: 'Programa', value: academic.program, icon: 'graduation' },
    { label: 'Universidad', value: academic.university, icon: 'school' },
    { label: 'Curso', value: academic.course, icon: 'book' },
    { label: 'Código', value: academic.code, icon: 'hash' },
    { label: 'Grupo', value: academic.group, icon: 'users' },
    { label: 'Docente', value: academic.instructor, icon: 'user' },
    { label: 'Actividad', value: academic.activity, icon: 'clipboard' },
    { label: 'Año', value: academic.year, icon: 'calendar' },
  ];
  return <article className="panel mint academic-card">
    <div className="profile-row">
      <div className="avatar">RB</div>
      <div><span className="eyebrow">PERMÍTEME PRESENTARME</span><h2>{academic.name}</h2><span>Estudiante y futura docente de matemáticas</span></div>
    </div>
    <div className="soft-divider" />
    <dl className="academic-details">
      {rows.map(row => <div className="academic-row" key={row.label}><dt><Icon name={row.icon} /><span>{row.label}</span></dt><dd>{row.value}</dd></div>)}
    </dl>
  </article>;
}

const accessCards: { id: PageId; label: string; title: string; subtitle: string; icon: IconName; tone: 'pink'|'mint' }[] = [
  { id: 'case-a', label: 'CASO A', title: 'Planificando mi futuro', subtitle: 'Planificación universitaria', icon: 'calendar', tone: 'pink' },
  { id: 'case-b', label: 'CASO B', title: 'Los recursos que impulsan mis sueños', subtitle: 'Investigación en matemáticas', icon: 'book', tone: 'mint' },
  { id: 'case-c', label: 'CASO C', title: 'La huella que inspiró mi vocación', subtitle: 'Mis referentes para estudiar matemáticas', icon: 'heart', tone: 'pink' },
];

function HomePage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return <section className="page-section home-page grid gap-5" aria-labelledby="home-title">
    <div className="panel pale hero-panel centered">
      <CoverIllustration />
      <span className="eyebrow">PLANIFICACIÓN · RECURSOS · INSPIRACIÓN</span>
      <h1 id="home-title">Construyendo mi futuro profesional</h1>
      <em className="hero-quote">Cada aprendizaje, una oportunidad. Cada esfuerzo, un paso hacia mis sueños.</em>
    </div>
    <section className="intro-copy">
      <h2>Acerca de esta presentación</h2>
      {introduction.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </section>
    <AcademicCard />
    <section className="journey-section" aria-labelledby="journey-title">
      <h2 id="journey-title">Un recorrido por mis aprendizajes</h2>
      <div className="journey-cards">
        {accessCards.map(item => <button className={`panel case-access w-full ${item.tone}`} type="button" key={item.id} onClick={() => onNavigate(item.id)}>
          <Icon name={item.icon} />
          <span className="case-access-copy"><small className="eyebrow">{item.label}</small><strong>{item.title}</strong><small>{item.subtitle}</small></span>
          <ArrowRight className="icon access-arrow" aria-hidden="true" />
        </button>)}
      </div>
    </section>
    <Footer />
  </section>;
}

function CaseAPage() {
  return <section className="page-section" aria-labelledby="case-a-title">
    <PageTitle tone="pink" icon="calendar" eyebrow="CASO A · PLANIFICACIÓN UNIVERSITARIA" title="Planificando mi futuro" quote="Los grandes sueños comienzan con pequeños pasos y decisiones conscientes." />
    <section className="text-section">
      <h2>Mi planificación académica</h2>
      <p>Para desarrollar este caso, elaboré una línea del tiempo interactiva en la que organizo mi trayectoria universitaria y las asignaturas que proyecto matricular en los próximos periodos académicos, teniendo en cuenta mis posibilidades y metas profesionales.</p>
    </section>
    <article className="panel mint timeline-card">
      <div className="timeline-illustration"><TimelineIllustration /></div>
      <div className="timeline-info">
        <h2>Mi camino hacia la docencia</h2>
        <p>Línea del tiempo interactiva · 2025–2032.</p>
        <div className="timeline-stats">
          <div><strong>160</strong><span>Créditos de la carrera</span></div>
          <div><strong>2032</strong><span>Meta académica proyectada</span></div>
        </div>
        <small className="projection-note">La fecha es una proyección y puede modificarse.</small>
        <a className="external-link" href="https://mi-camino-hacia-la-docencia.vercel.app/" target="_blank" rel="noopener noreferrer">
          Explorar mi línea del tiempo <Icon name="external" />
        </a>
        <small className="resource-note">Recurso web independiente.</small>
      </div>
    </article>
    <article className="panel pale representation-card">
      <h2><Icon name="heart" /> ¿Qué representa para mí?</h2>
      <p>Esta planificación me permite visualizar mis metas, organizar mi proceso de matrícula y reconocer que cada semestre representa una nueva oportunidad para acercarme a la docente que sueño llegar a ser.</p>
    </article>
    <Footer />
  </section>;
}

function CaseBPage() {
  const accordionItems: AccordionItem[] = resources.map(resource => ({
    title: resource.title,
    icon: resource.icon,
    tone: resource.tone,
    paragraphs: [resource.text],
  }));
  return <section className="page-section" aria-labelledby="case-b-title">
    <PageTitle tone="mint" icon="book" eyebrow="CASO B · INVESTIGACIÓN EN MATEMÁTICAS" title="Los recursos que impulsan mis sueños" quote="Prepararme hoy para alcanzar las metas del mañana." />
    <section className="text-section resource-section">
      <h2>¿Qué recursos necesito para continuar mi carrera universitaria?</h2>
      <p>{caseBIntro}</p>
      <p className="selection-hint">Selecciona cada recurso para conocer su contenido.</p>
      <AccordionGroup items={accordionItems} label="Recursos para mi formación universitaria" />
    </section>
    <article className="panel mint importance-card">
      <h2><Icon name="lightbulb" /> ¿Por qué es importante identificar y organizar los recursos necesarios para mi carrera?</h2>
      <div className="soft-divider" />
      {caseBReflection.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </article>
    <Footer />
  </section>;
}

function CaseCPage() {
  const items: AccordionItem[] = story.chapters.map((chapter, index) => ({
    title: chapter.title,
    icon: storyIcons[index],
    tone: storyTones[index],
    paragraphs: chapter.paragraphs,
    pullQuotes: index === 3 ? [
      '«Tú puedes dar más de lo que ya das».',
      '«Me gusta lo complicado, me atrae lo difícil y me enamoro de lo imposible».',
    ] : undefined,
  }));
  return <section className="page-section story-page" aria-labelledby="case-c-title">
    <PageTitle tone="pink" icon="heart" eyebrow="CASO C · MIS REFERENTES" title="La huella que inspiró mi vocación" quote="Mis referentes para estudiar matemáticas." />
    <div className="panel pale story-hero centered">
      <StoryIllustration />
      <span className="eyebrow">LAS PERSONAS QUE DEJAN HUELLAS</span>
      <h2>Hay enseñanzas que no terminan en el aula, sino que permanecen en el corazón y transforman nuestro futuro.</h2>
    </div>
    <article className="panel mint story-introduction">
      <blockquote className="story-lead">{story.introQuote}</blockquote>
      {story.introParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </article>
    <section className="story-chapters" aria-labelledby="chapters-title">
      <h2 id="chapters-title">Una historia que merece ser contada</h2>
      <AccordionGroup items={items} label="Siete capítulos de mi historia" />
    </section>
    <article className="panel pale story-ending centered">
      <Icon name="heart" />
      <blockquote>{story.closingQuote}</blockquote>
      <strong>{story.author}</strong>
      <small>{story.authorSubtitle}</small>
    </article>
    <Footer />
  </section>;
}

const reflectionSteps = [
  { title: 'Planificar', description: 'Organizar mi trayectoria académica para avanzar hacia mis metas.', icon: 'calendar' as const, tone: 'pink' as const },
  { title: 'Prepararme', description: 'Reconocer los recursos que necesito para fortalecer mi formación.', icon: 'book' as const, tone: 'mint' as const },
  { title: 'Inspirarme', description: 'Valorar las enseñanzas y las personas que han marcado mi vocación.', icon: 'heart' as const, tone: 'pink' as const },
];

function ReflectionPage() {
  return <section className="page-section" aria-labelledby="reflection-title">
    <div className="panel mint reflection-hero centered">
      <span className="eyebrow">REFLEXIÓN FINAL</span>
      <GraduationIllustration />
      <h1 id="reflection-title">Mis sueños, mi compromiso</h1>
      <em>El futuro que deseo alcanzar comienza con las decisiones que tomo hoy.</em>
    </div>
    <div className="reflection-steps">
      {reflectionSteps.map(step => <article className={`panel ${step.tone}`} key={step.title}><h2><Icon name={step.icon} /> {step.title}</h2><p>{step.description}</p></article>)}
    </div>
    <section className="text-section reflection-copy" aria-label="Reflexión general">
      {reflection.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </section>
    <article className="panel pale gratitude-card centered">
      <Icon name="heart" />
      <h2>¡Gracias por acompañarme en este recorrido!</h2>
      <em>{academic.name}</em>
    </article>
    <Footer />
  </section>;
}

function renderPage(page: PageId, onNavigate: (page: PageId) => void) {
  switch (page) {
    case 'home': return <HomePage onNavigate={onNavigate} />;
    case 'case-a': return <CaseAPage />;
    case 'case-b': return <CaseBPage />;
    case 'case-c': return <CaseCPage />;
    case 'reflection': return <ReflectionPage />;
  }
}

export default function App() {
  const [page, setPage] = useState<PageId>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const navigate = (next: PageId) => {
    setPage(next);
    setMenuOpen(false);
    if (mainRef.current) mainRef.current.scrollTop = 0;
    if (window.matchMedia('(max-width: 700px)').matches) requestAnimationFrame(() => menuTriggerRef.current?.focus());
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        requestAnimationFrame(() => menuTriggerRef.current?.focus());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return <div className="app-shell">
    <Sidebar current={page} open={menuOpen} onNavigate={navigate} onClose={() => { setMenuOpen(false); menuTriggerRef.current?.focus(); }} />
    <main className="main-scroll" ref={mainRef} id="main-content">
      <div className="content-column mx-auto">
        <Topline menuOpen={menuOpen} onMenu={() => setMenuOpen(value => !value)} buttonRef={menuTriggerRef} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            variants={sectionTransitions}
            initial={reduceMotion ? false : 'initial'}
            animate="animate"
            exit={reduceMotion ? undefined : 'exit'}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }}
          >
            {renderPage(page, navigate)}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  </div>;
}
