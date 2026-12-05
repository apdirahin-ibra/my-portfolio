import React, { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Asterisk,
  BrainCircuit,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Moon,
  Network,
  Phone,
  Play,
  Plus,
  PanelTop,
  Server,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { DEFAULT_CONTENT, withCurrentContentDefaults } from '../data/defaultContent';
import { getHomepageProjects } from '../data/featuredProjects';
import ServiceIllustration from './ServiceIllustration';
import TechnicalToolkit from './TechnicalToolkit';
import type { PortfolioContent, Project } from '../types';
import { track } from '../posthog';

type Theme = 'dark' | 'light';

const serviceIconsById = new Map([
  ['service-business', BriefcaseBusiness],
  ['service-mobile', Smartphone],
  ['service-websites', PanelTop],
  ['service-platforms', Layers3],
]);
const capabilityIcons = [Code2, BrainCircuit, Network];

const navigation = [
  ['Services', 'services'],
  ['About', 'about'],
  ['Expertise', 'expertise'],
  ['Projects', 'work'],
  ['Experience', 'experience'],
] as const;

const canonicalProjectTitles: Record<string, string> = {
  'araday kaaliye': 'Araday Kaaliye',
  'somali national women organization': 'Somali National Women Organization',
  'news classification using ml': 'News Classification Using ML',
  kunshilin: 'Kunshilin',
  'house property tax management system': 'House Property Tax Management System',
};

const projectTitle = (title: string) => canonicalProjectTitles[title.trim().toLowerCase()] || title;

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('abdirahin-portfolio-theme-v1');
  if (saved === 'dark' || saved === 'light') return saved;
  return 'light';
}

function ThemeButton({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      className="pf-theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${next} mode`}
      aria-pressed={theme === 'dark'}
      title={`Switch to ${next} mode`}
    >
      <span className={theme === 'light' ? 'is-active' : ''}><Sun aria-hidden="true" /></span>
      <span className={theme === 'dark' ? 'is-active' : ''}><Moon aria-hidden="true" /></span>
    </button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const images = project.galleryImages?.length ? project.galleryImages : [project.imageUrl];
  const [activeImage, setActiveImage] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const title = projectTitle(project.title);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const backgroundElements = Array.from(document.querySelectorAll<HTMLElement>('.pf-skip, .pf-header, .pf-site > main, .pf-footer, .pf-whatsapp'));
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (images.length > 1 && event.key === 'ArrowRight') setActiveImage((index) => (index + 1) % images.length);
      if (images.length > 1 && event.key === 'ArrowLeft') setActiveImage((index) => (index - 1 + images.length) % images.length);
      if (event.key === 'Tab' && dialog) {
        const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
        if (focusable.length === 0) {
          event.preventDefault();
          dialog.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const focusFrame = window.requestAnimationFrame(() => {
      (dialog?.querySelector<HTMLElement>('.pf-modal-close') ?? dialog)?.focus();
    });
    backgroundElements.forEach((element) => element.setAttribute('inert', ''));
    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKey);
    track('project_opened', { id: project.id, title: project.title, category: project.category });
    return () => {
      window.cancelAnimationFrame(focusFrame);
      backgroundElements.forEach((element) => element.removeAttribute('inert'));
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
      previouslyFocused?.focus();
    };
  }, [images.length, onClose]);

  return (
    <motion.div className="pf-modal-backdrop" initial={prefersReducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div
        ref={dialogRef}
        className="pf-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-modal-title-${project.id}`}
        tabIndex={-1}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 44, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.985 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.34 }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="pf-modal-close" type="button" onClick={onClose} aria-label="Close project details"><X /></button>
        <div className="pf-modal-media">
          <img src={images[activeImage]} alt={`${title} project view ${activeImage + 1}`} decoding="async" />
          {images.length > 1 && (
            <div className="pf-modal-controls">
              <button type="button" onClick={() => setActiveImage((activeImage - 1 + images.length) % images.length)} aria-label="Previous project image"><ChevronLeft /></button>
              <span>{String(activeImage + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
              <button type="button" onClick={() => setActiveImage((activeImage + 1) % images.length)} aria-label="Next project image"><ChevronRight /></button>
            </div>
          )}
        </div>
        <div className="pf-modal-copy">
          <div className="pf-eyebrow">{project.category} · {project.year}</div>
          <h2 id={`project-modal-title-${project.id}`}>{title}</h2>
          <p>{project.description}</p>
          <div className="pf-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="pf-modal-actions">
            {project.demoUrl && <a className="pf-button pf-button-accent" href={project.demoUrl} target="_blank" rel="noreferrer" onClick={() => track('project_link_clicked', { id: project.id, type: 'demo', url: project.demoUrl })}>View live project</a>}
            {project.githubUrl && <a className="pf-text-link" href={project.githubUrl} target="_blank" rel="noreferrer" onClick={() => track('project_link_clicked', { id: project.id, type: 'github', url: project.githubUrl })}>Source code <Github /></a>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="pf-section-label"><span aria-hidden="true" />{children}</p>;
}

function ProjectImage({ project }: { project: Project }) {
  const images = [...new Set([project.imageUrl, ...(project.galleryImages ?? [])].filter(Boolean))];
  const [imageIndex, setImageIndex] = useState(0);
  const source = images[imageIndex];

  return source ? (
    <img key={source} src={source} alt={`${projectTitle(project.title)} preview`} loading="lazy" decoding="async" onLoad={({ currentTarget }) => {
      currentTarget.toggleAttribute('data-tall', currentTarget.naturalHeight > currentTarget.naturalWidth * 1.25);
    }} onError={() => setImageIndex(imageIndex + 1)} />
  ) : <Layers3 aria-hidden="true" />;
}

export default function PortfolioSite() {
  const [content, setContent] = useState<PortfolioContent>(DEFAULT_CONTENT);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [contactState, setContactState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [projectType, setProjectType] = useState('');
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem('abdirahin-portfolio-theme-v1', theme);
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'dark' ? '#101825' : '#f5f8fc';
    return () => { document.documentElement.style.removeProperty('color-scheme'); };
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/content', { signal: controller.signal, cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) return;
        const data = await response.json() as { content?: PortfolioContent };
        if (data.content) setContent(withCurrentContentDefaults(data.content));
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  const featuredProjects = useMemo(() => getHomepageProjects(content.projects), [content.projects]);
  const visibleProjects = showAllProjects ? content.projects : featuredProjects;
  const { profile } = content;
  const projectTypes = Array.from(new Set([
    ...content.services.map((service) => service.title.trim()).filter(Boolean),
    'AI or machine learning', 'IT consultancy', 'Something else',
  ]));
  const defaultPortrait = DEFAULT_CONTENT.profile.portrait;
  const portrait = profile.portrait || defaultPortrait;
  const specialties = profile.eyebrow.split('·').map((item) => item.trim()).filter(Boolean);
  const visibleNavigation = navigation.filter(([, id]) =>
    (id !== 'services' || content.services.length > 0) && (id !== 'expertise' || content.skillGroups.length > 0)
  );

  const navigate = (id: string) => {
    setMenuOpen(false);
    track('nav_clicked', { target: id });
  };

  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setContactState('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      if (!response.ok) throw new Error('Message failed');
      form.reset();
      setProjectType('');
      setContactState('sent');
      track('contact_form_submitted');
    } catch {
      setContactState('error');
      track('contact_form_error');
    }
  };

  return (
    <div className="pf-site" id="top" data-theme={theme}>
      <a className="pf-skip" href="#main-content">Skip to content</a>
      <header className="pf-header pf-wrap">
        <a className="pf-brand" href="#top" onClick={() => navigate('top')} aria-label={`${profile.name} home`}>
          <span aria-hidden="true">AI</span><strong>{profile.shortName || profile.name}<em>.</em></strong>
        </a>
        <nav className="pf-nav" aria-label="Primary navigation">
          {visibleNavigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => navigate(id)}>{label}</a>)}
        </nav>
        <div className="pf-header-actions">
          <ThemeButton theme={theme} onToggle={() => { const next = theme === 'dark' ? 'light' : 'dark'; setTheme(next); track('theme_toggled', { theme: next }); }} />
          <a className="pf-header-cta" href="#contact" onClick={() => navigate('contact')}>Contact me</a>
          <button ref={menuButton} className="pf-menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls={menuOpen ? 'mobile-navigation' : undefined} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="pf-mobile-nav" aria-label="Mobile navigation">
            {visibleNavigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => navigate(id)}>{label}</a>)}
            <a href="#contact" onClick={() => navigate('contact')}>Contact</a>
          </nav>
        )}
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="pf-hero pf-wrap" aria-labelledby="intro-heading">
          <div className="pf-hero-copy">
            <div className="pf-hello"><span /> Hello, I’m</div>
            <h1 id="intro-heading">{profile.name}</h1>
            <p className="pf-hero-role">{profile.role}</p>
            <p className="pf-hero-intro">{profile.intro}</p>
            <div className="pf-actions">
              <a className="pf-button pf-button-primary" href="#work" onClick={() => navigate('work')}>View my work <Play aria-hidden="true" /></a>
              <a className="pf-button pf-button-outline" href="#contact" onClick={() => navigate('contact')}>Let’s talk</a>
            </div>
          </div>
          <div className="pf-hero-art">
            <div className="pf-portrait">
              <img src={portrait} alt={`Portrait of ${profile.name}`} fetchPriority="high" decoding="async" onError={(event) => {
                const image = event.currentTarget;
                if (image.getAttribute('src') === defaultPortrait) image.src = '/images/myimg.png';
                else if (image.getAttribute('src') !== '/images/myimg.png') image.src = defaultPortrait;
              }} />
            </div>
            <div className="pf-art-mark" aria-hidden="true"><Code2 /></div>
            {profile.availability && <div className="pf-art-status"><span />{profile.availability}</div>}
            <div className="pf-art-location"><MapPin aria-hidden="true" />{profile.location}</div>
          </div>
        </section>

        {specialties.length > 0 && <div className="pf-ribbon" id="specialties"><ul className="pf-wrap">{specialties.map((item, index) => <li key={`${item}-${index}`}><Asterisk aria-hidden="true" />{item}</li>)}</ul></div>}

        {content.services.length > 0 && (
          <section className="pf-section pf-wrap" id="services">
            <div className="pf-services-head">
              <div><SectionLabel>Services</SectionLabel><h2>What I <em>can build for you.</em></h2></div>
              <p>From an internal tool to a public-facing product, I build around the people who use it.</p>
            </div>
            <div className="pf-service-grid">
              {content.services.map((service, index) => {
                const Icon = serviceIconsById.get(service.id) || capabilityIcons[index % capabilityIcons.length];
                return <article className="pf-service" id={`service-${index + 1}`} key={service.id}>
                  <div className="pf-service-body">
                    <span className="pf-service-icon"><Icon aria-hidden="true" /></span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a className="pf-service-link" href="#contact" onClick={() => { setProjectType(service.title.trim()); navigate('contact'); }} aria-label={`Discuss this service: ${service.title}`}>
                      <MessageSquare aria-hidden="true" /> Discuss this service
                    </a>
                  </div>
                  <ServiceIllustration serviceId={service.id} />
                </article>;
              })}
            </div>
          </section>
        )}

        <section className="pf-band pf-section" id="about">
          <div className="pf-wrap pf-about-grid">
            <div className="pf-about-art" aria-hidden="true">
              <div className="pf-orbit pf-orbit-outer" /><div className="pf-orbit pf-orbit-inner" />
              <div className="pf-orbit-core"><Code2 /></div>
              <div className="pf-orbit-chip pf-orbit-one"><Layers3 /> Product</div>
              <div className="pf-orbit-chip pf-orbit-two"><BrainCircuit /> Applied AI</div>
              <div className="pf-orbit-chip pf-orbit-three"><Server /> Systems</div>
            </div>
            <div>
              <SectionLabel>About me</SectionLabel>
              <h2>{profile.headline || 'Meet the engineer.'}</h2>
              <p className="pf-about-bio">{profile.bio}</p>
              {content.stats.length > 0 && <dl className="pf-stats">{content.stats.slice(0, 3).map((stat, index) => <div key={index}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>}
              {profile.cvUrl && <a className="pf-button pf-button-accent" href={profile.cvUrl} download>Download résumé <Download aria-hidden="true" /></a>}
            </div>
          </div>
        </section>

        <TechnicalToolkit groups={content.skillGroups} />

        <section className="pf-section pf-tinted" id="work">
          <div className="pf-wrap">
            <div className="pf-section-head">
              <div><SectionLabel>Selected work</SectionLabel><h2>Projects with <em>a job to do.</em></h2></div>
              {content.projects.length > featuredProjects.length && <button className="pf-button pf-button-outline" type="button" aria-expanded={showAllProjects} aria-controls="project-grid" onClick={() => setShowAllProjects(!showAllProjects)}>{showAllProjects ? 'Show featured projects' : `View all ${content.projects.length} projects`}</button>}
            </div>
            <div className="pf-project-grid" id="project-grid" data-featured={!showAllProjects}>
              {visibleProjects.map((project) => (
                <article className="pf-project" key={project.id}>
                  <div className="pf-project-visual"><ProjectImage key={project.imageUrl} project={project} /></div>
                  <div className="pf-project-copy">
                    <div className="pf-project-meta"><span>{project.category}</span>{project.year && <time>{project.year}</time>}</div>
                    <h3>{projectTitle(project.title)}</h3>
                    <p>{project.description}</p>
                    <button className="pf-text-link pf-project-open" type="button" onClick={() => setSelectedProject(project)} aria-label={`Open ${projectTitle(project.title)} case study`}>View case study <span className="pf-project-plus" aria-hidden="true"><Plus /></span></button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pf-section pf-wrap" id="experience">
          <div className="pf-center"><SectionLabel>Career & learning</SectionLabel><h2>My <em>professional journey.</em></h2></div>
          <div className="pf-journey" data-has-education={content.education.length > 0}>
            <article className="pf-journey-card">
              <h3><span className="pf-icon"><BriefcaseBusiness aria-hidden="true" /></span>Work experience</h3>
              {content.experience.map((item) => <details className="pf-milestone" key={item.id}>
                <summary><span className="pf-milestone-period">{item.period}</span><strong>{item.role}</strong><span>{item.company}</span><Plus className="pf-plus" aria-hidden="true" /></summary>
                <div>{item.imageUrl && <img src={item.imageUrl} alt={item.company} loading="lazy" decoding="async" />}<p>{item.description}</p><ul className="pf-tags">{item.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
              </details>)}
            </article>
            {content.education.length > 0 && <article className="pf-journey-card">
              <h3><span className="pf-icon"><GraduationCap aria-hidden="true" /></span>Education</h3>
              {content.education.map((item) => <details className="pf-milestone" key={item.id}>
                <summary><span className="pf-milestone-period">{item.period}</span><strong>{item.degree}</strong><span>{item.institution}</span><Plus className="pf-plus" aria-hidden="true" /></summary>
                <div>{item.imageUrl && <img src={item.imageUrl} alt={item.institution} loading="lazy" decoding="async" />}<p>{item.description}</p></div>
              </details>)}
            </article>}
          </div>
        </section>

        <section className="pf-tinted pf-section" id="contact">
          <div className="pf-wrap pf-contact">
            <div className="pf-contact-copy">
              <SectionLabel>Contact</SectionLabel>
              <h2>Let’s talk about <em>your next project.</em></h2>
              <p>Tell me what you’re building, what you need help with, and when you’d like to get started.</p>
              <address>
                {profile.email && <a href={`mailto:${profile.email}`}><span className="pf-icon"><Mail aria-hidden="true" /></span>{profile.email}</a>}
                {profile.phone && <a href={`tel:${profile.phone.replace(/\s/g, '')}`}><span className="pf-icon"><Phone aria-hidden="true" /></span>{profile.phone}</a>}
                {profile.location && <span><span className="pf-icon"><MapPin aria-hidden="true" /></span>{profile.location}</span>}
              </address>
            </div>
            <form className="pf-contact-form" data-ph-no-capture onSubmit={sendMessage} aria-busy={contactState === 'sending'}>
              <div className="pf-form-row">
                <label>Your name <input name="name" autoComplete="name" required placeholder="Your name" /></label>
                <label>Email address <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
              </div>
              <label>Project type <select name="projectType" value={projectType} onChange={(event) => setProjectType(event.target.value)}>
                <option value="" disabled>Select a project type</option>
                {projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
              </select></label>
              <label>Tell me about your project <textarea name="message" required rows={5} placeholder="A few details about your idea, goals, and timeline…" /></label>
              <button className="pf-button pf-button-primary" type="submit" disabled={contactState === 'sending'}>{contactState === 'sending' ? 'Sending…' : 'Send message'}</button>
              <div className="pf-form-status" aria-live="polite">
                {contactState === 'sent' && <p>Your message was sent successfully.</p>}
                {contactState === 'error' && <p>The message could not be sent. Please email me directly.</p>}
              </div>
            </form>
          </div>
        </section>

        <section className="pf-band pf-section" id="faq">
          <div className="pf-wrap pf-faq">
            <div><SectionLabel>Frequently asked questions</SectionLabel><h2>Good to <em>know.</em></h2></div>
            <div>
              <details><summary>What kind of projects do you take on?<Plus className="pf-plus" aria-hidden="true" /></summary><p>I work on web platforms, applied machine learning, and the infrastructure that helps teams run those products reliably.</p></details>
              {profile.cvUrl && <details><summary>Where can I find your résumé?<Plus className="pf-plus" aria-hidden="true" /></summary><p><a href={profile.cvUrl} download>Download the résumé</a> for a summary of my skills and work experience.</p></details>}
              <details><summary>What should I include when I reach out?<Plus className="pf-plus" aria-hidden="true" /></summary><p>A short description of the problem, who the project is for, and your target timeline is enough to start.</p></details>
            </div>
          </div>
        </section>
      </main>

      <footer className="pf-footer" id="footer">
        <div className="pf-wrap">
          <div className="pf-footer-main">
            <div className="pf-footer-identity">
              <a className="pf-brand" href="#top" onClick={() => navigate('top')} aria-label={`${profile.name} home`}>
                <span aria-hidden="true">AI</span><strong>{profile.shortName || profile.name}<em>.</em></strong>
              </a>
              <p>Software development, applied AI, and dependable IT systems.</p>
              <div className="pf-socials">
                {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github aria-hidden="true" /></a>}
                {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin aria-hidden="true" /></a>}
                {profile.whatsapp && <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle aria-hidden="true" /></a>}
                {profile.email && <a href={`mailto:${profile.email}`} aria-label="Email"><Mail aria-hidden="true" /></a>}
              </div>
            </div>
            <div className="pf-footer-links">
              {(content.services.length > 0 || content.skillGroups.length > 0) && (
                <nav aria-label="Footer services">
                  <h2>Services</h2>
                  <ul>
                    {content.services.map((service, index) => (
                      <li key={service.id}><a href={`#service-${index + 1}`} onClick={() => navigate(`service-${index + 1}`)}>{service.title}</a></li>
                    ))}
                    {content.skillGroups.length > 0 && <li><a href="#expertise" onClick={() => navigate('expertise')}>Technical toolkit</a></li>}
                  </ul>
                </nav>
              )}
              <nav aria-label="Footer portfolio">
                <h2>Portfolio</h2>
                <ul>
                  <li><a href="#work" onClick={() => navigate('work')}>Selected work</a></li>
                  <li><a href="#about" onClick={() => navigate('about')}>About me</a></li>
                  <li><a href="#experience" onClick={() => navigate('experience')}>Experience</a></li>
                </ul>
              </nav>
              <nav aria-label="Footer information">
                <h2>Information</h2>
                <ul>
                  <li><a href="#contact" onClick={() => navigate('contact')}>Project inquiries</a></li>
                  <li><a href="#faq" onClick={() => navigate('faq')}>FAQs</a></li>
                  {profile.cvUrl && <li><a href={profile.cvUrl} download>Download résumé</a></li>}
                </ul>
              </nav>
            </div>
          </div>
          <div className="pf-footer-bottom">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <div><a href="/admin">Admin</a><a href="#top" onClick={() => navigate('top')}>Back to top</a></div>
          </div>
          <svg className="pf-footer-wordmark" viewBox="0 0 1200 232" aria-hidden="true" focusable="false">
            <text x="8" y="208" textLength="1184" lengthAdjust="spacingAndGlyphs">APDIRAHIN</text>
          </svg>
        </div>
      </footer>

      {profile.whatsapp && <a className="pf-whatsapp" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /></a>}
      <AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} onClose={closeProject} />}</AnimatePresence>
    </div>
  );
}
