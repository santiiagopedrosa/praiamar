import Shell from './Shell.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={styles.hero} id="topo">
      <div className={styles.inner}>
        <Shell size={210} />
        <h1>PRAIA MAR</h1>
        <div className={styles.sub}>Esplanada</div>
        <p className={styles.lead}>
          Petiscos, imperiais frescas e o melhor lugar para ver a maré subir na baía de São
          Martinho do Porto.
        </p>
        <div className={styles.ctaRow}>
          <a className={`${styles.btn} ${styles.fill}`} href="#menu" onClick={go('menu')}>
            Ver menu
          </a>
          <a
            className={styles.btn}
            href="https://maps.google.com/?q=Bar+Praia+Mar+São+Martinho+do+Porto"
            target="_blank"
            rel="noreferrer"
          >
            Como chegar
          </a>
        </div>
      </div>
    </header>
  );
}
