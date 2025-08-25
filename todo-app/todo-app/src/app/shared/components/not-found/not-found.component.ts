import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="not-found">
      <h2>404 - Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <a routerLink="/">Go back home</a>
    </section>
  `,
  styles: [`
    .not-found{max-width:700px;margin:3rem auto;padding:1rem;text-align:center}
    a{display:inline-block;margin-top:1rem}
  `]
})
export class NotFoundComponent {}
