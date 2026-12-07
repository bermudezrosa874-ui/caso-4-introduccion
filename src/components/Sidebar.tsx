import { useEffect, useRef, useState } from 'react';
import { Icon, type IconName } from './Icon';
import { Flower, Monogram } from './Illustrations';
import { academic } from '../data/content';

export type PageId = 'home' | 'case-a' | 'case-b' | 'case-c' | 'reflection';

const navigation: { id: PageId; title: string; subtitle?: string; icon: IconName }[] = [
  { id: 'home', title: 'Inicio', icon: 'house' },
  { id: 'case-a', title: 'Caso A', subtitle: 'Planificando mi futuro', icon: 'calendar' },
  { id: 'case-b', title: 'Caso B', subtitle: 'Los recursos que impulsan mis sueños', icon: 'book' },
  { id: 'case-c', title: 'Caso C', subtitle: 'La huella que inspiró mi vocación', icon: 'heart' },
  { id: 'reflection', title: 'Reflexión final', icon: 'graduation' },
];

interface SidebarProps {
  current: PageId;
  open: boolean;
  onNavigate: (page: PageId) => void;
  onClose: () => void;
}

export function Sidebar({ current, open, onNavigate, onClose }: SidebarProps) {
  const firstNavRef = useRef<HTMLButtonElement>(null);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 700px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 700px)');
    const update = () => setIsMobile(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return <>
    <button className={`sidebar-veil ${open ? 'is-open' : ''}`} aria-label="Cerrar menú" aria-hidden={!open} inert={!open} tabIndex={open ? 0 : -1} onClick={onClose} />
    <aside className={`sidebar ${open ? 'is-open' : ''}`} id="main-menu" aria-label="Navegación principal" aria-hidden={!open && isMobile} inert={!open && isMobile}>
      <div className="sidebar-brand">
        <Monogram />
        <strong>Rosalinda</strong>
        <span>Construyendo mi futuro</span>
      </div>
      <div className="sidebar-divider" />
      <p className="menu-label">MENÚ</p>
      <nav className="side-nav" aria-label="Secciones">
        {navigation.map((item, index) => <button
          key={item.id}
          ref={index === 0 ? firstNavRef : undefined}
          type="button"
          className={`side-link ${current === item.id ? 'is-active' : ''}`}
          aria-current={current === item.id ? 'page' : undefined}
          onClick={() => onNavigate(item.id)}
        >
          <Icon name={item.icon} />
          <span className="side-link-label"><strong>{item.title}</strong>{item.subtitle && <small>{item.subtitle}</small>}</span>
        </button>)}
      </nav>
      <div className="sidebar-bottom">
        <Flower />
        <em>Crecer, aprender y soñar.</em>
        <div className="sidebar-divider" />
        <span>{academic.program}</span>
        <span>UNAD · {academic.year}</span>
      </div>
    </aside>
  </>;
}
