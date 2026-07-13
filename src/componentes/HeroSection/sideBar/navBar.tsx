"use client";

import Image from "next/image";
import styles from "./navBar.module.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <section>
      {isOpen && (
        <div className={styles.overlay} onClick={() => setIsOpen(false)} />
      )}

      <button
        className={`${styles.hamburger} ${isOpen ? styles.hamburgerHidden : ""}`}
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menu"
        aria-expanded={isOpen}
      >
        <Menu />
      </button>

      <header className={`${styles.sidebarContainer} ${isOpen ? styles.sidebarOpen : ""}`}>
        <Link href="/">
          <Image
            width={120}
            height={87}
            src="/assets/TuiseBranco.png"
            alt="Logo Tuise"
            className={styles.logo}
          />
        </Link>

        <button
          className={styles.closeBtn}
          onClick={() => setIsOpen(false)}
          aria-label="Fechar menu"
        >
          <X />
        </button>

        <nav className={styles.navContainer}>
          <ul className={styles.navLinks}>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/sobreNos">Sobre Nós</Link></li>
            <li><Link href="/servicos">Serviços</Link></li>
            <li><Link href="/falaConosco">Fale Conosco</Link></li>
          </ul>
        </nav>

        <Link href="/areadoColaborador" className={styles.btn}>
          Área do colaborador
        </Link>
      </header>
    </section>
  );
}