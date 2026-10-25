import { Component } from '@angular/core';
import { SITE_CONFIG } from '../data/site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer shell">
      <div class="footer-cta">
        <div class="footer-identity">
          <div class="footer-mark">{{ config.profile.initials }}<span>.</span></div>
          <p>{{ config.profile.role }}<small>{{ config.profile.location }}</small></p>
        </div>
        <div class="footer-intro">
          <span>Let’s build something useful</span>
          <h2>Have a product challenge?</h2>
        </div>
        <a class="footer-email" [href]="config.profile.whatsappUrl" target="_blank" rel="noreferrer">Chat on WhatsApp <span>↗</span></a>
      </div>

      <div class="footer-directory">
        <div><span>Email</span><a [href]="'mailto:' + config.profile.email">{{ config.profile.email }}</a></div>
        <div><span>Phone</span><a [href]="config.profile.phoneUrl">{{ config.profile.phone }}</a></div>
        <div><span>LinkedIn</span><a [href]="config.social.linkedin" target="_blank" rel="noreferrer">View profile ↗</a></div>
      </div>

      <div class="footer-bottom">
        <p>© {{ year }} {{ config.profile.name }}</p>
        <p>Designed & engineered with intention.</p>
        <a href="#top" aria-label="Back to top">Back to top <span>↑</span></a>
      </div>
    </footer>
  `,
})
export class FooterComponent { readonly year = new Date().getFullYear(); readonly config = SITE_CONFIG; }
