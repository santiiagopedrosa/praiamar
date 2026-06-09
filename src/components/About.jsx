import Shell from './Shell.jsx';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="sobre">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <div className="eyebrow">A esplanada</div>
          <h2 className="title">De frente para a baía, desde sempre</h2>
          <p className={styles.text}>
            Na Avenida Marginal de São Martinho do Porto, o Praia Mar é o ponto de encontro de
            quem acaba o dia de praia e de quem o quer começar bem. Refeições caseiras, prato do
            dia, petiscos para partilhar e um terraço duplo virado para uma das baías mais
            bonitas de Portugal.
          </p>
          <p className={styles.text}>
            Abrimos cedo e fechamos tarde — às duas da manhã ainda cá estamos, com a esplanada
            cheia e o mar ali ao lado.
          </p>
          <div className={styles.factline}>
            <div className={styles.fact}>
              <b>4,4 ★</b>
              <span>922 críticas</span>
            </div>
            <div className={styles.fact}>
              <b>5–10 €</b>
              <span>por pessoa</span>
            </div>
            <div className={styles.fact}>
              <b>02:00</b>
              <span>aberto até</span>
            </div>
          </div>
        </div>
        <div className={styles.shellWrap}>
          <div className={styles.shellDisc}>
            <Shell size={200} />
          </div>
        </div>
      </div>
    </section>
  );
}
