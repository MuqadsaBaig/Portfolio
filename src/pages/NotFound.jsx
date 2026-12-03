import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useMotion } from '../motion.js';
import { usePageMeta } from '../usePageMeta.js';

export default function NotFound() {
  const mainRef = useRef(null);
  useMotion(mainRef);
  usePageMeta('Page not found — Muqadsa Nawaz');

  return (
    <main id="main-content" className="not-found-page shell" ref={mainRef}>
      <div className="not-found-code" aria-hidden="true">404</div>
      <p className="eyebrow">Route not found</p>
      <h1>This path isn’t part of the system.</h1>
      <p>The page may have moved, or the address may be incomplete.</p>
      <div>
        <Link className="button primary" to="/">Return home <span>↗</span></Link>
        <Link className="text-link" to="/#work">Explore projects</Link>
      </div>
    </main>
  );
}
