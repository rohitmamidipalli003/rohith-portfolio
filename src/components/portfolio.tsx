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
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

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
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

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
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Rohith Kumar, home">
          <span className="brand-mark">RK<span>.</span></span>
          <span className="brand-caption">PORTFOLIO <span>2026</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "nav-link is-active" : "nav-link"}
              aria-current={activeSection === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="resume-button"
            type="button"
            disabled
            aria-label="Resume download coming soon"
            title="A resume file has not been provided yet"
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume soon</span>
          </button>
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

      {menuOpen && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "mobile-nav-link is-active" : "mobile-nav-link"}
              aria-current={activeSection === item.id ? "location" : undefined}
              onClick={closeMenu}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
          <p className="mobile-resume-note">Resume PDF coming soon</p>
        </nav>
      )}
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
      <div className="section-eyebrow"><span>{number}</span>{eyebrow}</div>
      <div className="section-heading-row">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </Reveal>
  );
}

function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="hero-visual"
      role="img"
      aria-label="A decorative terminal panel showing a learning log about Python, JavaScript, and problem solving"
      animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
      transition={reduceMotion ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="visual-grid" aria-hidden="true" />
      <div className="visual-orbit orbit-one" aria-hidden="true" />
      <div className="visual-orbit orbit-two" aria-hidden="true" />
      <div className="terminal-card">
        <div className="terminal-topbar">
          <div className="terminal-dots" aria-hidden="true"><i /><i /><i /></div>
          <span className="terminal-path">~/learning-log</span>
          <span className="terminal-language">JS</span>
        </div>
        <div className="terminal-content">
          <div className="terminal-context"><span>01</span><span>learning-log.js</span></div>
          <div className="code-row"><span className="line-number">01</span><code><b>const</b> <strong>focus</strong> = [</code></div>
          <div className="code-row code-indent"><span className="line-number">02</span><code><em>"Python"</em>,</code></div>
          <div className="code-row code-indent"><span className="line-number">03</span><code><em>"JavaScript"</em>,</code></div>
          <div className="code-row code-indent"><span className="line-number">04</span><code><em>"Problem solving"</em></code></div>
          <div className="code-row"><span className="line-number">05</span><code>];</code></div>
          <div className="code-spacer" />
          <div className="code-row"><span className="line-number">06</span><code><b>const</b> <strong>approach</strong> = <em>"learn → build → repeat"</em>;</code></div>
          <div className="terminal-output"><span className="terminal-prompt">›</span> one concept at a time<span className="cursor-block" /></div>
        </div>
        <div className="terminal-status"><span><i /> Learning in progress</span><span>UTF-8</span></div>
      </div>
      <div className="float-tag tag-python"><span className="tag-glyph">Py</span><span>Python</span></div>
      <div className="float-tag tag-bca"><span className="tag-glyph tag-glyph-cyan"><BookOpen size={15} /></span><span>BCA Graduate</span></div>
      <div className="visual-caption"><span className="caption-line" />Curiosity, in progress</div>
    </motion.div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion ? false : { opacity: 0, y: 20 };
  const enter = reduceMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section className="hero-section container" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <motion.div
          className="hero-kicker"
          initial={entrance}
          animate={enter}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          <span className="availability-dot" />
          <span>Exploring entry-level opportunities</span>
          <span className="kicker-divider" />
          <span className="kicker-location"><MapPin size={13} aria-hidden="true" /> India</span>
        </motion.div>
        <motion.h1
          id="hero-title"
          initial={entrance}
          animate={enter}
          transition={{ duration: 0.65, delay: 0.16 }}
        >
          Hi, I&apos;m<br />
          <span className="hero-name">Rohith Kumar.</span>
        </motion.h1>
        <motion.p
          className="hero-lead"
          initial={entrance}
          animate={enter}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Aspiring Software Developer building my future through code, curiosity, and continuous learning.
        </motion.p>
        <motion.p
          className="hero-description"
          initial={entrance}
          animate={enter}
          transition={{ duration: 0.6, delay: 0.33 }}
        >
          {portfolio.heroDescription}
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={entrance}
          animate={enter}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#contact">Get in touch</a>
        </motion.div>
        <motion.div
          className="hero-socials"
          initial={entrance}
          animate={enter}
          transition={{ duration: 0.6, delay: 0.46 }}
        >
          <span className="socials-label">Find me on</span>
          <SocialLink href={portfolio.github} label="GitHub profile" external><Github size={17} /></SocialLink>
          <SocialLink href={portfolio.linkedin} label="LinkedIn profile" external><Linkedin size={17} /></SocialLink>
          <SocialLink href={`mailto:${portfolio.email}`} label="Email Rohith"><Mail size={17} /></SocialLink>
        </motion.div>
      </div>
      <HeroVisual />
      <a className="scroll-cue" href="#about" aria-label="Scroll to About Me">
        <span className="scroll-cue-line"><i /></span>
        <span>Scroll to explore</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}

function About() {
  const highlightIcons = [<BookOpen key="book" />, <BrainCircuit key="brain" />, <Boxes key="boxes" />];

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
          {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </Reveal>
        <div className="highlight-grid">
          {highlights.map((item, index) => (
            <Reveal className="highlight-card" delay={index * 0.08} key={item.number}>
              <div className="highlight-top"><span>{item.number}</span><span className="highlight-icon">{highlightIcons[index]}</span></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section container" id="skills" aria-labelledby="skills-title">
      <SectionHeading
        number="02"
        eyebrow="The building blocks"
        title="Technical Skills"
        description="Technologies and concepts I&apos;m familiar with."
      />
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <Reveal className="skill-card" delay={index * 0.07} key={group.marker}>
            <div className="skill-card-top"><span className="skill-marker">{group.marker}</span><Sparkles size={16} aria-hidden="true" /></div>
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
      <p className="skills-note"><span className="note-mark">*</span> Foundational knowledge, growing through practice.</p>
    </section>
  );
}

function ProjectVisual({ type }: { type: "code" | "blocks" | "terminal" }) {
  if (type === "blocks") {
    return <div className="project-art art-blocks" aria-hidden="true"><span /><span /><span /><span /><span /><span /><i /></div>;
  }
  if (type === "terminal") {
    return <div className="project-art art-terminal" aria-hidden="true"><Terminal size={27} /><span className="art-terminal-lines"><i /><i /><i /></span><span className="art-terminal-prompt">›</span></div>;
  }
  return <div className="project-art art-code" aria-hidden="true"><Code2 size={29} /><span className="art-code-lines"><i /><i /><i /><i /></span><Braces className="art-braces" size={40} /></div>;
}

function Projects() {
  return (
    <section className="section container" id="projects" aria-labelledby="projects-title">
      <SectionHeading
        number="03"
        eyebrow="Selected work"
        title="Projects"
        description="Things I&apos;ve built and explored."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal className="project-card" delay={index * 0.08} key={project.number}>
            <ProjectVisual type={project.visual} />
            <div className="project-card-content">
              <div className="project-card-meta"><span>PROJECT {project.number}</span><span className={project.status === "In Progress" ? "project-status is-progress" : "project-status"}><i />{project.status}</span></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.technologies.length > 0 && (
                <div className="project-tags">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              )}
            </div>
            <span className="project-corner" aria-hidden="true"><ArrowUpRight size={18} /></span>
          </Reveal>
        ))}
      </div>
      <p className="projects-note"><span className="availability-dot" />Real project details will appear here as they&apos;re ready.</p>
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
            <div className="education-timeline"><span className={index === 0 ? "timeline-dot is-current" : "timeline-dot"} />{index < education.length - 1 && <span className="timeline-line" />}</div>
            <div className="education-main">
              <span className="education-duration">{item.duration}</span>
              <h3>{item.qualification}</h3>
              <p>{item.institution}</p>
            </div>
            <div className="education-grade"><span>GRADE</span><strong>{item.grade}</strong></div>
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
          <div className="section-eyebrow"><span>05</span>In the making</div>
          <h2 id="learning-title">Always Learning.<br /><span>Always Growing.</span></h2>
          <p>I&apos;m continuously exploring software development concepts and improving my technical foundation.</p>
        </Reveal>
        <Reveal className="learning-topics" delay={0.12}>
          <div className="learning-label"><span className="availability-dot" />Currently exploring</div>
          <div className="topic-list">
            {learningInterests.map((interest, index) => (
              <span className="topic-chip" key={interest}><span>{String(index + 1).padStart(2, "0")}</span>{interest}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section container contact-section" id="contact" aria-labelledby="contact-title">
      <Reveal className="contact-card">
        <div className="contact-glow" aria-hidden="true" />
        <div className="contact-copy">
          <div className="section-eyebrow"><span>06</span>Start a conversation</div>
          <h2 id="contact-title">Let&apos;s Connect<span>.</span></h2>
          <p>Have an opportunity, idea, or project to discuss? Feel free to reach out.</p>
          <a className="button button-primary contact-cta" href={`mailto:${portfolio.email}`}>
            <Mail size={17} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-details">
          <a className="contact-detail" href={`mailto:${portfolio.email}`}><span className="detail-icon"><Mail size={17} /></span><span><small>Email</small><strong>{portfolio.email}</strong></span><ArrowUpRight className="detail-arrow" size={16} /></a>
          <a className="contact-detail" href={`tel:${portfolio.phone.replaceAll(" ", "")}`}><span className="detail-icon"><Phone size={17} /></span><span><small>Phone</small><strong>{portfolio.phone}</strong></span><ArrowUpRight className="detail-arrow" size={16} /></a>
          <a className="contact-detail" href={portfolio.linkedin} target="_blank" rel="noreferrer"><span className="detail-icon"><Linkedin size={17} /></span><span><small>LinkedIn</small><strong>Connect with me</strong></span><ArrowUpRight className="detail-arrow" size={16} /></a>
          <a className="contact-detail" href={portfolio.github} target="_blank" rel="noreferrer"><span className="detail-icon"><Github size={17} /></span><span><small>GitHub</small><strong>See my profile</strong></span><ArrowUpRight className="detail-arrow" size={16} /></a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer container">
      <a className="footer-brand" href="#home" aria-label="Back to top"><span>RK.</span><small>Designed &amp; Built with curiosity.</small></a>
      <p>© 2026 {portfolio.name}</p>
      <div className="footer-links">
        <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={16} /></a>
        <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={16} /></a>
        <a className="back-top" href="#home">Back to top <ArrowUpRight size={14} /></a>
      </div>
    </footer>
  );
}

export function Portfolio() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}