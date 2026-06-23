"use client";

import { useRef } from "react";
import styles from "./cardServico.module.css";

interface CardProps {
  titulo: string;
  descricao: string;
  icone: string;
  classeGlow: string;
}

export default function CardServico({
  titulo,
  descricao,
  icone,
  classeGlow,
}: CardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    if (!wrapper || !card) return;

    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    wrapper.style.setProperty("--mouse-x", `${x}px`);
    wrapper.style.setProperty("--mouse-y", `${y}px`);

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    wrapper.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  }

  function handleMouseLeave() {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    if (!wrapper || !card) return;

    wrapper.style.setProperty("--mouse-x", `-999px`);
    wrapper.style.setProperty("--mouse-y", `-999px`);
    card.style.setProperty("--mouse-x", `-999px`);
    card.style.setProperty("--mouse-y", `-999px`);
    wrapper.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)`;
  }

  return (
    <div
      ref={wrapperRef}
      className={styles.cardWrapper}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        className={styles.cardContainer}
        data-glow={classeGlow}
      >
        <div className={`${styles.cardHeader} ${styles[classeGlow]}`}>
          <div className={styles.iconWrapper}>
            <img src={icone} alt={titulo} className={styles.iconImg} />
          </div>
        </div>

        <div className={styles.cardBody}>
          <h3 className={styles.tituloCard}>{titulo}</h3>
          <p className={styles.descricaoCard}>{descricao}</p>
          <button className={styles.btnDetalhes}>
            Ver detalhes <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
