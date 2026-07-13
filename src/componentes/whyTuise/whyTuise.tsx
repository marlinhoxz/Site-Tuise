import Image from "next/image";
import styles from "./whyTuise.module.css";
import { CircleCheck } from "lucide-react";

export default function WhyTuise() {
  return (
    <section className={styles.container}>
      <div className={styles.containerImg}>
        <div className={styles.containerImg1}>
          <Image
            width={500}
            height={300}
            src={"/assets/image1.png"}
            alt="Imagem Gestão"
          />
        </div>
        <div className={styles.containerImg2}>
          <Image
            width={300}
            height={300}
            src={"/assets/image2.png"}
            alt="Imagem Cuidadora"
          />
          <Image
            width={300}
            height={300}
            src={"/assets/image3.png"}
            alt="Imagem Ambulância"
          />
        </div>
      </div>

      <div className={styles.textContainer}>
        <h3>Por que a Tuise?</h3>
        <div className={styles.mais}>
          <p>
            <CircleCheck className={styles.icon} width={30} />
            Mais de 20 anos de experiência de mercado
          </p>
          <p>
            <CircleCheck className={styles.icon} width={30} />
            Processos certificados mundialmente
          </p>
          <p>
            <CircleCheck className={styles.icon} width={30} />
            Rigor técnico sem perder a sensibilidade do cuidado
          </p>
          <p>
            <CircleCheck className={styles.icon} width={30} />
            Monitoramento em Tempo Real
          </p>
          <p>
            <CircleCheck className={styles.icon} width={30} />
            Liderança em gestão de saúde
          </p>
          <p>
            <CircleCheck className={styles.icon} width={30} />
            Especialistas altamente qualificados
          </p>

          <div className={styles.infos}>
            <div className={styles.info}>
              <p>anos</p>
              <h2>
                <span>+</span>20
              </h2>
            </div>
            <div className={styles.info}>
              <p>cidades</p>
              <h2>
                <span>+</span>50
              </h2>
            </div>
            <div className={styles.info}>
              <p>clientes</p>
              <h2>
                <span>+</span>500
              </h2>
            </div>
          </div>
        </div>
      </div>
        <div className={styles.selo}>
            <div className={styles.circule}>

            <img src="/assets/selo.png" alt="selo" />
            </div>
            <p>A 1ª em ambulâncias do RJ com ISO 9001 | 45001</p>
        </div>
    </section>
  );
}
