import { MENU } from '../data/menu.js';
import styles from './Menu.module.css';

export default function Menu() {
  return (
    <section className={styles.sec} id="menu">
      <div className="wrap">
        <div className={`eyebrow ${styles.eyebrow}`}>Menu</div>
        <h2 className={`title ${styles.title}`}>Da maré para a mesa</h2>
        <div className={styles.grid}>
          {MENU.map((m) => (
            <div key={m.cat}>
              <h3 className={styles.cat}>{m.cat}</h3>
              {m.items.map(([name, price]) => (
                <div className={styles.dish} key={name}>
                  <em>{name}</em>
                  <i />
                  <b>{price}</b>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className={styles.note}>
          Pergunte pelo prato do dia — muda com a maré e com o mercado. Comer no local ·
          take-away · entrega.
        </p>
      </div>
    </section>
  );
}
