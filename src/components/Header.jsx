import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../data/site.config.js';

export default function Header() {
  const config = SITE_CONFIG;
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 180;
      let current = '';
      for (const item of config.navigation) {
        const section = document.getElementById(item.fragment);
        if (section && section.offsetTop <= marker) current = item.fragment;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [config.navigation, location.pathname]);

  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <Link to="/" className="brand" aria-label={`${config.profile.name} home`}>
          <span>{config.profile.initials}</span><i />
        </Link>
        <button
          className={`menu-button${open ? ' active' : ''}`}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <span className="sr-only">Toggle navigation</span><b /><b />
        </button>
        <nav id="primary-navigation" className={open ? 'open' : undefined} aria-label="Primary navigation">
          {config.navigation.map((item) => (
            <Link
              key={item.fragment}
              to={`/#${item.fragment}`}
              onClick={() => setOpen(false)}
              className={activeSection === item.fragment ? 'active' : undefined}
              aria-current={activeSection === item.fragment ? 'location' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <a href={config.profile.resumeUrl} className="nav-contact" download onClick={() => setOpen(false)}>
            Download résumé <span>↓</span>
          </a>
        </nav>
        {open && (
          <button
            className="nav-scrim"
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          />
        )}
      </header>
    </>
  );
}
