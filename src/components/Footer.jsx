import Shell from './Shell.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.shell}>
        <Shell size={56} ribs="var(--slate)" />
      </div>
      <div className={styles.soc}>
        <a href="https://www.instagram.com/esplanadapraiamar/" target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a href="https://www.facebook.com/esplanadapraiamar/" target="_blank" rel="noreferrer">
          Facebook
        </a>
      </div>
      <small>© {new Date().getFullYear()} Bar Praia Mar · São Martinho do Porto</small>
    </footer>
  );
}
