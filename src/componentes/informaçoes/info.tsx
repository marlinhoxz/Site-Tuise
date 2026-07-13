"use client";

import { useState, FormEvent } from "react";
import styles from "./info.module.css";
import Link from "next/link";

import dynamic from "next/dynamic";

const MapaContato = dynamic(() => import("../mapaContato/mapaContato"), {
  ssr: false,
});
interface FormData {
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  comoConheceu: string;
  mensagem: string;
}

const initialFormData: FormData = {
  nome: "",
  email: "",
  telefone: "",
  assunto: "",
  comoConheceu: "",
  mensagem: "",
};

export default function InfoPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");

    if (!formData.nome || !formData.email || !formData.assunto) {
      setErro("Por favor, preencha nome, e-mail e assunto.");
      return;
    }

    setEnviando(true);

    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Falha ao enviar");

      setEnviado(true);
      setFormData(initialFormData);
    } catch (err) {
      setErro("Não foi possível enviar sua mensagem. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className={styles.infoContainer}>
      <div className={styles.mapaWrapper}>
        <h2>Como nos encontrar</h2>
        <MapaContato />
        <div className={styles.iconsRedes}>
        <p>Outros meios de Contatos:</p>
          <Link href={'#'}><img src="insta.png" alt="Insta" /> </Link>
          <Link href={'#'}><img src="zap.png" alt="Zap" /></Link>
        <Link href={'#'}>  <img src="linkedin.png" alt="Linkedin" /></Link>
        </div>
      </div>

      <div className={styles.containerForm}>
        <div className={styles.containerText}>
          <h2>Como podemos colaborar com você hoje?</h2>
          <p>
            Descreva sua solicitação com o máximo de detalhes. Nossa
            prioridade é dar o direcionamento correto para que você seja
            atendido com total pontualidade.
          </p>
        </div>

        <div className={styles.icons}>
          <a href="mailto:falecom@tuise.com.br" className={styles.iconLink}>
            <img src="/assets/email.png" alt="Ícone de e-mail" />
            falecom@tuise.com.br
          </a>
          <a href="tel:+5524226391135" className={styles.iconLink}>
            <img src="/assets/phone.png" alt="Ícone de telefone" />
            +55 (24) 2263-9135
          </a>
        </div>

        <form onSubmit={handleSubmit} className={styles.inputsContaienr}>
          <div className={styles.inputName}>
            <label htmlFor="nome">Nome Completo</label>
            <input
              id="nome"
              name="nome"
              type="text"
              placeholder="informe o seu nome"
              value={formData.nome}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.info1}>
            <div>
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="informe seu email principal"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="telefone">Telefone</label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                placeholder="informe seu número"
                value={formData.telefone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className={styles.info2}>
            <div>
              <label htmlFor="assunto">Assunto</label>
              <select
                name="assunto"
                id="assunto"
                value={formData.assunto}
                onChange={handleChange}
                required
              >
                <option value="">Escolha uma opção</option>
                <option value="orcamento">Orçamento</option>
                <option value="suporte">Suporte</option>
                <option value="parceria">Parceria</option>
                <option value="duvida">Dúvida geral</option>
                <option value="outro">Outro</option>
              </select>
            </div>

            <div>
              <label htmlFor="comoConheceu">Como nos conheceu</label>
              <select
                name="comoConheceu"
                id="comoConheceu"
                value={formData.comoConheceu}
                onChange={handleChange}
              >
                <option value="">Escolha uma opção</option>
                <option value="google">Google</option>
                <option value="instagram">Instagram</option>
                <option value="indicacao">Indicação</option>
                <option value="linkedin">LinkedIn</option>
                <option value="outro">Outro</option>
              </select>
            </div>
          </div>

          <div className={styles.mensageBox}>
            <label htmlFor="mensagem">Mensagem</label>
            <textarea
              id="mensagem"
              name="mensagem"
              placeholder="como podemos ajudar"
              value={formData.mensagem}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, mensagem: e.target.value }))
              }
              rows={4}
            />
          </div>

          {erro && <p className={styles.erro}>{erro}</p>}
          {enviado && (
            <p className={styles.sucesso}>
              Mensagem enviada com sucesso! Em breve entraremos em contato.
            </p>
          )}

          <button type="submit" className={styles.botaoEnviar} disabled={enviando}>
            {enviando ? "Enviando..." : "Enviar"}
          </button>
        </form>
      </div>
    </section>
  );
}