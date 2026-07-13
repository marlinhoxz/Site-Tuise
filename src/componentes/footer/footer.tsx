import Image from "next/image";
import styles from "./footer.module.css"
import Link from "next/link";


export default function Footer() {
    return (
        <footer className={styles.container}>
            <div className={styles.footerContainer}>

            <div className={styles.logoContainer}>

            <div className={styles.logo}>
            <Image width={170} height={80} src={'/assets/LogoTuiseBranca.png'} alt="Logo Tuise" />
            <Image width={120} height={80} src={'/assets/amigadamulher.png'} alt="Logo Mulher"/>
            </div>
            <div className={styles.textContainer}>
            <h2>Tuise Gestão Integrada</h2>
            <p>Soluções inteligentes e integradas voltadas para a máxima eficiência, segurança e conformidade no segmento de saúde.</p>
            </div>
            </div>

           

            <div className={styles.acessos}>
                <h3>Acessos Rápidos</h3>
             <Link href="/">Inicio</Link>
            <Link href="/sobreNos">Sobre Nós</Link>
            <Link href="/servicos">Serviços</Link>
            <Link href="/falaConosco">Fale Conosco</Link>
            </div>
            <div className={styles.acessos}>
                <h3>Serviços</h3>
                <p>Locação de Ambulância</p>
                <p>Gestão de Pessoas</p>
                <p>Home Care</p>
            </div>
            <div className={styles.acessos}>
                <h3>Localização</h3>
                <p>Matriz – Rio de Janeiro, Rua Califórnia, Nº 81 – Penha- RJCEP: 21020-150</p>
                <p>Filial – Duque de Caxias, Av. Primavera, Nº 628 – Jardim Primavera CEP: 25215-300</p>
                <p>Filial – São Paulo, Av. Paulista, Nº 1636, Sala 1105/1718 São Paulo – SP CEP: 01.310-200</p>
            </div>
            </div>
           <div className={styles.certificados}>
                <Image width={90} height={80} src={'/assets/iso9001.png'} alt="Logo iso"/>
                <Image width={90} height={80} src={'/assets/iso14001.png'} alt="Logo iso"/>
                <Image width={90} height={80} src={'/assets/iso45001.png'} alt="Logo iso"/>
           </div>
        </footer>
    );
}