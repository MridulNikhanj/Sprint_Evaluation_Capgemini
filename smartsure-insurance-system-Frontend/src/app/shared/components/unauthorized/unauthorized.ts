import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen flex flex-col items-center justify-center bg-background">
      <h1 class="text-5xl font-extrabold text-error mb-4">Access Denied</h1>
      <p class="text-lg text-on-surface/70 mb-8">You do not have permission to view this page.</p>
      <a routerLink="/" class="px-6 py-2 bg-primary text-on-primary rounded font-medium hover:bg-primary-container transition">Go Home</a>
    </div>
  `
})
export class Unauthorized {}
