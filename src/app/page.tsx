"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroSection from "@/componentes/HeroSection/heroSection";
import styles from "./page.module.css";
import Servicos from "@/componentes/Servicos/servicos";
import Carrossel from "@/componentes/carrosel/carrosel";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const servicoRef = useRef<HTMLDivElement>(null);
  const carrosselRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!servicoRef.current || !carrosselRef.current) return;

    gsap
      .timeline({
        scrollTrigger: {
          trigger: servicoRef.current,
          start: "top bottom",
          end: "top top",
          scrub: 1,
        },
      })
      .fromTo(
        servicoRef.current,
        {
          yPercent: 100,
          borderTopLeftRadius: "48px",
          borderTopRightRadius: "48px",
        },
        {
          yPercent: 0,
          borderTopLeftRadius: "0px",
          borderTopRightRadius: "0px",
          ease: "power1.out",
        }
      )
     

  }); 

return (
  <div className={styles.page}>
    <div ref={heroRef} className={styles.heroWrapper}>
      <HeroSection />
    </div>
  
    <div className={styles.servicosSpacer}>
      <div ref={servicoRef} className={styles.servicosWrapper}>
        <Servicos />
      </div>
    </div>
    <div className={styles.carosselWrapper}>
      <Carrossel />
    </div>
  </div>
);
}