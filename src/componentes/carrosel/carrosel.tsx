"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import styles from "./coressel.module.css";

const items = [
  { numero: "10.000", descricao: "Colaboradores diretos e indiretos", className: styles.Colaboradores },
  { numero: "500", descricao: "Famílias atendidas em Home Care", className: styles.homeCare },
  { numero: "400", descricao: "Ambulâncias de última geração", className: styles.ambulancia },
  { numero: "10.000", descricao: "Colaboradores diretos e indiretos", className: styles.Colaboradores },
  { numero: "500", descricao: "Famílias atendidas em Home Care", className: styles.homeCare },
  { numero: "400", descricao: "Ambulâncias de última geração", className: styles.ambulancia },
];

const pasteItems = [...items, ...items, ...items]

export default function Carrossel() {
  return (
    <section className={styles.containerCarrossel}>
      <div className={styles.overlay} />
      <Swiper
        modules={[Autoplay]}
        loop={true}
        freeMode={true}
        autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false}}
        slidesPerView= "auto"
        speed={3000}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 30 },
        }}
        className={styles.swiper}
      >
        {pasteItems.map((item, index) => (
          <SwiperSlide key={index} className={styles.slide}>
            <div className={styles.numeros}>
              <h2>
                <span>+</span> {item.numero}
              </h2>
              <p className={item.className}>{item.descricao}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}