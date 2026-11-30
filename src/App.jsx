import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import cloud from "../assets/images/cloud.png";
import introCharacter from "../assets/images/character-intro.svg";
import statementCharacter from "../assets/images/character-statement.svg";
import acervoWork from "../assets/images/work-showcase/acervo-vivo.svg";
import notaeWork from "../assets/images/work-showcase/notae.svg";
import hackathonWork from "../assets/images/work-showcase/hackathon.svg";
import eRecorderWork from "../assets/images/work-showcase/e-recorder.svg";
import piraniaWork from "../assets/images/work-showcase/pirania.svg";
import britoWork from "../assets/images/work-showcase/brito-cortes.svg";
import bajubitorWork from "../assets/images/work-showcase/bajubitor.svg";
import casaWork from "../assets/images/work-showcase/casa-sao-luis.svg";
import bNetworkWork from "../assets/images/work-showcase/b-network.svg";

const featuredWorks = [
  { name: "Acervo Vivo", image: acervoWork, href: "projeto-acervo-vivo.html" },
  { name: "Notaê", image: notaeWork, href: "projeto-notae.html", wide: true },
  { name: "Hackathon Festival Compartilhe", image: hackathonWork },
];

const otherWorks = [
  { name: "E-Recorder", image: eRecorderWork },
  { name: "Site do Pirania", image: piraniaWork, href: "projeto-pirania.html" },
  { name: "Casa de São Luís", image: casaWork },
  { name: "Brito Cortes", image: britoWork },
  { name: "Bajubitor Simulator", image: bajubitorWork },
  { name: "B Network", image: bNetworkWork, contained: true },
];

const menuItems = [
  { label: "SOBRE MIM", href: "#inicio" },
  { label: "ÚLTIMOS TRABALHOS", href: "#trabalhos" },
  { label: "CONTATO", href: "#contato" },
];

function MenuOverlay({ onClose }) {
  const [settled, setSettled] = useState(false);

  return (
    <motion.div
      className="menu-overlay"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.nav
        className={`menu-overlay__links${settled ? " is-settled" : ""}`}
        aria-label="Menu principal"
        initial={{ opacity: 0, scaleX: 0.72, scaleY: 0.025 }}
        animate={{
          opacity: [0, 1, 1, 1],
          scaleX: [0.72, 1.045, 0.985, 1],
          scaleY: [0.025, 1.12, 0.965, 1],
        }}
        exit={{ opacity: 0, scaleX: 0.76, scaleY: 0.025 }}
        transition={{ duration: 0.7, times: [0, 0.58, 0.82, 1], ease: "easeOut" }}
        onAnimationComplete={() => setSettled(true)}
      >
        {menuItems.map((item) => (
          <a href={item.href} onClick={onClose} key={item.label}>{item.label}</a>
        ))}
      </motion.nav>
    </motion.div>
  );
}

function StoryHero() {
  const heroRef = useRef(null);
  const cardRef = useRef(null);
  const [expandTo, setExpandTo] = useState({ x: 1, y: 1 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const measure = () => {
      if (!cardRef.current) return;
      const width = cardRef.current.offsetWidth;
      const height = cardRef.current.offsetHeight;
      setExpandTo({
        x: width ? window.innerWidth / width : 1,
        y: height ? window.innerHeight / height : 1,
      });
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.25,
  });

  const cardY = useTransform(smoothProgress, [0, 0.55, 0.62, 0.78], [0, 34, 34, 0]);
  const cardScaleX = useTransform(smoothProgress, [0, 0.62, 0.78], [1, 1, expandTo.x]);
  const cardScaleY = useTransform(smoothProgress, [0, 0.62, 0.78], [1, 1, expandTo.y]);
  const cardRadius = useTransform(smoothProgress, [0.62, 0.78], ["16px", "0px"]);
  const cardShadow = useTransform(
    smoothProgress,
    [0.62, 0.78],
    ["0 2rem 6rem rgba(0, 0, 0, .28)", "0 0 0 rgba(0, 0, 0, 0)"],
  );
  const firstOpacity = useTransform(smoothProgress, [0, 0.255, 0.275], [1, 1, 0]);
  const firstY = useTransform(smoothProgress, [0, 0.255, 0.275], [0, 0, -45]);
  const secondOpacity = useTransform(smoothProgress, [0.255, 0.275, 0.56, 0.66], [0, 1, 1, 0]);
  const secondY = useTransform(smoothProgress, [0.255, 0.275, 0.56, 0.66], [55, 0, 0, -80]);
  const introCharacterY = useTransform(smoothProgress, [0, 0.255, 0.275], [0, 0, -28]);
  const statementCharacterY = useTransform(smoothProgress, [0.255, 0.275, 0.56, 0.66], [52, 0, 0, -54]);
  const lowerCloudY = useTransform(smoothProgress, [0, 0.66], [54, -118]);
  const lowerCloudX = useTransform(smoothProgress, [0, 0.66], [-42, 24]);
  const upperCloudY = useTransform(smoothProgress, [0, 0.66], [-42, 92]);
  const upperCloudX = useTransform(smoothProgress, [0, 0.66], [48, -28]);
  const storyOpacity = useTransform(smoothProgress, [0.58, 0.7], [1, 0]);
  const progressScale = useTransform(smoothProgress, [0, 0.62], [0, 1]);
  const interfaceOpacity = useTransform(smoothProgress, [0, 0.12, 0.58, 0.66], [1, 1, 1, 0]);
  const workOpacity = useTransform(smoothProgress, [0.74, 0.82], [0, 1]);
  const workY = useTransform(smoothProgress, [0.72, 0.84], [42, 0]);
  const workPointerEvents = useTransform(smoothProgress, (value) => value >= 0.76 ? "auto" : "none");

  return (
    <section className="story-hero" ref={heroRef} aria-label="Apresentação e trabalhos">
      <span className="work-anchor" id="trabalhos" aria-hidden="true" />
      <div className="story-hero__sticky">
        <motion.div className="story-hero__label" aria-hidden="true" style={{ opacity: interfaceOpacity }}>
          <span>01</span>
          <i><motion.b style={{ scaleY: progressScale }} /></i>
          <span>02</span>
        </motion.div>

        <motion.article
          ref={cardRef}
          className="story-card"
          style={{
            y: cardY,
            scaleX: cardScaleX,
            scaleY: cardScaleY,
            borderRadius: cardRadius,
            boxShadow: cardShadow,
          }}
        >
          <motion.div className="story-card__content" style={{ opacity: storyOpacity }}>
            <motion.img
              className="story-cloud story-cloud--top"
              src={cloud}
              alt=""
              draggable="false"
              style={{ x: upperCloudX, y: upperCloudY, scaleX: -1 }}
            />

            <motion.div
              className="story-scene story-scene--intro"
              style={{ opacity: firstOpacity, y: firstY }}
            >
              <p>OPA</p>
              <h1>ME CHAMO EDUARDO</h1>
            </motion.div>

            <motion.img
              className="story-character story-character--intro"
              src={introCharacter}
              alt="Ilustração de Eduardo"
              draggable="false"
              style={{ opacity: firstOpacity, y: introCharacterY }}
            />

            <motion.div
              className="story-scene story-scene--statement"
              style={{ opacity: secondOpacity, y: secondY }}
            >
              <p>Costumo falar que problemas<br />complexos têm soluções bem<br />simples.</p>
            </motion.div>

            <motion.img
              className="story-character story-character--statement"
              src={statementCharacter}
              alt="Ilustração de Eduardo gesticulando"
              draggable="false"
              style={{ opacity: secondOpacity, y: statementCharacterY }}
            />

            <motion.img
              className="story-cloud story-cloud--bottom"
              src={cloud}
              alt=""
              draggable="false"
              style={{ x: lowerCloudX, y: lowerCloudY }}
            />

            <span className="story-card__grain" aria-hidden="true" />
          </motion.div>
        </motion.article>

        <motion.div
          className="work-showcase-layer"
          style={{ opacity: workOpacity, y: workY, pointerEvents: workPointerEvents }}
        >
          <WorkShowcaseContent />
        </motion.div>

        <motion.div className="scroll-cue" aria-hidden="true" style={{ opacity: interfaceOpacity }}>
          <span>arraste para conhecer</span>
          <ArrowDown />
        </motion.div>
      </div>
    </section>
  );
}

function WorkTile({ item, featured, index }) {
  const Tile = item.href ? motion.a : motion.div;
  const tileProps = item.href ? { href: item.href } : {};

  return (
    <Tile
      className={`showcase-card${featured ? " showcase-card--featured" : ""}${item.wide ? " is-wide" : ""}${item.contained ? " is-contained" : ""}`}
      aria-label={item.name}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.52, delay: index * 0.055 }}
      {...tileProps}
    >
      {item.contained ? (
        <span className="contained-card"><img src={item.image} alt="" draggable="false" /></span>
      ) : (
        <img src={item.image} alt="" draggable="false" />
      )}
    </Tile>
  );
}

function WorkShowcaseContent() {
  return (
    <>
      <div className="work-clouds" aria-hidden="true">
        <img className="work-cloud work-cloud--one" src={cloud} alt="" />
        <img className="work-cloud work-cloud--two" src={cloud} alt="" />
        <img className="work-cloud work-cloud--three" src={cloud} alt="" />
        <img className="work-cloud work-cloud--four" src={cloud} alt="" />
        <img className="work-cloud work-cloud--five" src={cloud} alt="" />
      </div>

      <div className="work-showcase">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
        >
          <span>PRINCIPAIS</span>
          TRABALHOS DE 2026
        </motion.h2>

        <div className="featured-work-grid">
          {featuredWorks.map((item, index) => (
            <WorkTile item={item} featured index={index} key={item.name} />
          ))}
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
        >
          OUTROS TRABALHOS DE 2026
        </motion.h3>

        <div className="other-work-grid">
          {otherWorks.map((item, index) => (
            <WorkTile item={item} index={index} key={item.name} />
          ))}
        </div>
      </div>
    </>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => event.key === "Escape" && setMenuOpen(false);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <MotionConfig reducedMotion="never">
      <div className="portfolio-home">
        <header className="topbar">
          <a className="wordmark" href="#inicio" aria-label="Eduardo Silva — início">EDUARDO<span>®</span></a>
          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </header>

        <AnimatePresence>
          {menuOpen && <MenuOverlay onClose={() => setMenuOpen(false)} />}
        </AnimatePresence>

        <main id="inicio">
          <StoryHero />

          <section className="contact-section" id="contato">
            <h2>CONTATO</h2>
            <div className="contact-links">
              <a href="https://wa.me/5511978472679" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight /></a>
              <a href="mailto:eduardosilcos@gmail.com">Email <ArrowUpRight /></a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a>
            </div>
          </section>
        </main>

        <footer>
          <span>Eduardo Silva</span>
          <span>Design · Tecnologia · Execução</span>
          <span>© 2026</span>
        </footer>
      </div>
    </MotionConfig>
  );
}
