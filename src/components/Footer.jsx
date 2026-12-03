import { SITE_CONFIG } from '../data/site.config.js';

export default function Footer() {
  const year = new Date().getFullYear();
  const config = SITE_CONFIG;

  return (
    <footer className="site-footer shell">
      <div className="footer-cta">
        <div className="footer-identity">
          <div className="footer-mark">{config.profile.initials}<span>.</span></div>
          <p>{config.profile.role}<small>{config.profile.location}</small></p>
        </div>
        <div className="footer-intro">
          <span>Let’s build something useful</span>
          <h2>Have a product challenge?</h2>
        </div>
        <a className="footer-email" href={config.profile.whatsappUrl} target="_blank" rel="noreferrer">
          Chat on WhatsApp <span>↗</span>
        </a>
      </div>

      <div className="footer-directory">
        <div><span>Email</span><a href={`mailto:${config.profile.email}`}>{config.profile.email}</a></div>
        <div><span>Phone</span><a href={config.profile.phoneUrl}>{config.profile.phone}</a></div>
        <div><span>LinkedIn</span><a href={config.social.linkedin} target="_blank" rel="noreferrer">View profile ↗</a></div>
      </div>

      <div className="footer-bottom">
        <p>© {year} {config.profile.name}</p>
        <p>Designed &amp; engineered with intention.</p>
        <a href="#top" aria-label="Back to top">Back to top <span>↑</span></a>
      </div>
    </footer>
  );
}
