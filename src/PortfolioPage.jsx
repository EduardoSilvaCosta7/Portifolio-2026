import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Grid3X3 } from "lucide-react";

const imageFiles = import.meta.glob("../assets/images/*-card.png", {
  eager: true,
  query: "?url",
  import: "default",
});

const image = (name) => imageFiles[`../assets/images/${name}`];

const projects = [
  { number: "01", name: "Acervo Vivo", role: "Coordenação de projeto", href: "projeto-acervo-vivo.html", image: image("acervo-vivo-card.png"), color: "#9b7b50" },
  { number: "02", name: "Pirania", role: "Design & desenvolvimento", href: "projeto-pirania.html", image: image("pirania-card.png"), color: "#438bd6" },
  { number: "03", name: "Notaê", role: "Produto & identidade", href: "projeto-notae.html", image: image("notae-card.png"), color: "#e76f10" },
];

export default function PortfolioPage() {
  return (
    <div className="library-page">
      <header className="library-topbar">
        <a href="index.html"><ArrowLeft /> Início</a>
        <span><Grid3X3 /> Biblioteca de projetos</span>
        <i aria-hidden="true" />
      </header>

      <main>
        <motion.header className="library-heading" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <span>Todos os canais</span>
          <h1>Projetos & trabalhos</h1>
          <p>Selecione um projeto para conhecer o contexto, minha atuação e as principais entregas.</p>
        </motion.header>

        <section className="library-grid" aria-label="Todos os projetos">
          {projects.map((project, index) => (
            <motion.a
              href={project.href}
              className="library-card"
              style={{ "--card-accent": project.color }}
              initial={{ opacity: 0, y: 24, scale: .94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: .08 + index * .08 }}
              whileHover={{ y: -7 }}
              key={project.name}
            >
              <span className="library-card__image"><img src={project.image} alt={`Projeto ${project.name}`} /></span>
              <span className="library-card__info">
                <small>{project.number} · {project.role}</small>
                <strong>{project.name}</strong>
              </span>
              <span className="library-card__arrow"><ArrowUpRight /></span>
            </motion.a>
          ))}
        </section>
      </main>

      <footer>Eduardo Silva <span>·</span> Design, tecnologia & execução</footer>
    </div>
  );
}
