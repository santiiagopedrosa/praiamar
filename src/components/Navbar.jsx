import { useEffect, useState } from 'react';
import Shell from './Shell.jsx';
import styles from './Navbar.module.css';

const LINKS = [
  ['sobre', 'A esplanada'],
  ['menu', 'Menu'],
  ['criticas', 'Críticas'],
  ['visita', 'Visite-nos'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.solid : ''}`}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#topo" onClick={go('topo')}>
          <Shell size={34} />
          <b>PRAIA&nbsp;MAR</b>
        </a>
        <button
          className={styles.hamb}
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
        <div className={`${styles.links} ${open ? styles.open : ''}`}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={go(id)}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
