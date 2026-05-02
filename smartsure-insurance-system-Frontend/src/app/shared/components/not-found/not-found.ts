import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen flex flex-col items-center justify-center bg-background">
      <h1 class="text-6xl font-extrabold text-primary mb-4">404</h1>
      <p class="text-xl text-on-surface/70 mb-8">Page not found</p>
      <a routerLink="/" class="px-6 py-2 bg-primary text-on-primary rounded font-medium hover:bg-primary-container transition">Go Home</a>
    </div>
  `
})
export class NotFound {}
