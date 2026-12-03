import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolio.data.js';
import { SITE_CONFIG } from '../data/site.config.js';
import { asset } from '../asset.js';
import { useMotion } from '../motion.js';
import { usePageMeta } from '../usePageMeta.js';

const FILTERS = [
  { label: 'All work', value: 'all' },
  { label: 'Platforms', value: 'platform' },
  { label: 'AI systems', value: 'ai' },
  { label: 'Full stack', value: 'full-stack' },
];

const EMPTY_FORM = { name: '', email: '', company: '', message: '' };

// FormSubmit forwards the message straight to this inbox. No backend needed.
// The first submission triggers a one-time activation email from FormSubmit.
const CONTACT_RECEIVER_EMAIL = SITE_CONFIG.profile.email;
const FORM_SUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_RECEIVER_EMAIL}`;

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function Home() {
  const config = SITE_CONFIG;
  const projects = PROJECTS;
  const skillGroups = SKILL_GROUPS;
  const mainRef = useRef(null);
  useMotion(mainRef);
  usePageMeta('Muqadsa Nawaz — Full Stack Developer');

  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [technology, setTechnology] = useState('all');
  const [form, setForm] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [formTone, setFormTone] = useState('success');

  const technologies = useMemo(
    () => [...new Set(projects.flatMap((project) => project.technologies))].sort(),
    [projects],
  );

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) => (
      (activeFilter === 'all' || project.category === activeFilter)
      && (technology === 'all' || project.technologies.includes(technology))
      && (!query || `${project.title} ${project.summary} ${project.technologies.join(' ')}`.toLowerCase().includes(query))
    ));
  }, [activeFilter, projects, search, technology]);

  const countFor = (filter) => (
    filter === 'all' ? projects.length : projects.filter((project) => project.category === filter).length
  );

  const clearFilters = () => {
    setSearch('');
    setTechnology('all');
  };

  const formValid = form.name.trim().length >= 2
    && form.name.length <= 80
    && isEmail(form.email)
    && form.message.length >= 20
    && form.message.length <= 2000
    && form.company.length <= 120;

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const submitContact = async (event) => {
    event.preventDefault();
    setTouched(true);
    if (!formValid || submitting) return;

    setSubmitting(true);
    setFormMessage('');

    const payload = new FormData();
    payload.set('name', form.name.trim());
    payload.set('email', form.email.trim());
    payload.set('company', form.company.trim());
    payload.set('message', form.message.trim());
    payload.set('_replyto', form.email.trim());
    payload.set('_subject', `Portfolio inquiry from ${form.name.trim()}`);
    payload.set('_template', 'table');
    payload.set('_captcha', 'false');

    try {
      const response = await fetch(FORM_SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || String(result?.success) !== 'true') {
        const serverMessage = String(result?.message || '');
        if (/activat/i.test(serverMessage)) {
          setFormTone('info');
          setFormMessage(`One quick step: FormSubmit sent an activation email to ${config.profile.email}. Open it, click “Activate Form”, then submit this message again. Please check the Spam folder too.`);
          return;
        }
        throw new Error('Form submission failed');
      }

      setFormTone('success');
      setFormMessage('Message sent successfully. I’ll get back to you soon.');
      setForm(EMPTY_FORM);
      setTouched(false);
    } catch {
      setFormTone('error');
      setFormMessage(`Message could not be sent. Please try again, or email me directly at ${config.profile.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="main-content" ref={mainRef}>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="ambient ambient-violet" data-parallax aria-hidden="true" />
        <div className="ambient ambient-cyan" data-parallax aria-hidden="true" />
        <div className="hero-grid">
          <div className="hero-copy hero-enter">
            <div className="hero-status hero-step"><span /> Available for meaningful product work</div>
            <p className="hero-hello hero-step">Hi, I’m</p>
            <h1 id="hero-title"><span className="headline-line hero-step">Muqadsa</span> <em className="headline-line hero-step">Nawaz</em></h1>
            <h2 className="hero-role hero-step">{config.profile.role}</h2>
            <div className="hero-tech hero-step" aria-label="Primary technologies">
              <span>NestJS</span><i>•</i><span>Node.js</span><i>•</i><span>TypeScript</span><i>•</i><span>React</span><i>•</i><span>Angular</span><i>•</i><span>PostgreSQL</span><i>•</i><span>Redis</span><i>•</i><span>Docker</span>
            </div>
            <p className="hero-intro hero-step">{config.profile.introduction}</p>
            <div className="hero-console hero-step" aria-label="Current engineering focus">
              <span><i /> portfolio.ts</span>
              <code><b>const</b> focus = [<em>'scalable APIs'</em>, <em>'polished UI'</em>, <em>'AI workflows'</em>];</code>
            </div>
            <div className="hero-actions">
              <a className="button primary" href="#work" data-magnetic data-cursor="Explore">View projects <span>→</span></a>
              <a className="button ghost" href="#contact" data-magnetic data-cursor="Connect">Contact me <span>↗</span></a>
            </div>
            <p className="hero-signature hero-step">Building scalable products. <span>Engineering smarter systems.</span></p>
          </div>
          <figure className="portrait-card hero-panel" aria-label="Portrait of Muqadsa Nawaz">
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
            <div className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
            <div className="portrait-code" aria-hidden="true"><span>01</span><code>BUILD / SHIP / SCALE</code></div>
            <div className="portrait-topline"><span>{config.profile.location}</span><i>FULL STACK · 2026</i></div>
            <img src={asset('/assets/muqadsa-portrait-copper-v2.png')} alt="Muqadsa Nawaz, Full Stack Developer" width="928" height="1695" fetchPriority="high" />
            <figcaption>
              <div><span>Engineering focus</span><strong>Backend · Frontend · AI</strong></div>
              <div><span>Based in</span><strong>{config.profile.location}</strong></div>
            </figcaption>
          </figure>
        </div>
        <div className="hero-marquee" aria-label="Engineering disciplines">
          <span>NestJS</span><i>✦</i><span>Angular</span><i>✦</i><span>React</span><i>✦</i><span>PostgreSQL</span><i>✦</i><span>Redis</span><i>✦</i><span>RAG + MCP</span>
        </div>
      </section>

      <section id="about" className="section shell split-section" data-reveal>
        <div className="section-index"><span>01</span><p>About</p></div>
        <div className="about-copy">
          <p className="lead">I turn complex product requirements into <em>fast, reliable software</em> that people can depend on.</p>
          <div className="about-columns">
            <p>My work spans backend architecture, secure API design, responsive interfaces, data modeling, performance optimization, and real-time collaboration. I care about clear boundaries, practical decisions, and code that remains understandable as a system grows.</p>
            <p>At Tech Crusades, I own features end to end—from requirement analysis and design through testing, documentation, and deployment—while working closely with product, frontend, and QA teams.</p>
          </div>
          <div className="principles">
            {config.principles.map((principle, index) => (
              <div key={principle}><b>0{index + 1}</b><span>{principle}</span></div>
            ))}
          </div>
          <div className="developer-stats" aria-label="Portfolio highlights">
            <div><strong>3+</strong><span>Years building<br />production software</span></div>
            <div><strong>{projects.length}</strong><span>Featured product<br />case studies</span></div>
            <div><strong>E2E</strong><span>Architecture through<br />deployment</span></div>
          </div>
        </div>
      </section>

      <section id="expertise" className="section expertise-section" data-reveal>
        <div className="shell">
          <div className="section-heading">
            <div className="section-index light"><span>02</span><p>Technical expertise</p></div>
            <h2>Systems thinking,<br /><em>across the stack.</em></h2>
            <p>Tools are selected for the product problem—not for the trend cycle.</p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" data-reveal data-reveal-delay={index * 55} key={group.number}>
                <span className="skill-number">{group.number}</span>
                <h3>{group.title}</h3>
                <p>{group.summary}</p>
                <div className="tag-list">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="section shell projects-section" data-reveal>
        <div className="section-heading dark-heading">
          <div className="section-index"><span>03</span><p>Selected work</p></div>
          <h2>Products with<br /><em>depth under the surface.</em></h2>
        </div>
        <div className="filter-bar" aria-label="Filter projects">
          {FILTERS.map((item) => (
            <button
              type="button"
              key={item.value}
              onClick={() => setActiveFilter(item.value)}
              className={activeFilter === item.value ? 'active' : undefined}
              aria-pressed={activeFilter === item.value}
            >
              {item.label} <span>{countFor(item.value)}</span>
            </button>
          ))}
        </div>
        <div className="project-tools">
          <label>
            <span>Search projects</span>
            <input type="search" placeholder="Search title or technology" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          <label>
            <span>Technology</span>
            <select value={technology} onChange={(event) => setTechnology(event.target.value)}>
              <option value="all">All technologies</option>
              {technologies.map((item) => <option value={item} key={item}>{item}</option>)}
            </select>
          </label>
          {(search || technology !== 'all') && (
            <button type="button" className="clear-filters" onClick={clearFilters}>Clear filters ×</button>
          )}
        </div>
        <div className="project-list" aria-live="polite">
          {filteredProjects.map((project, index) => (
            <article
              className="project-card"
              style={{ '--accent': project.accent }}
              data-reveal
              data-reveal-delay={index * 80}
              data-tilt
              data-cursor="View"
              key={project.slug}
            >
              <div className="project-visual">
                <div className="project-window">
                  <div className="window-bar"><i /><i /><i /><span>{project.slug} / system</span></div>
                  <div className="visual-grid">
                    <div className="visual-nav"><b /><span /><span /><span /></div>
                    <div className="visual-content">
                      <span className="visual-label">{project.eyebrow.split('·')[0]}</span>
                      <strong>{project.title}</strong>
                      <div className="visual-bars"><i /><i /><i /></div>
                      <div className="visual-nodes"><b /><b /><b /></div>
                    </div>
                  </div>
                </div>
                <span className="project-count">0{index + 1}</span>
              </div>
              <div className="project-info">
                <p className="eyebrow">{project.eyebrow}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="tag-list project-tags">
                  {project.technologies.slice(0, 6).map((item) => <span key={item}>{item}</span>)}
                </div>
                <Link to={`/projects/${project.slug}`} data-cursor="Open">View case study <span>↗</span></Link>
              </div>
            </article>
          ))}
          {filteredProjects.length === 0 && (
            <div className="empty-state">
              <strong>No projects match those filters.</strong>
              <p>Try a different technology or category.</p>
              <button type="button" onClick={() => { clearFilters(); setActiveFilter('all'); }}>Reset filters</button>
            </div>
          )}
        </div>
      </section>

      <section id="experience" className="section experience-section" data-reveal>
        <div className="shell experience-grid">
          <div>
            <div className="section-index light"><span>04</span><p>Experience</p></div>
            <h2>Production work.<br /><em>Real ownership.</em></h2>
          </div>
          <article className="timeline-card">
            <div className="timeline-meta"><span>{config.experience.period}</span><i>Full time</i></div>
            <h3>{config.experience.role}</h3>
            <h4>{config.experience.company} · {config.experience.location}</h4>
            <ul>
              {config.experience.responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="timeline-line"><span /></div>
          </article>
        </div>
      </section>

      <section id="education" className="section shell education-section" data-reveal>
        <div className="section-index"><span>05</span><p>Education</p></div>
        <div className="education-list">
          {config.education.map((item) => (
            <article key={item.qualification}>
              <span>{item.period}</span>
              <div><h3>{item.qualification}</h3><p>{item.institution}</p></div>
              <b>{item.short}</b>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section" data-reveal>
        <div className="shell contact-grid">
          <div className="contact-copy">
            <div className="section-index light"><span>06</span><p>Start a conversation</p></div>
            <h2>Have a hard problem?<br /><em>Let’s make it tractable.</em></h2>
            <p>For product engineering, backend architecture, full-stack development, or AI integration work.</p>
            <a className="contact-email-link" href={`mailto:${config.profile.email}`}>{config.profile.email}</a>
            <div className="contact-links">
              <a href={config.social.linkedin} target="_blank" rel="noreferrer">LinkedIn <small>Connect professionally ↗</small></a>
              <a href={config.profile.phoneUrl}>Phone <small>{config.profile.phone}</small></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact} noValidate>
            <div className="form-row">
              <label>Full name<input name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={updateField('name')} /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={updateField('email')} /></label>
            </div>
            <label>Company <span>(optional)</span><input name="company" autoComplete="organization" placeholder="Where you work" value={form.company} onChange={updateField('company')} /></label>
            <label>How can I help?<textarea name="message" rows="5" placeholder="Tell me about the product, challenge, or role." value={form.message} onChange={updateField('message')} /></label>
            {touched && !formValid && (
              <p className="form-message error" role="alert">Please provide a valid name, email, and message of at least 20 characters.</p>
            )}
            {formMessage && (
              <p className={`form-message ${formTone}`} role="status">{formMessage}</p>
            )}
            <button className={`button primary submit-button${submitting ? ' loading' : ''}`} type="submit" disabled={submitting} data-magnetic data-cursor="Send">
              <i aria-hidden="true" />{submitting ? 'Sending…' : 'Send message'} <span>↗</span>
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
