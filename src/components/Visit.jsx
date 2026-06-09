import styles from './Visit.module.css';

export default function Visit() {
  return (
    <section className={styles.sec} id="visita">
      <div className="wrap">
        <div className={`eyebrow ${styles.eyebrow}`}>Visite-nos</div>
        <h2 className={`title ${styles.title}`}>À beira da baía</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h4>Morada</h4>
            <p>
              Av. Marginal 5, 648
              <br />
              2460-097 São Martinho do Porto
              <br />
              <a
                href="https://maps.google.com/?q=Bar+Praia+Mar+São+Martinho+do+Porto"
                target="_blank"
                rel="noreferrer"
              >
                Abrir no Google Maps →
              </a>
            </p>
          </div>
          <div className={styles.card}>
            <h4>Horário</h4>
            <p>
              Todos os dias
              <br />
              até às 02:00
              <br />
              Sábados à noite: esplanada cheia — venha cedo.
            </p>
          </div>
          <div className={styles.card}>
            <h4>Contacto</h4>
            <p>
              <a href="tel:+351961570938">961 570 938</a>
              <br />
              Comer no local · Take-away · Entrega
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
