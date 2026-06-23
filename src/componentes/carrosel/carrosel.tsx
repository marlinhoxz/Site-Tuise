import styles from "./coressel.module.css";

export default function Carrossel() {
  return (
    <section className={styles.containerCarrossel}>
      <div className={styles.overlay} />
      <div className={styles.numeros}>
        <h2>
          {" "}
          <span>+</span> 10.000
        </h2>
        
        <p className={styles.Colaboradores}>Colaboradores diretos e indiretos</p>
      </div>
      <div className={styles.numeros}>
        <h2>
          {" "}
          <span>+</span> 500
        </h2>
        <p className={styles.homeCare}>Famílias atendidas em Home Care</p>
      </div>
      <div className={styles.numeros}>
        <h2>
          <span>+</span> 400
        </h2>
        <p className={styles.ambulancia}>Ambulâncias de última geração</p>
      </div>
    </section>
  );
}
