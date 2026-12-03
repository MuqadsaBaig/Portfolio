import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/portfolio.data.js';
import { useMotion } from '../motion.js';
import { usePageMeta } from '../usePageMeta.js';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.slug === slug);
  const mainRef = useRef(null);
  useMotion(mainRef);
  usePageMeta(
    project ? `${project.title} case study — Muqadsa Nawaz` : 'Page not found — Muqadsa Nawaz',
    project?.summary,
  );

  return (
    <main id="main-content" className="case-study shell" ref={mainRef}>
      {project ? (
        <>
          <Link to="/#work" className="back-link">← All projects</Link>
          <header className="case-header" style={{ '--accent': project.accent }}>
            <p className="eyebrow">{project.eyebrow}</p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <div className="tag-list">
              {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </header>
          {project.imageUrl && (
            <figure className="case-preview" data-reveal>
              <div className="window-bar"><i /><i /><i /><span>{project.slug} / interface preview</span></div>
              <img src={project.imageUrl} alt={`${project.title} dashboard interface`} />
            </figure>
          )}
          <section className="case-overview" data-reveal>
            <div><span>Challenge</span><h2>The product problem</h2></div>
            <p>{project.problem}</p>
          </section>
          <section className="architecture-card" aria-labelledby="architecture-title" data-reveal>
            <div className="architecture-heading">
              <span>System view</span>
              <h2 id="architecture-title">Architecture workflow</h2>
              <p>A portfolio-level abstraction based only on the technologies described in the résumé; no private implementation details are shown.</p>
            </div>
            <div className="architecture-flow">
              {project.architecture.map((node, index) => (
                <div key={node} className="architecture-node" data-reveal data-reveal-delay={index * 70}>
                  <small>0{index + 1}</small><strong>{node}</strong>
                </div>
              )).flatMap((element, index) => (
                index === project.architecture.length - 1
                  ? [element]
                  : [element, <span className="flow-arrow" aria-hidden="true" key={`arrow-${index}`}>→</span>]
              ))}
            </div>
          </section>
          <section className="case-contribution" data-reveal>
            <div><span>Contribution</span><h2>What I built</h2></div>
            <ol>
              {project.contribution.map((point, index) => (
                <li key={point}><b>0{index + 1}</b><p>{point}</p></li>
              ))}
            </ol>
          </section>
          <aside className="case-note">
            <span>Asset note</span>
            <p>{project.imageUrl ? 'The interface preview above was supplied for this portfolio. Private implementation details and source code remain excluded.' : 'Public screenshots, repository links, and demos have not been supplied. This presentation intentionally avoids confidential product assets and private source code.'}</p>
          </aside>
          <nav className="case-next" aria-label="Project navigation">
            <p>Continue exploring</p>
            <Link to="/#work">View all selected work <span>↗</span></Link>
          </nav>
        </>
      ) : (
        <div className="not-found">
          <p>404 / Project</p>
          <h1>This case study doesn’t exist.</h1>
          <Link to="/">Return home</Link>
        </div>
      )}
    </main>
  );
}
