import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  BrainCircuit,
  Braces,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type ReactNode } from "react";

import {
  education,
  highlights,
  learningInterests,
  navigation,
  portfolio,
  projects,
  skillGroups,
} from "@/lib/portfolio-content";

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SocialLink({
  href,
  label,
  children,
  external = false,
}: {
  href: string;
  label: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      className="social-link"
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function Header() {
  const reduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-28% 0px -62% 0px", threshold: 0 },
    );

    for (const item of navigation) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header ref={headerRef} className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="container header-inner">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Rohit Kumar Mamidipalli, home"
        >
          <img
            src="/images/rohit-profile.png"
            alt="Rohit Kumar Mamidipalli"
            className="nav-brand-avatar"
          />
          <span className="brand-name-text">Rohit Kumar</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={isActive ? "nav-link is-active" : "nav-link"}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="nav-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <a
            className="nav-resume-btn"
            href="/Rohith_Kumar_Mamidipalli_Resume.pdf"
            download="Rohith_Kumar_Mamidipalli_Resume.pdf"
            aria-label="Download Rohith Kumar Mamidipalli Resume PDF"
          >
            <Download size={15} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
          <a className="nav-connect-btn" href="#contact">
            <span>Let&apos;s Connect</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-nav-backdrop"
              aria-hidden="true"
              onClick={closeMenu}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={reduceMotion ? undefined : { opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
            <motion.nav
              className="mobile-nav"
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -10 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={
                    activeSection === item.id ? "mobile-nav-link is-active" : "mobile-nav-link"
                  }
                  aria-current={activeSection === item.id ? "location" : undefined}
                  onClick={closeMenu}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
              <a
                className="mobile-nav-link"
                href="/Rohith_Kumar_Mamidipalli_Resume.pdf"
                download="Rohith_Kumar_Mamidipalli_Resume.pdf"
                onClick={closeMenu}
                aria-label="Download Rohith Kumar Mamidipalli Resume PDF"
              >
                <span>Download Resume</span>
                <Download size={16} aria-hidden="true" />
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Reveal className="section-heading">
      <div className="section-eyebrow">
        <span>{number}</span>
        {eyebrow}
      </div>
      <div className="section-heading-row">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </Reveal>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const entrance = reduceMotion ? false : { opacity: 0, y: 18 };
  const enter = reduceMotion ? undefined : { opacity: 1, y: 0 };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setParallax({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      className="cinematic-hero"
      id="home"
      aria-labelledby="hero-title"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="cinematic-ambient-bg" aria-hidden="true" />
      <div className="container cinematic-hero-grid">
        <div className="cinematic-hero-copy">
          <motion.span
            className="cinematic-eyebrow"
            initial={entrance}
            animate={enter}
            transition={{ duration: 0.5, delay: 0.06 }}
          >
            SOFTWARE DEVELOPER
          </motion.span>

          <motion.h1
            id="hero-title"
            className="cinematic-headline"
            initial={entrance}
            animate={enter}
            transition={{ duration: 0.6, delay: 0.14 }}
          >
            Hi, I&apos;m Rohith.
            <br />
            Building Modern
            <br />
            <span className="cinematic-headline-serif">Digital Experiences.</span>
          </motion.h1>

          <motion.p
            className="cinematic-description"
            initial={entrance}
            animate={enter}
            transition={{ duration: 0.55, delay: 0.24 }}
          >
            {portfolio.heroDescription}
          </motion.p>

          <motion.div
            className="cinematic-actions"
            initial={entrance}
            animate={enter}
            transition={{ duration: 0.55, delay: 0.32 }}
          >
            <a className="button button-primary cinematic-cta-primary" href="#contact">
              Let&apos;s Connect <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-secondary cinematic-cta-secondary" href="#projects">
              Explore My Work
            </a>
            <a
              className="button button-secondary cinematic-cta-secondary"
              href="/Rohith_Kumar_Mamidipalli_Resume.pdf"
              download="Rohith_Kumar_Mamidipalli_Resume.pdf"
              aria-label="Download Rohith Kumar Mamidipalli Resume PDF"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          <motion.div
            className="cinematic-socials"
            initial={entrance}
            animate={enter}
            transition={{ duration: 0.55, delay: 0.4 }}
          >
            <SocialLink href={portfolio.github} label="GitHub profile" external>
              <Github size={17} />
            </SocialLink>
            <SocialLink href={portfolio.linkedin} label="LinkedIn profile" external>
              <Linkedin size={17} />
            </SocialLink>
            <SocialLink href={`mailto:${portfolio.email}`} label="Email Rohith">
              <Mail size={17} />
            </SocialLink>
          </motion.div>
        </div>

        <motion.div
          className="cinematic-portrait-col"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: 1,
                  scale: 1,
                  x: parallax.x,
                  y: [parallax.y, parallax.y - 6, parallax.y],
                }
          }
          transition={
            reduceMotion
              ? undefined
              : {
                  opacity: { duration: 0.75, delay: 0.18, ease: "easeOut" },
                  scale: { duration: 0.75, delay: 0.18, ease: "easeOut" },
                  x: { type: "spring", stiffness: 120, damping: 20 },
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }
          }
        >
          <div className="cinematic-portrait-glow" aria-hidden="true" />
          <div className="cinematic-portrait-frame">
            {!imgError ? (
              <img
                src="/images/rohit-profile-cutout.png"
                alt="Mamidipalli Rohith Kumar"
                className="cinematic-portrait-img"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="cinematic-portrait-fallback" aria-label="RK Monogram">
                <span className="cinematic-fallback-mark">
                  RK<span>.</span>
                </span>
                <span className="cinematic-fallback-sub">Software Developer</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const highlightIcons = [
    <BookOpen key="book" />,
    <BrainCircuit key="brain" />,
    <Boxes key="boxes" />,
  ];

  return (
    <section className="section container" id="about" aria-labelledby="about-title">
      <SectionHeading
        number="01"
        eyebrow="A little about me"
        title="About Me"
        description="A curious mind with a passion for technology."
      />
      <div className="about-layout">
        <Reveal className="about-copy">
          {portfolio.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <div className="highlight-grid">
          {highlights.map((item, index) => (
            <Reveal className="highlight-card" delay={index * 0.08} key={item.number}>
              <div className="highlight-top">
                <span>{item.number}</span>
                <span className="highlight-icon">{highlightIcons[index]}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const TECH_LOGOS: Record<string, string> = {
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  JavaScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  HTML5: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  CSS3: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "React.js": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  Bootstrap:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
  "Tailwind CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  Django: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",
  Flask: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg",
  "Django REST Framework":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/djangorest/djangorest-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  PostgreSQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  SQLite: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  Postman: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
};

function TechLogo({ name }: { name: string }) {
  const src = TECH_LOGOS[name];
  if (src) {
    return <img src={src} alt="" aria-hidden="true" className="skill-logo-img" loading="lazy" />;
  }
  return <Code2 size={16} aria-hidden="true" className="skill-concept-icon" />;
}

function Skills() {
  return (
    <section className="section container" id="skills" aria-labelledby="skills-title">
      <SectionHeading
        number="02"
        eyebrow="The building blocks"
        title="Technical Skills"
        description="Technologies and concepts I'm familiar with."
      />
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <Reveal
            className={`skill-card skill-card-tone-${group.marker}`}
            delay={index * 0.07}
            key={group.marker}
          >
            <div className="skill-card-top">
              <span className="skill-marker">{group.marker}</span>
            </div>
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag skill-logo-chip" key={skill}>
                  <TechLogo name={skill} />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
      <p className="skills-note">
        <span className="note-mark">*</span> Foundational knowledge, growing through practice.
      </p>
    </section>
  );
}

function ProjectVisual({ type }: { type: "code" | "blocks" | "terminal" }) {
  if (type === "blocks") {
    return (
      <div className="project-art art-blocks" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <i />
      </div>
    );
  }
  if (type === "terminal") {
    return (
      <div className="project-art art-terminal" aria-hidden="true">
        <Terminal size={27} />
        <span className="art-terminal-lines">
          <i />
          <i />
          <i />
        </span>
        <span className="art-terminal-prompt">›</span>
      </div>
    );
  }
  return (
    <div className="project-art art-code" aria-hidden="true">
      <Code2 size={29} />
      <span className="art-code-lines">
        <i />
        <i />
        <i />
        <i />
      </span>
      <Braces className="art-braces" size={40} />
    </div>
  );
}

function Projects() {
  return (
    <section className="section container" id="projects" aria-labelledby="projects-title">
      <SectionHeading
        number="03"
        eyebrow="Selected work"
        title="Projects"
        description="Things I've built and explored."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal className="project-card" delay={index * 0.08} key={project.number}>
            {project.image ? (
              <div className="project-image-wrap">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="project-screenshot"
                  loading="lazy"
                />
              </div>
            ) : (
              <ProjectVisual type={project.visual} />
            )}
            <div className="project-card-content">
              <div className="project-card-meta">
                <span>PROJECT {project.number}</span>
                <span
                  className={
                    project.status === "In Progress"
                      ? "project-status is-progress"
                      : "project-status"
                  }
                >
                  <i />
                  {project.status}
                </span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.technologies.length > 0 && (
                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              )}
              {(project.github || project.liveDemo) && (
                <div
                  className="project-actions"
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "16px",
                    flexWrap: "wrap",
                  }}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-secondary"
                      aria-label={`View source code for ${project.title}`}
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>View Source</span>
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-primary"
                      aria-label={`Open live demo for ${project.title}`}
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
            <span className="project-corner" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </Reveal>
        ))}
      </div>
      <p className="projects-note">
        <span className="availability-dot" />
        Real project details will appear here as they&apos;re ready.
      </p>
    </section>
  );
}

function Education() {
  return (
    <section className="section container" id="education" aria-labelledby="education-title">
      <SectionHeading
        number="04"
        eyebrow="The learning path"
        title="Education"
        description="A foundation in computer applications and the fundamentals behind software."
      />
      <div className="education-list">
        {education.map((item, index) => (
          <Reveal className="education-item" delay={index * 0.08} key={item.qualification}>
            <div className="education-timeline">
              <span className={index === 0 ? "timeline-dot is-current" : "timeline-dot"} />
              {index < education.length - 1 && <span className="timeline-line" />}
            </div>
            <div className="education-main">
              <span className="education-duration">{item.duration}</span>
              <h3>{item.qualification}</h3>
              <p>{item.institution}</p>
            </div>
            <div className="education-grade">
              <span>GRADE</span>
              <strong>{item.grade}</strong>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section className="learning-section" id="learning" aria-labelledby="learning-title">
      <div className="container learning-inner">
        <Reveal className="learning-intro">
          <div className="section-eyebrow">
            <span>05</span>In the making
          </div>
          <h2 id="learning-title">
            Always Learning.
            <br />
            <span>Always Growing.</span>
          </h2>
          <p>
            I&apos;m continuously exploring software development concepts and improving my technical
            foundation.
          </p>
        </Reveal>
        <Reveal className="learning-topics" delay={0.12}>
          <div className="learning-label">
            <span className="availability-dot" />
            Currently exploring
          </div>
          <div className="topic-list">
            {learningInterests.map((interest, index) => (
              <span className="topic-chip" key={interest}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {interest}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [statusNote, setStatusNote] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setStatusNote("");

    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 5) {
      setError("Please enter a brief message (at least 5 characters).");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedEmail}`);
    const body = encodeURIComponent(`From: ${trimmedEmail}\n\n${trimmedMessage}`);
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
    setStatusNote("Opening your default email client to send this message.");
  };

  const reduceMotion = useReducedMotion();
  const letters = ["R", "o", "h", "i", "t", "h"];

  return (
    <footer className="cinematic-contact" id="contact" aria-labelledby="contact-title">
      <div className="cinematic-contact-glow" aria-hidden="true" />

      {/* Oversized Animated Marquee */}
      <div className="contact-marquee" aria-hidden="true">
        <div className="contact-marquee-track">
          <span>
            Let&apos;s build something <em className="marquee-serif">meaningful.</em>
          </span>
          <span>
            Let&apos;s build something <em className="marquee-serif">meaningful.</em>
          </span>
          <span>
            Let&apos;s build something <em className="marquee-serif">meaningful.</em>
          </span>
          <span>
            Let&apos;s build something <em className="marquee-serif">meaningful.</em>
          </span>
        </div>
      </div>

      <div className="container cinematic-contact-grid">
        {/* Left Column */}
        <Reveal className="cinematic-contact-left">
          <div className="contact-brand-id">
            <span>ROHIT KUMAR MAMIDIPALLI</span>
          </div>

          <h2 id="contact-title" className="contact-headline">
            Let&apos;s work <span className="contact-headline-serif">together!</span>
          </h2>

          <a className="contact-direct-email" href={`mailto:${portfolio.email}`}>
            <Mail size={16} aria-hidden="true" />
            <span>{portfolio.email}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your opportunity or idea..."
                required
              />
            </div>

            {error && (
              <p className="contact-form-error" role="alert">
                {error}
              </p>
            )}
            {statusNote && (
              <p className="contact-form-status" role="status">
                {statusNote}
              </p>
            )}

            <button type="submit" className="button button-primary contact-submit-btn">
              Send Message <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </form>
        </Reveal>

        {/* Right Column: Numbered Navigation */}
        <Reveal className="cinematic-contact-right" delay={0.1}>
          <nav className="contact-numbered-nav" aria-label="Footer section navigation">
            {navigation.map((item, idx) => (
              <a key={item.id} href={`#${item.id}`} className="contact-nav-row">
                <span className="contact-nav-left">
                  <ArrowRight className="contact-nav-arrow" size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                <span className="contact-nav-num">0{idx + 1}</span>
              </a>
            ))}
          </nav>
        </Reveal>
      </div>
      <div className="container cinematic-footer-bar">
        <p className="footer-copyright">© 2026 Rohit Kumar Mamidipalli</p>
        <div className="cinematic-footer-socials">
          <SocialLink href={portfolio.github} label="GitHub profile" external>
            <Github size={17} />
          </SocialLink>
          <SocialLink href={portfolio.linkedin} label="LinkedIn profile" external>
            <Linkedin size={17} />
          </SocialLink>
          <SocialLink href={`mailto:${portfolio.email}`} label="Email Rohith">
            <Mail size={17} />
          </SocialLink>
        </div>
      </div>

      <div className="footer-rohith-bg" aria-hidden="true">
        {letters.map((char, index) => (
          <span key={`${char}-${index}`} className="footer-rohith-bg-char">
            {char}
          </span>
        ))}
      </div>
    </footer>
  );
}

export function Portfolio() {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (reduceMotion || typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const projectsGrid = document.querySelector(".projects-grid") as HTMLElement | null;
        if (projectsGrid) {
          gsap.fromTo(
            projectsGrid,
            { x: 40, opacity: 0.85 },
            {
              x: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#projects",
                start: "top 80%",
                end: "top 25%",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        const footerLetters = gsap.utils.toArray<HTMLElement>(".footer-rohith-bg-char");
        if (footerLetters.length > 0) {
          gsap.fromTo(
            footerLetters,
            { y: -64, rotation: -3, scale: 0.96, opacity: 0 },
            {
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              stagger: 0.06,
              duration: 0.95,
              ease: "bounce.out",
              scrollTrigger: {
                trigger: "#contact",
                start: "bottom bottom+=180",
                once: true,
              },
            },
          );
        }
      });

      return () => mm.revert();
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div className="site-shell" ref={rootRef}>
      {!reduceMotion && (
        <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      )}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Learning />
      </main>
      <Contact />
    </div>
  );
}
