import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './layout/footer.component';
import { HeaderComponent } from './layout/header.component';
import { BackToTopComponent } from './layout/back-to-top.component';
import { CustomCursorComponent } from './layout/custom-cursor.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, BackToTopComponent, CustomCursorComponent],
  template: `
    <div id="top"></div>
    <app-custom-cursor />
    <app-header />
    <router-outlet />
    <app-back-to-top />
    <app-footer />
  `,
})
export class AppComponent {}
