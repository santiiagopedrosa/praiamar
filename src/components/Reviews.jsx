import { REVIEWS } from '../data/reviews.js';
import styles from './Reviews.module.css';

export default function Reviews() {
  return (
    <section id="criticas">
      <div className="wrap">
        <div className="eyebrow">Críticas</div>
        <div className={styles.head}>
          <span className={styles.score}>4,4</span>
          <span className={styles.stars}>★★★★½</span>
          <span className={styles.count}>922 críticas no Google</span>
        </div>
        <div className={styles.grid}>
          {REVIEWS.map((r) => (
            <article className={styles.card} key={r.text.slice(0, 20)}>
              <p>“{r.text}”</p>
              <span>{r.who}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
