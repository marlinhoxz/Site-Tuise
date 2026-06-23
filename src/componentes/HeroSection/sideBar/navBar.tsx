import Image from "next/image";
import styles from "./navBar.module.css";
import Link from "next/link";

export default function Navar() {
  return (
    <header className={styles.sidebarContainer}>
        
        <Link href={'/'}> <Image width={120} height={87} src="/assets/TuiseBranco.png" alt="Logo Tuise" className={styles.logo}/></Link> 
        
      <nav className={styles.navContainer}>
        <ul className={styles.navLinks}>

        <li><Link href={"/"}>Inicio</Link></li>
        <li><Link href={"/sobreNos"}>Sobre Nós</Link></li>
        <li><Link href={"/servicos"}>Serviços</Link></li>
        <li><Link href={"/falaConosco"}>Fale Conosco</Link></li>
        </ul>
      </nav>
    <Link href={'/areadoColaborador'} className={styles.btn}>Areá do colaborador</Link>
    </header>
  );
}
