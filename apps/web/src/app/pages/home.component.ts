import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { ApiService } from '../core/api.service';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolio.data';
import { SITE_CONFIG } from '../data/site.config';
import { RevealDirective } from '../shared/reveal.directive';
import { MagneticDirective } from '../shared/magnetic.directive';
import { ParallaxDirective } from '../shared/parallax.directive';
import { TiltDirective } from '../shared/tilt.directive';

type Filter = 'all' | 'platform' | 'ai' | 'full-stack';

@Component({
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, RevealDirective, MagneticDirective, ParallaxDirective, TiltDirective],
  template: `
    <main id="main-content">
      <section class="hero shell" aria-labelledby="hero-title">
        <div class="ambient ambient-violet" appParallax aria-hidden="true"></div>
        <div class="ambient ambient-cyan" appParallax aria-hidden="true"></div>
        <div class="hero-grid">
          <div class="hero-copy hero-enter">
            <div class="hero-status hero-step"><span></span> Available for meaningful product work</div>
            <p class="hero-hello hero-step">Hi, I’m</p>
            <h1 id="hero-title"><span class="headline-line hero-step">Muqadsa</span> <em class="headline-line hero-step">Nawaz</em></h1>
            <h2 class="hero-role hero-step">{{ config.profile.role }}</h2>
            <div class="hero-tech hero-step" aria-label="Primary technologies">
              <span>NestJS</span><i>•</i><span>Node.js</span><i>•</i><span>TypeScript</span><i>•</i><span>React</span><i>•</i><span>Angular</span><i>•</i><span>PostgreSQL</span><i>•</i><span>Redis</span><i>•</i><span>Docker</span>
            </div>
            <p class="hero-intro hero-step">{{ config.profile.introduction }}</p>
            <div class="hero-console hero-step" aria-label="Current engineering focus">
              <span><i></i> portfolio.ts</span>
              <code><b>const</b> focus = [<em>'scalable APIs'</em>, <em>'polished UI'</em>, <em>'AI workflows'</em>];</code>
            </div>
            <div class="hero-actions">
              <a class="button primary" href="#work" appMagnetic data-cursor="Explore">View projects <span>→</span></a>
              <a class="button ghost" href="#contact" appMagnetic data-cursor="Connect">Contact me <span>↗</span></a>
            </div>
            <p class="hero-signature hero-step">Building scalable products. <span>Engineering smarter systems.</span></p>
          </div>
          <figure class="portrait-card hero-panel" aria-label="Portrait of Muqadsa Nawaz">
            <div class="portrait-glow" aria-hidden="true"></div>
            <div class="portrait-orbit portrait-orbit-one" aria-hidden="true"></div>
            <div class="portrait-orbit portrait-orbit-two" aria-hidden="true"></div>
            <div class="portrait-code" aria-hidden="true"><span>01</span><code>BUILD / SHIP / SCALE</code></div>
            <div class="portrait-topline"><span>{{ config.profile.location }}</span><i>FULL STACK · 2026</i></div>
            <img src="/assets/muqadsa-portrait-copper-v2.png" alt="Muqadsa Nawaz, Full Stack Developer" width="928" height="1695" fetchpriority="high">
            <figcaption>
              <div><span>Engineering focus</span><strong>Backend · Frontend · AI</strong></div>
              <div><span>Based in</span><strong>{{ config.profile.location }}</strong></div>
            </figcaption>
          </figure>
        </div>
        <div class="hero-marquee" aria-label="Engineering disciplines">
          <span>NestJS</span><i>✦</i><span>Angular</span><i>✦</i><span>React</span><i>✦</i><span>PostgreSQL</span><i>✦</i><span>Redis</span><i>✦</i><span>RAG + MCP</span>
        </div>
      </section>

      <section id="about" class="section shell split-section" appReveal>
        <div class="section-index"><span>01</span><p>About</p></div>
        <div class="about-copy">
          <p class="lead">I turn complex product requirements into <em>fast, reliable software</em> that people can depend on.</p>
          <div class="about-columns">
            <p>My work spans backend architecture, secure API design, responsive interfaces, data modeling, performance optimization, and real-time collaboration. I care about clear boundaries, practical decisions, and code that remains understandable as a system grows.</p>
            <p>At Tech Crusades, I own features end to end—from requirement analysis and design through testing, documentation, and deployment—while working closely with product, frontend, and QA teams.</p>
          </div>
          <div class="principles">@for (principle of config.principles; track principle; let index = $index) { <div><b>0{{ index + 1 }}</b><span>{{ principle }}</span></div> }</div>
          <div class="developer-stats" aria-label="Portfolio highlights">
            <div><strong>3+</strong><span>Years building<br>production software</span></div>
            <div><strong>{{ projects.length }}</strong><span>Featured product<br>case studies</span></div>
            <div><strong>E2E</strong><span>Architecture through<br>deployment</span></div>
          </div>
        </div>
      </section>

      <section id="expertise" class="section expertise-section" appReveal>
        <div class="shell">
          <div class="section-heading">
            <div class="section-index light"><span>02</span><p>Technical expertise</p></div>
            <h2>Systems thinking,<br><em>across the stack.</em></h2>
            <p>Tools are selected for the product problem—not for the trend cycle.</p>
          </div>
          <div class="skill-grid">
            @for (group of skillGroups; track group.number; let index = $index) {
              <article class="skill-card" appReveal [revealDelay]="index * 55">
                <span class="skill-number">{{ group.number }}</span>
                <h3>{{ group.title }}</h3>
                <p>{{ group.summary }}</p>
                <div class="tag-list">@for (skill of group.skills; track skill) { <span>{{ skill }}</span> }</div>
              </article>
            }
          </div>
        </div>
      </section>

      <section id="work" class="section shell projects-section" appReveal>
        <div class="section-heading dark-heading">
          <div class="section-index"><span>03</span><p>Selected work</p></div>
          <h2>Products with<br><em>depth under the surface.</em></h2>
        </div>
        <div class="filter-bar" aria-label="Filter projects">
          @for (item of filters; track item.value) {
            <button type="button" (click)="activeFilter.set(item.value)" [class.active]="activeFilter() === item.value" [attr.aria-pressed]="activeFilter() === item.value">
              {{ item.label }} <span>{{ countFor(item.value) }}</span>
            </button>
          }
        </div>
        <div class="project-tools">
          <label><span>Search projects</span><input type="search" placeholder="Search title or technology" [value]="search()" (input)="search.set($any($event.target).value)"></label>
          <label><span>Technology</span><select [value]="technology()" (change)="technology.set($any($event.target).value)"><option value="all">All technologies</option>@for (item of technologies; track item) { <option [value]="item">{{ item }}</option> }</select></label>
          @if (search() || technology() !== 'all') { <button type="button" class="clear-filters" (click)="clearFilters()">Clear filters ×</button> }
        </div>
        <div class="project-list" aria-live="polite">
          @for (project of filteredProjects(); track project.slug; let index = $index) {
            <article class="project-card" [style.--accent]="project.accent" appReveal [revealDelay]="index * 80" appTilt data-cursor="View">
              <div class="project-visual">
                <div class="project-window">
                  <div class="window-bar"><i></i><i></i><i></i><span>{{ project.slug }} / system</span></div>
                  <div class="visual-grid">
                    <div class="visual-nav"><b></b><span></span><span></span><span></span></div>
                    <div class="visual-content">
                      <span class="visual-label">{{ project.eyebrow.split('·')[0] }}</span>
                      <strong>{{ project.title }}</strong>
                      <div class="visual-bars"><i></i><i></i><i></i></div>
                      <div class="visual-nodes"><b></b><b></b><b></b></div>
                    </div>
                  </div>
                </div>
                <span class="project-count">0{{ index + 1 }}</span>
              </div>
              <div class="project-info">
                <p class="eyebrow">{{ project.eyebrow }}</p>
                <h3>{{ project.title }}</h3>
                <p>{{ project.summary }}</p>
                <div class="tag-list project-tags">@for (technology of project.technologies.slice(0, 6); track technology) { <span>{{ technology }}</span> }</div>
                <a [routerLink]="['/projects', project.slug]" data-cursor="Open">View case study <span>↗</span></a>
              </div>
            </article>
          } @empty {
            <div class="empty-state"><strong>No projects match those filters.</strong><p>Try a different technology or category.</p><button type="button" (click)="clearFilters(); activeFilter.set('all')">Reset filters</button></div>
          }
        </div>
      </section>

      <section id="experience" class="section experience-section" appReveal>
        <div class="shell experience-grid">
          <div>
            <div class="section-index light"><span>04</span><p>Experience</p></div>
            <h2>Production work.<br><em>Real ownership.</em></h2>
          </div>
          <article class="timeline-card">
            <div class="timeline-meta"><span>{{ config.experience.period }}</span><i>Full time</i></div>
            <h3>{{ config.experience.role }}</h3>
            <h4>{{ config.experience.company }} · {{ config.experience.location }}</h4>
            <ul>@for (item of config.experience.responsibilities; track item) { <li>{{ item }}</li> }</ul>
            <div class="timeline-line"><span></span></div>
          </article>
        </div>
      </section>

      <section id="education" class="section shell education-section" appReveal>
        <div class="section-index"><span>05</span><p>Education</p></div>
        <div class="education-list">
          @for (item of config.education; track item.qualification) { <article><span>{{ item.period }}</span><div><h3>{{ item.qualification }}</h3><p>{{ item.institution }}</p></div><b>{{ item.short }}</b></article> }
        </div>
      </section>

      <section id="contact" class="section contact-section" appReveal>
        <div class="shell contact-grid">
          <div class="contact-copy">
            <div class="section-index light"><span>06</span><p>Start a conversation</p></div>
            <h2>Have a hard problem?<br><em>Let’s make it tractable.</em></h2>
            <p>For product engineering, backend architecture, full-stack development, or AI integration work.</p>
            <a class="contact-email-link" [href]="'mailto:' + config.profile.email">{{ config.profile.email }}</a>
            <div class="contact-links">
              <a [href]="config.social.linkedin" target="_blank" rel="noreferrer">LinkedIn <small>Connect professionally ↗</small></a>
              <a [href]="config.profile.phoneUrl">Phone <small>{{ config.profile.phone }}</small></a>
            </div>
          </div>
          <form class="contact-form" [formGroup]="contactForm" (ngSubmit)="submitContact()" novalidate>
            <div class="form-row">
              <label>Full name<input formControlName="name" autocomplete="name" placeholder="Your name"></label>
              <label>Email address<input formControlName="email" type="email" autocomplete="email" placeholder="you@company.com"></label>
            </div>
            <label>Company <span>(optional)</span><input formControlName="company" autocomplete="organization" placeholder="Where you work"></label>
            <label>How can I help?<textarea formControlName="message" rows="5" placeholder="Tell me about the product, challenge, or role."></textarea></label>
            @if (contactForm.touched && contactForm.invalid) { <p class="form-message error" role="alert">Please provide a valid name, email, and message of at least 20 characters.</p> }
            @if (formMessage()) { <p class="form-message" [class.error]="formError()" role="status">{{ formMessage() }}</p> }
            <button class="button primary submit-button" type="submit" [class.loading]="submitting()" [disabled]="submitting()" appMagnetic data-cursor="Send"><i aria-hidden="true"></i>{{ submitting() ? 'Sending…' : 'Send message' }} <span>↗</span></button>
          </form>
        </div>
      </section>
    </main>
  `,
})
export class HomeComponent {
  readonly config = SITE_CONFIG;
  readonly projects = PROJECTS;
  readonly skillGroups = SKILL_GROUPS;
  readonly activeFilter = signal<Filter>('all');
  readonly search = signal('');
  readonly technology = signal('all');
  readonly technologies = [...new Set(PROJECTS.flatMap((project) => project.technologies))].sort();
  readonly filters: { label: string; value: Filter }[] = [
    { label: 'All work', value: 'all' }, { label: 'Platforms', value: 'platform' },
    { label: 'AI systems', value: 'ai' }, { label: 'Full stack', value: 'full-stack' },
  ];
  readonly filteredProjects = computed(() => {
    const category = this.activeFilter();
    const technology = this.technology();
    const query = this.search().trim().toLowerCase();
    return this.projects.filter((project) =>
      (category === 'all' || project.category === category) &&
      (technology === 'all' || project.technologies.includes(technology)) &&
      (!query || `${project.title} ${project.summary} ${project.technologies.join(' ')}`.toLowerCase().includes(query)),
    );
  });
  readonly submitting = signal(false);
  readonly formMessage = signal('');
  readonly formError = signal(false);
  readonly contactForm;

  constructor(private readonly fb: FormBuilder, private readonly api: ApiService) {
    this.contactForm = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
      email: ['', [Validators.required, Validators.email]],
      company: ['', Validators.maxLength(120)],
      message: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(2000)]],
    });
  }

  countFor(filter: Filter) { return filter === 'all' ? this.projects.length : this.projects.filter((project) => project.category === filter).length; }
  clearFilters() { this.search.set(''); this.technology.set('all'); }

  submitContact() {
    this.contactForm.markAllAsTouched();
    if (this.contactForm.invalid || this.submitting()) return;
    this.submitting.set(true); this.formMessage.set(''); this.formError.set(false);
    this.api.sendContact(this.contactForm.getRawValue()).pipe(finalize(() => this.submitting.set(false))).subscribe({
      next: ({ message }) => { this.formMessage.set(message); this.contactForm.reset(); },
      error: (error: HttpErrorResponse) => {
        this.formError.set(true);
        this.formMessage.set(error.status === 0 ? `The message service is offline. Please email me directly at ${this.config.profile.email}.` : 'Your message could not be sent. Please try again or use email.');
      },
    });
  }
}
