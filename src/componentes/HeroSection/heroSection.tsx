import NavBar from "./sideBar/navBar";
import styles from "./heroSection.module.css";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className={styles.heroContainer}>
      <NavBar />

      <div className={styles.containerVideo}>
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/thumbVideo.webp"
          className={styles.heroVideo}
        >
          <source src="/Tuise.mp4" type="video/mp4" />
        </video>

        <div className={styles.overlay} />
        <div className={styles.overlayBlack} />
      </div>

      <div className={styles.heroContent}>
        <h1>
          Transformando a <span>Gestão Integrada </span>
          em 
           {' '}<span>eficiência</span>{' '}
          operacional.
        </h1>
        <Link href={'/areadoColaborador'} className={styles.btn}>Saiba mais</Link>
      </div>
    </section>
  );
}
