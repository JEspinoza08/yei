import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  Heart,
  Target,
  UserRound,
  Instagram,
  Linkedin,
  Menu,
  X,
  ChevronDown,
  CheckCircle,
  Pause,
  Play,
  ExternalLink,
} from "lucide-react";
import logo from "./assets/logo-no-fondo.webp";
import hero from "./assets/hero.webp";
import g1 from "./assets/gallery-1.webp";
import g2 from "./assets/gallery-2.webp";
import g3 from "./assets/gallery-3.webp";
import g4 from "./assets/gallery-4.webp";
import g5 from "./assets/gallery-5.webp";
import g6 from "./assets/gallery-6.webp";
import s2 from "./assets/story-2.webp";
import bannerproposito from "./assets/banner-proposito.webp";

//LOGOS EMPRESAS
import e1 from "./assets/logoempresa/1.webp";
import e2 from "./assets/logoempresa/2.webp";
import e3 from "./assets/logoempresa/3.webp";
import e4 from "./assets/logoempresa/4.webp";
import e5 from "./assets/logoempresa/5.webp";
import e6 from "./assets/logoempresa/6.webp";
import e7 from "./assets/logoempresa/7.webp";
//LOGOS EMPRESAS

//IG SLIDE
import slide1 from "./assets/igslide/slide1.webp";
import slide2 from "./assets/igslide/slide2.webp";
import slide3 from "./assets/igslide/slide3.webp";
//IG SLIDE

//LINEA TEMPORAL
import tempo1 from "./assets/lineatiempo/2023.webp";
import tempo2 from "./assets/lineatiempo/2024.webp";
import tempo3 from "./assets/lineatiempo/2025.webp";
import tempo4 from "./assets/lineatiempo/2026.webp";
//LINEA TEMPORAL

//COMMUNITY
import comm1 from "./assets/def40.webp";
//COMMUNITY

//EQUIPO
import equipo1 from "./assets/team/1.webp";
import equipo2 from "./assets/team/2.webp";
import equipo3 from "./assets/team/3.webp";
import equipo4 from "./assets/team/4.webp";
import equipo5 from "./assets/team/5.webp";
import equipo6 from "./assets/team/6.webp";
import equipo7 from "./assets/team/7.webp";
import equipo8 from "./assets/team/8.webp";
import equipo9 from "./assets/team/9.webp";
import equipo10 from "./assets/team/10.webp";
import equipo11 from "./assets/team/11.webp";
import equipo12 from "./assets/team/12.webp";
//EQUIPO

//BCP YAPE
import bcplogo from "./assets/bcp/bcp.webp";
import yapelogo from "./assets/bcp/yape.webp";
//BCP YAPE

//VOLUNTARIADO
import voluntariado1 from "./assets/voluntariado/voluntariado1.webp";
import voluntariado2 from "./assets/voluntariado/voluntariado2.webp";
//VOLUNTARIADO

const ig = "https://www.instagram.com/yei.orgperu/";
const volunteerLink = "https://linktr.ee/yei.hub";
const routes = [
  ["/", "Inicio"],
  ["/nosotros", "Propósito"],
  ["/sumate", "Súmate"],
  ["/voluntariado", "Voluntariado"],
  ["/contacto", "Contáctanos"],
];
const images = {
  hero,
  programs: [s2, g6],
  social: [slide2, slide3, slide1],
  about: bannerproposito,
  history: [
    {
      year: 2023,
      image: tempo1,
      description: "Nace YEI HUB con su primer programa piloto en Chiclayo y Lima.",
    },
    {
      year: 2024,
      image: tempo2,
      description: "Primer programa Interescolar de Innovación en Manchay, Lima.",
    },
    {
      year: 2025,
      image: tempo3,
      description: "Talleres de nuevas metodologías para primaria y reforzamiento docente.",
    },
    {
      year: 2026,
      image: tempo4,
      description: "Primer bootcamp con adolescentes en una universidad.",
    },
  ],
  community: comm1,
  partners: [
    { image: e1, name: "TEDx Surco" },
    { image: e2, name: "Sinergy Tech" },
    { image: e3, name: "Reliza" },
    { image: e4, name: "PubliVenture" },
    { image: e5, name: "Alianza Pro Bono Perú" },
    { image: e6, name: "Ruteros sin fronteras" },
    { image: e7, name: "StartUPC" },
  ],
  team: [
    { image: equipo1, name: "Wendy Fernandez" },
    { image: equipo2, name: "Stefany Sandoval" },
    { image: equipo3, name: "Ofelia Verastegui" },
    { image: equipo4, name: "Silvia Mejía" },
    { image: equipo5, name: "Geimylu Duarte" },
    { image: equipo6, name: "Paula Baños" },
    { image: equipo7, name: "Joyce Llanos" },
    { image: equipo8, name: "Virginia Llanos" },
    { image: equipo9, name: "Mary Paz" },
    { image: equipo10, name: "Flora Flores" },
    { image: equipo11, name: "Luis Duarte" },
    { image: equipo12, name: "Luz Marina" },
  ],
};
function Btn({
  to,
  children,
  kind = "green",
}: {
  to: string;
  children: ReactNode;
  kind?: string;
}) {
  return (
    <a
      className={"btn " + kind}
      href={to.startsWith("http") ? to : "#" + to}
      target={to.startsWith("http") ? "_blank" : undefined}
      rel={to.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
function Heading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="heading">
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}
function Join({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={"join purple " + (standalone ? "standalone" : "")}>
      <Heart className="join-heart" />
      <Heading
        title="Súmate"
        sub="Juntos democraticemos la innovación en la educación"
      />
      <div className="join-grid wrap">
        {[
          {
            title: "Dona",
            text: "Apoya a que un niño o niña ingrese a nuestro programa.",
            button: "Quiero contribuir",
            to: "/donar",
            Icon: Heart,
            color: "#e5d54c",
          },
          {
            title: "Alianzas",
            text: "Únete a nosotros como empresa aliada.",
            button: "Ser empresa aliada",
            to: "/contacto",
            Icon: Target,
            color: "#d78338",
          },
          {
            title: "Voluntariado",
            text: "Comparte tu experiencia y conocimientos.",
            button: "Quiero ser voluntario",
            to: "/contacto",
            Icon: UserRound,
            color: "#df9acb",
          },
        ].map(({ title, text, button, to, Icon, color }) => (
          <article key={title}>
            <Icon size={46} color={color} />
            <h3>{title}</h3>
            <p>{text}</p>
            <Btn to={to}>{button} →</Btn>
          </article>
        ))}
      </div>
    </section>
  );
}
function Mission({ type = "about" }: { type?: string }) {
  return (
    <section
      className={"mission " + (type === "volunteer" ? "orange" : "purple")}
    >
      <Heading
        title="¿Listo para sumarte a la misión?"
        sub="Tu aporte desbloquea oportunidades reales para niñas y niños del Perú."
      />
      <div className="buttons">
        {type === "volunteer" ? (
          <Btn kind="white" to="/contacto">
            Quiero ser voluntario →
          </Btn>
        ) : (
          <>
            {type === "about" && (
              <Btn to="/donar">Dona ahora · Potencia la educación →</Btn>
            )}
            <Btn
              kind="outline"
              to={type === "donate" ? "/contacto" : "/sumate"}
            >
              Súmate de otra forma →
            </Btn>
          </>
        )}
      </div>
      {type === "volunteer" && (
        <p className="sinavol-note">
          Estamos en el Registro de Voluntariado del Sistema Nacional de
          Voluntariado <strong>(SINAVOL)</strong>.
        </p>
      )}
    </section>
  );
}
// Respeta la preferencia del sistema para reducir animaciones.
function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  return reduced;
}

const impactMetrics = [
  { value: 80, prefix: "+", suffix: "", label: "Estudiantes que innovan" },
  { value: 15, prefix: "+", suffix: "", label: "Docentes de escuelas públicas y privadas" },
  { value: 75, prefix: "", suffix: "%", label: "Potencia su pensamiento crítico" },
];

function ImpactStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) {
      setProgress(1);
      return;
    }
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      observer?.disconnect();
      setProgress(0);
      const startTime = performance.now();
      const tick = (now: number) => {
        const fraction = Math.min((now - startTime) / 1500, 1);
        // Aceleración suave hacia los valores finales.
        setProgress(1 - Math.pow(1 - fraction, 3));
        if (fraction < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) start(); },
        { threshold: 0.35 },
      );
      observer.observe(element);
    } else {
      start();
    }
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div className="stats wrap" ref={ref}>
      {impactMetrics.map(({value, prefix, suffix, label}) => (
        <div key={value}>
          <strong aria-label={prefix + value + suffix}>
            {prefix}{Math.round(value * progress)}{suffix}
          </strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

const testimonials = [
  {
    quote: "Hemos sido testigos cómo los programas de YEI realmente potencian las habilidades de los niños ¡Estamos más que satisfechos de haber colaborado con su desarrollo!",
    name: "Elizabeth Mendoza",
    role: "Socia en Sinergy Tech.",
  },
  {
    quote: "Cuando sea grande quiero ser un gran inversionista",
    name: "Jesús, 8 años",
    role: "Participante del primer programa Innova Kids.",
  },
  {
    quote: "Ustedes no solo impactan a niños y niñas, ustedes impactan a familias y comunidades",
    name: "Fio Matta",
    role: "Strategic Innovation.",
  },
  {
    quote: "Los programas de YEI, aportan a que los niños usen los recursos que tenemos para resolver problemas",
    name: "Mariana Costa",
    role: "Fundadora de Laboratoria.",
  },
];

const SLIDE_INTERVAL = 2000;
const SLIDE_DURATION = 550;

function SlidingCarousel({ items, kind, label }: {
  items: ReactNode[];
  kind: "quotes" | "partner";
  label: string;
}) {
  const count = items.length;
  const clones = kind === "quotes" ? 2 : 1;
  const viewport = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [revision, setRevision] = useState(0);
  const reduced = useReducedMotion();

  // Empieza cuando el carrusel entra en pantalla; no consume turnos fuera de ella.
  useEffect(() => {
    if (!viewport.current || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reduced || !visible || count <= 1) return;
    const interval = window.setInterval(() => {
      setAnimate(true);
      setPosition((current) => current >= count ? 1 : current + 1);
    }, SLIDE_INTERVAL);
    return () => window.clearInterval(interval);
  }, [count, paused, reduced, visible, revision]);

  // Las copias al final aseguran un avance continuo; el salto de vuelta es invisible.
  useEffect(() => {
    if (position !== count) return;
    const reset = window.setTimeout(() => {
      setAnimate(false);
      setPosition(0);
    }, reduced ? 0 : SLIDE_DURATION + 35);
    return () => window.clearTimeout(reset);
  }, [position, count, reduced]);

  const active = position % count;
  function goTo(index: number) {
    if (index === active) return;
    setAnimate(true);
    setPosition(index);
    setRevision((current) => current + 1);
  }

  return (
    <div role="region" aria-label={label} className={`carousel ${kind === "quotes" ? "quote-carousel" : "partner-carousel"}`}>
      <div className={`carousel-viewport ${kind === "quotes" ? "wrap" : ""}`} ref={viewport}>
        <div className={`carousel-track ${kind}`} style={{
          transform: `translate3d(calc(${position} * var(--carousel-step)), 0, 0)`,
          transition: animate && !reduced ? undefined : "none",
        }}>
          {[...items, ...items.slice(0, clones)].map((item, index) => (
            <div className="carousel-slide" key={index} aria-hidden={index >= count ? true : undefined}>
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className={`dots carousel-controls ${kind === "partner" ? "partner-controls" : ""}`}>
        {items.map((_, i) => (
          <button
            type="button"
            key={i}
            aria-label={`${kind === "quotes" ? "Testimonio" : "Alianza"} ${i + 1}`}
            aria-current={active === i ? "true" : undefined}
            className={active === i ? "active" : ""}
            onClick={() => goTo(i)}
          />
        ))}
        {!reduced && count > 1 && (
          <button
            type="button"
            className="carousel-toggle"
            aria-label={paused ? `Reproducir ${label.toLowerCase()}` : `Pausar ${label.toLowerCase()}`}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
      </div>
    </div>
  );
}

function Home() {
  return (
    <>
      <section
        className="home-hero"
        style={{
          backgroundImage: `var(--hero-overlay),url(${images.hero})`,
        }}
      >
        <div className="wide hero-content">
          <h1>
            Fortaleciendo el desarrollo del país desde la innovación en las
            aulas.
          </h1>
          <p>Transformando el futuro innovando hoy.</p>
          <div className="buttons">
            <Btn kind="white" to="/donar">
              Dona ahora
            </Btn>
            <Btn kind="outline" to="/nosotros">
              Nuestro impacto →
            </Btn>
          </div>
        </div>
        <button
          className="discover"
          onClick={() =>
            document
              .getElementById("impacto")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Descubre más
          <ChevronDown />
        </button>
      </section>
      <section id="impacto" className="impact">
        <Heading
          title="Nuestro impacto"
          sub="Transformando vidas a través de la innovación"
        />
        <ImpactStats />
      </section>
      <section className="programs purple">
        <Heading
          title="Nuestros programas"
          sub="Desarrollando habilidades para el futuro"
        />
        <div className="program-grid">
          {[
            [
              "Estudiantes",
              "Infinitamente",
              "Fomenta el pensamiento crítico desde la identificación de retos y oportunidades del entorno con la creación de prototipos de soluciones innovadoras.",
            ],
            [
              "Docentes",
              "Innovación en las aulas",
              "Desarrollamos principios de la innovación para crear una nueva forma de aprender a través del cuestionamiento y análisis.",
            ],
          ].map(([tag, title, text], i) => (
            <article key={title}>
              <div className="program-photo">
                <img src={images.programs[i]} alt="Actividad educativa" />
              </div>
              <div>
                <span className={"tag " + (i ? "green" : "yellow")}>{tag}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="testimonials">
        <Heading
          title="Testimonios"
          sub="Conoce cómo YEI HUB conecta propósitos y fomenta la innovación"
        />
        <SlidingCarousel
          kind="quotes"
          label="Testimonios"
          items={testimonials.map(({ quote, name, role }) => (
            <article key={name}>
              <b aria-hidden="true">“</b>
              <p>{quote}</p>
              <small>
                <strong>{name}</strong>
                <span>{role}</span>
              </small>
            </article>
          ))}
        />
        <Heading title="Alianzas estratégicas" />
        <SlidingCarousel
          kind="partner"
          label="Alianzas estratégicas"
          items={images.partners.map(({ image, name }) => (
            <img src={image} alt={name} draggable={false} />
          ))}
        />
      </section>
      <section className="social">
        <a className="eyebrow" href={ig} target="_blank" rel="noreferrer">
          @YEI.ORGPERU
        </a>
        <Heading
          title="Síguenos de cerca"
          sub="Conoce la experiencia yeeeeiiii!!"
        />
        <div className="social-grid wrap">
          {images.social.map((im, i) => (
            <a href={ig} target="_blank" rel="noreferrer" key={im}>
              <img src={im} alt={"Publicación provisional " + (i + 1)} />
              <Instagram />
            </a>
          ))}
        </div>
      </section>
      <Join />
    </>
  );
}
function About() {
  const [activeYear, setActiveYear] = useState<number | null>(null);
  const [activePortrait, setActivePortrait] = useState<number | null>(null);
  return (
    <>
      <img
        className="about-hero"
        src={images.about}
        alt="Comunidad educativa YEI"
      />
      <section className="about-intro wide">
        <article className="orange">
          <h3>¿Quiénes somos?</h3>
          <p>
            Somos una organización sin fines de lucro que busca democratizar la
            innovación en escuelas públicas, potenciando las capacidades de
            innovación de la niñez.
          </p>
          <div className="accredit">
            <CheckCircle size={18} />
            <span>
              <b>ACREDITADA POR SUNAT</b>
              <br />
              Entidad perceptora de donaciones
            </span>
          </div>
        </article>
        <article className="purple">
          <h3>Nuestro propósito</h3>
          <p>
            Buscamos que la niñez desarrolle su pensamiento crítico observando
            su propia comunidad e impulsamos su capacidad de innovación con
            herramientas que les ayuden a dar forma a sus ideas.
          </p>
          <div className="pill-row">
            {["Innovar", "Crear", "Impactar"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </article>
      </section>
      <section className="history wrap">
        <Heading title="Nuestra historia" />
        <div className="history-grid">
          {images.history.map(({ year, image, description }) => {
            const flipped = activeYear === year;

            return (
              <button
                key={year}
                type="button"
                className={`history-card${flipped ? " is-flipped" : ""}`}
                aria-expanded={flipped}
                aria-controls={`history-content-${year}`}
                aria-label={
                  flipped
                    ? `${year}: ${description} Volver a la fotografía.`
                    : `${year}: ver historia.`
                }
                onClick={() =>
                  setActiveYear((current) => (current === year ? null : year))
                }
              >
                <span className="history-card-inner">
                  <span
                    className="history-card-face history-card-front"
                    aria-hidden={flipped}
                    style={{
                      backgroundImage: `linear-gradient(0deg,#000a,transparent 75%),url(${image})`,
                    }}
                  >
                    <span>{year}</span>
                    <b aria-hidden="true">+</b>
                  </span>
                  <span
                    id={`history-content-${year}`}
                    className="history-card-face history-card-back"
                    aria-hidden={!flipped}
                  >
                    <strong className="history-card-year">{year}</strong>
                    <span className="history-card-description">
                      {description}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
      <section className="community narrow">
        <div>
          <h3>Conectamos innovación con comunidad</h3>
          <p>
            Trabajamos directamente con escuelas, familias y docentes para crear
            un ecosistema educativo sostenible en el Perú.
          </p>
          <Btn to={ig}>Conoce más de nosotros →</Btn>
        </div>
        <img src={images.community} alt="Comunidad educativa" />
      </section>
      <section className="team narrow">
        <Heading
          title="Nuestro Equipo"
          sub="Un equipo comprometido con transformar la educación y el futuro de la niñez peruana."
        />
        <div className="team-grid">
          {images.team.map(({ image, name }, i) => (
            <button
              key={image}
              type="button"
              className={`portrait${activePortrait === i ? " portrait-active" : ""}`}
              aria-label={name}
              aria-pressed={activePortrait === i}
              onClick={() => setActivePortrait((current) => current === i ? null : i)}
            >
              <img src={image} alt={name} loading="lazy" />
              <span className="portrait-overlay" aria-hidden="true">{name}</span>
            </button>
          ))}
        </div>
        <Btn to="/contacto">Únete al equipo →</Btn>
      </section>
      <Mission />
    </>
  );
}
const VOLUNTEER_SLIDE_INTERVAL = 5000;

function VolunteerHero() {
  const [secondPhoto, setSecondPhoto] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(
      () => setSecondPhoto((current) => !current),
      VOLUNTEER_SLIDE_INTERVAL,
    );
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <section className="vol-hero">
      <div className="vol-hero-photos" aria-hidden="true">
        <img src={voluntariado1} alt="" fetchPriority="high" />
        <img
          src={voluntariado2}
          alt=""
          className={secondPhoto && !reduced ? "visible" : ""}
        />
      </div>
      <div className="wide">
        <span className="tag green">Voluntariado YEI</span>
        <h1>
          Tu experiencia puede
          <br /> abrir nuevas
          <br /> posibilidades.
        </h1>
        <p>
          Acompaña a niñas, niños y docentes a descubrir que sus ideas
          <br className="desktop" /> también pueden transformar su comunidad.
        </p>
        <Btn kind="white" to="/contacto">
          Quiero ser voluntario →
        </Btn>
      </div>
      {!reduced && (
        <button
          className="vol-hero-toggle"
          type="button"
          aria-label={paused ? "Reproducir fotografías" : "Pausar fotografías"}
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      )}
    </section>
  );
}

function Volunteer() {
  return (
    <>
      <VolunteerHero />
      <section className="vol-intro narrow split">
        <div>
          <span className="tag yellow">Una experiencia con propósito</span>
          <h2>Innovar también es compartir lo que sabes.</h2>
          <p>
            No necesitas ser docente. Buscamos personas curiosas, empáticas y
            comprometidas que quieran aportar su tiempo y experiencia para
            potenciar el pensamiento crítico.
          </p>
        </div>
        <div className="mini-stats">
          <article>
            <strong>2</strong>
            <span>Formas de participar</span>
          </article>
          <article>
            <strong>1</strong>
            <span>Comunidad que te acompaña</span>
          </article>
        </div>
      </section>
      <section className="ways">
        <Heading
          title="Encuentra tu forma de aportar"
          sub="Cada experiencia suma una mirada distinta al aprendizaje."
        />
        <div className="ways-grid narrow">
          {[
            [
              "Team de Mentorías y facilitación",
              "Co-crea talleres de innovación o acompaña a grupos de estudiantes a desarrollar sus ideas.",
            ],
            [
              "Team de Operaciones",
              "Suma con tu experiencia profesional al equipo para el desarrollo de los programas y fortalecimiento institucional.",
            ],
          ].map(([t, p], i) => (
            <article key={t}>
              <small>0{i + 1}</small>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="profile narrow split">
        <div>
          <span className="tag yellow">El perfil que buscamos</span>
          <h2>Personas que generan impacto en colaboración.</h2>
          <ul>
            {[
              "Compromiso y puntualidad con la experiencia elegida.",
              "Escucha activa y respeto por contextos diversos.",
              "Disposición para trabajar en equipo y recibir orientación.",
              "Interés por la educación, innovación o desarrollo social.",
              "Respetuosas y de buena conducta frente a la seguridad de la niñez.",
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="due-diligence">
            Todas las personas postulantes pasan por un proceso de debida diligencia.
          </p>
        </div>
        <article className="purple">
          <h3>Elige el aporte que se adapta a ti.</h3>
          <p>
            Puedes participar en actividades presenciales o remotas, según el
            programa y tu disponibilidad.
          </p>
          <div className="pill-row">
            {["Por proyecto", "Flexible", "Con acompañamiento"].map((t) => (
              <span className="green" key={t}>
                {t}
              </span>
            ))}
          </div>
        </article>
      </section>
      <section className="steps narrow">
        <Heading
          title="¿Cómo empezar?"
          sub="Un proceso simple para encontrar el espacio donde puedas aportar mejor."
        />
        <div className="steps-grid">
          {[
            ["Postula", "Cuéntanos sobre ti y qué te motiva a participar."],
            [
              "Conversemos",
              "Conoceremos tu perfil, intereses y disponibilidad.",
            ],
            [
              "Preparación en equipo",
              "Si eres seleccionado/a definiremos tu aporte y brindaremos capacitación.",
            ],
            [
              "Multiplica el impacto",
              "Recibirás un reconocimiento de tus horas de voluntariado certificado.",
            ],
          ].map(([t, p], i) => (
            <article key={t}>
              <b>{i + 1}</b>
              <div>
                <h3>{t}</h3>
                <p>{p}</p>
                {i === 0 && (
                  <Btn kind="convocatorias" to={volunteerLink}>
                    <span>Encuentra aquí las convocatorias vigentes</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </Btn>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <Mission type="volunteer" />
    </>
  );
}
function Contact() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const message = [
      "Hola YEI HUB, me gustaría contactarlos.",
      ...["Nombres y apellidos", "Correo", "Asunto", "Interés", "Mensaje"].map(
        (k) => `${k}: ${f.get(k)}`,
      ),
    ].join("\n");
    window.open(
      "https://wa.me/51995772022?text=" + encodeURIComponent(message),
      "_blank",
      "noopener,noreferrer",
    );
  }
  return (
    <section className="contact standalone">
      <Heading
        title="Contáctanos"
        sub="Estamos listos para responder tus preguntas y recibir tu apoyo."
      />
      <form onSubmit={submit}>
        <div className="form-row">
          <input
            name="Nombres y apellidos"
            aria-label="Nombres y apellidos"
            placeholder="Nombres y apellidos"
            required
          />
          <input
            name="Correo"
            aria-label="Correo"
            placeholder="Correo"
            type="email"
            required
          />
        </div>
        <input
          name="Asunto"
          aria-label="Asunto"
          placeholder="Asunto"
          required
        />
        <select
          name="Interés"
          aria-label="Selecciona tu interés"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Selecciona tu interés
          </option>
          {[
            "Donaciones",
            "Alianzas",
            "Voluntariado",
            "Programas educativos",
            "Otros",
          ].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <textarea
          name="Mensaje"
          aria-label="Mensaje"
          placeholder="Mensaje"
          required
        />
        <button className="btn green" type="submit">
          Enviar
        </button>
      </form>
    </section>
  );
}
function Donate() {
  const [copied, setCopied] = useState("");
  async function copy(n: string) {
    try {
      await navigator.clipboard.writeText(n);
      setCopied(n);
    } catch {
      setCopied("error");
    }
  }
  return (
    <>
      <section className="donate standalone">
        <Heading
          title="Dona"
          sub="Ayuda a que más niños y niñas sigan desarrollando su pensamiento crítico, capacidad resolutiva y de análisis."
        />
        <div className="banks">
          <article>
            <div className="bank-logo bcp">
              <img src={bcplogo} alt="BCP" />
            </div>
            <h3>BCP SOLES</h3>
            <p>
              Cta Cte 193111111111
              <br />
              CCI pendiente de confirmación
            </p>
            <button onClick={() => copy("193111111111")}>
              {copied === "193111111111"
                ? "¡Cuenta copiada!"
                : "Pulsa para copiar la cuenta"}
            </button>
          </article>
          <article>
            <div className="bank-logo yape">
              <img src={yapelogo} alt="Yape" />
            </div>
            <h3>YAPE</h3>
            <p>980885409</p>
            <button onClick={() => copy("980885409")}>
              {copied === "980885409"
                ? "¡Número copiado!"
                : "Pulsa para copiar el número"}
            </button>
          </article>
        </div>
        <p role="status">
          {copied === "error"
            ? "No se pudo copiar. Selecciona el número manualmente."
            : ""}
        </p>
        <p className="donate-note">
          Después de realizar tu transferencia, escríbenos a{" "}
          <a href="mailto:correo@yei.pe">correo@yei.pe</a> para confirmar tu
          aporte y recibir tu comprobante.
        </p>
      </section>
      <Mission type="donate" />
    </>
  );
}
export default function App() {
  const getPath = () => location.hash.slice(1) || "/";
  const [path, setPath] = useState(getPath);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const handler = () => {
      setPath(getPath());
      setMenu(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);
  useEffect(() => {
    document.title =
      (routes.find((r) => r[0] === path)?.[1] ||
        (path === "/donar" ? "Dona" : "Inicio")) + " | YEI HUB";
  }, [path]);
  return (
    <div className="site">
      <header className={path === "/" ? "orange" : "purple"}>
        <div className="wide nav">
          <a href="#/" aria-label="Inicio YEI">
            <img src={logo} alt="YEI" />
          </a>
          <button
            className="menu-toggle"
            aria-label="Menú"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <nav className={menu ? "open" : ""}>
            {routes.map(([url, label]) => (
              <a
                key={url}
                className={path === url ? "current" : ""}
                href={"#" + url}
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            ))}
            <Btn kind="white" to="/donar">
              Dona ahora
            </Btn>
          </nav>
        </div>
      </header>
      <main>
        {path === "/nosotros" ? (
          <About />
        ) : path === "/sumate" ? (
          <Join standalone />
        ) : path === "/voluntariado" ? (
          <Volunteer />
        ) : path === "/contacto" ? (
          <Contact />
        ) : path === "/donar" ? (
          <Donate />
        ) : (
          <Home />
        )}
      </main>
      <footer>
        <div className="wide">
          <small>
            © YEI HUB · Todos los derechos reservados · Acreditada por SUNAT
            como entidad perceptora de donaciones
          </small>
          <div>
            <b>Síguenos:</b>
            <a
              href="https://www.linkedin.com/search/results/companies/?keywords=YEI%20HUB"
              target="_blank"
              rel="noreferrer"
              aria-label="Buscar YEI en LinkedIn"
            >
              <Linkedin />
            </a>
            <a
              href={ig}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
