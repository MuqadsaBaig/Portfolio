import { Component } from '@angular/core';
import { SITE_CONFIG } from '../data/site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer shell">
      <div class="footer-mark">{{ config.profile.initials }}<span>.</span></div>
      <p>{{ config.profile.role }} · {{ config.profile.location }}</p>
      <p>© {{ year }} {{ config.profile.name }}</p>
      <a href="#top" aria-label="Back to top">Back to top ↑</a>
    </footer>
  `,
})
export class FooterComponent { readonly year = new Date().getFullYear(); readonly config = SITE_CONFIG; }
