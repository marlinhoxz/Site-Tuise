import CardServico from "./cardServico/cardServico";
import styles from "./servicos.module.css";

const meusServicos = [
  {
    id: 1,
    titulo: "Locação de Ambulâncias",
    descricao: "Suporte básico e avançado com prontidão 24/7. Uma frota moderna, com manutenção rigorosa...",
    icone: "/ambulance.png",
    classeGlow: "glowVermelho"
  },
  {
    id: 2,
    titulo: "Gestão de Pessoas",
    descricao: "Alocação inteligente de profissionais de saúde qualificados. Unimos treinamento contínuo...",
    icone: "/user.png",
    classeGlow: "glowAzul"
  },
  {
    id: 3,
    titulo: "Home Care",
    descricao: "Recuperação segura com atendimento domiciliar humanizado e o suporte de uma equipe multiprofissional...",
    icone: "/house.png",
    classeGlow: "glowVerde"
  }
];

export default function Servicos() {
  return (<section className={styles.containerServicos}>

<div className={styles.titulo}>
    <h2>NOSSOS SERVIÇOS</h2>

</div>
<div className={styles.subText}>
<p>Combinamos gestão inteligente, profissionais capacitados e infraestrutura moderna para transformar a saúde pública.</p>
</div>
<div className={styles.contaierGrid}>
    {meusServicos.map(({id, titulo, descricao, icone, classeGlow}) => (
        <CardServico key={id} titulo={titulo}
        descricao={descricao}
        icone={icone}
        classeGlow={classeGlow}/>
    ))}

</div>
  </section>)
}
