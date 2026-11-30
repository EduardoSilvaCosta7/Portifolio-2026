import { motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowUpRight, BriefcaseBusiness, Home } from "lucide-react";

const projectAssets = import.meta.glob(
  ["../assets/images/*-banner.png", "../assets/images/*-gallery-*.png"],
  { eager: true, query: "?url", import: "default" },
);

const image = (path) => projectAssets[`../assets/images/${path}`];

const projects = {
  "projeto-acervo-vivo.html": {
    number: "01",
    shortName: "Acervo Vivo",
    title: "Plataforma Acervo Vivo",
    description: "Coordenação da criação e organização de uma plataforma digital pensada para preservar memória, estruturar conteúdo e apresentar o projeto com clareza e identidade.",
    accent: "#9b7b50",
    soft: "#efe8de",
    cover: image("acervo-vivo-banner.png"),
    coverAlt: "Identidade visual da plataforma Acervo Vivo",
    facts: [
      ["Papel", "Coordenação do projeto"],
      ["Entrega", "Estrutura, conteúdo e presença digital"],
      ["Contexto", "Cultura e preservação de memória"],
    ],
  },
  "projeto-pirania.html": {
    number: "02",
    shortName: "Pirania",
    title: "Remasterização do site Pirania",
    description: "Atualização visual e estrutural do site Pirania para organizar informações, reforçar sua identidade digital e construir uma experiência mais clara e responsiva.",
    accent: "#438bd6",
    soft: "#e2effc",
    cover: image("pirania-banner.png"),
    coverAlt: "Personagem e identidade do projeto Pirania",
    gallery: [image("pirania-gallery-01.png")],
    facts: [
      ["Papel", "Design e desenvolvimento"],
      ["Entrega", "Interface responsiva e identidade digital"],
      ["Foco", "Clareza, navegação e apresentação"],
    ],
  },
  "projeto-notae.html": {
    number: "03",
    shortName: "Notaê",
    title: "Notaê: sistema para escolas",
    description: "Criação de uma identidade de produto para um sistema voltado a escolas, com uma apresentação direta e acolhedora para comunicar a proposta da plataforma.",
    accent: "#e76f10",
    soft: "#fff0e4",
    cover: image("notae-banner.png"),
    coverAlt: "Identidade visual do sistema Notaê",
    gallery: [image("notae-gallery-01.png")],
    facts: [
      ["Papel", "Produto e identidade visual"],
      ["Entrega", "Conceito e interface do sistema"],
      ["Contexto", "Educação e gestão escolar"],
    ],
  },
};

function getProject() {
  const page = window.location.pathname.split("/").pop() || "projeto-acervo-vivo.html";
  return projects[page] || projects["projeto-acervo-vivo.html"];
}

export default function ProjectPage() {
  const project = getProject();
  const gallery = project.gallery || [];

  return (
    <div className="project-page" style={{ "--project-accent": project.accent, "--project-soft": project.soft }}>
      <header className="project-topbar">
        <a className="project-topbar__home" href="index.html" aria-label="Ir para o início"><Home /></a>
        <span><BriefcaseBusiness /> Projeto {project.number}</span>
        <a href="experiencias.html">Todos os projetos</a>
      </header>

      <main>
        <section className="project-hero" aria-labelledby="project-title">
          <motion.div className="project-hero__copy" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}>
            <span className="project-kicker">Canal {project.number} · {project.shortName}</span>
            <h1 id="project-title">{project.title}</h1>
            <p>{project.description}</p>
            <a className="project-hero__button" href="#visual">Explorar o projeto <ArrowDown /></a>
          </motion.div>

          <motion.figure className="project-console-card" initial={{ opacity: 0, y: 26, scale: .93 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .1 }}>
            <span className="project-console-card__screen"><img src={project.cover} alt={project.coverAlt} /></span>
            <figcaption>{project.shortName}<i aria-hidden="true" /></figcaption>
          </motion.figure>
        </section>

        <section className="project-facts" aria-label="Informações do projeto">
          {project.facts.map(([label, value]) => (
            <div key={label}><span>{label}</span><strong>{value}</strong></div>
          ))}
        </section>

        <section className="project-gallery" id="visual" aria-labelledby="visual-title">
          <header>
            <span>Visual do projeto</span>
            <h2 id="visual-title">Uma visão mais próxima</h2>
          </header>
          <figure><img src={project.cover} alt={project.coverAlt} /></figure>
          {gallery.map((galleryImage, index) => (
            <figure key={galleryImage}><img src={galleryImage} alt={`${project.shortName}: detalhe ${index + 1}`} /></figure>
          ))}
        </section>
      </main>

      <footer className="project-footer">
        <a href="experiencias.html"><ArrowLeft /> Voltar aos projetos</a>
        <a href="mailto:eduardosilcos@gmail.com">Conversar sobre um projeto <ArrowUpRight /></a>
      </footer>
    </div>
  );
}
