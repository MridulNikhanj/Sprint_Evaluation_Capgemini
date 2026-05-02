import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, Footer],
  template: `
    <div class="bg-background text-on-background font-body-lg text-body-lg min-h-screen flex">
      <!-- SideNavBar -->
      <nav class="bg-slate-50 dark:bg-slate-950 text-blue-700 dark:text-blue-400 font-manrope text-sm h-screen w-64 border-r fixed left-0 top-0 hidden lg:flex flex-col border-r border-slate-200 dark:border-slate-800 gap-2 p-4 pt-8 z-50">
        <!-- Admin Branding -->
        <ng-container *ngIf="authService.isAdmin()">
          <div class="px-4 mb-6">
            <h1 class="text-xl font-bold text-primary">SmartSure Admin</h1>
          </div>
          <div class="flex items-center gap-3 p-3 bg-surface-container rounded-xl mb-6 mx-2">
            <div class="w-10 h-10 bg-primary flex items-center justify-center rounded-full text-white font-bold">
              {{ getUserInitials() }}
            </div>
            <div>
              <p class="text-sm font-semibold text-primary">Welcome back</p>
              <p class="text-xs text-outline">{{ getFirstName() }}</p>
            </div>
          </div>
        </ng-container>

        <!-- Customer Branding -->
        <ng-container *ngIf="authService.isCustomer()">
          <div class="mb-8 px-4 flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold">
              {{ getUserInitials() }}
            </div>
            <div>
              <p class="font-bold text-on-surface">Welcome back</p>
              <p class="text-on-surface-variant text-xs">{{ getFirstName() }}</p>
            </div>
          </div>
        </ng-container>

        <div class="space-y-1">
          <!-- Customer Links -->
          <ng-container *ngIf="authService.isCustomer()">
            <a routerLink="/customer/dashboard" routerLinkActive="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-r-4 border-blue-700 font-semibold" class="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 p-3 rounded-lg transition-all duration-150 ease-in-out hover:translate-x-1">
              <span class="material-symbols-outlined">dashboard</span> Dashboard
            </a>
            <a routerLink="/customer/policies/browse" routerLinkActive="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-r-4 border-blue-700 font-semibold" class="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 p-3 rounded-lg transition-all duration-150 ease-in-out hover:translate-x-1">
              <span class="material-symbols-outlined">explore</span> Explore Policies
            </a>
            <a routerLink="/customer/policies/my" routerLinkActive="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-r-4 border-blue-700 font-semibold" class="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 p-3 rounded-lg transition-all duration-150 ease-in-out hover:translate-x-1">
              <span class="material-symbols-outlined">verified_user</span> My Policies
            </a>
            <a routerLink="/customer/claims/file" routerLinkActive="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-r-4 border-blue-700 font-semibold" class="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 p-3 rounded-lg transition-all duration-150 ease-in-out hover:translate-x-1">
              <span class="material-symbols-outlined">add_moderator</span> File a Claim
            </a>
            <a routerLink="/customer/claims/my" routerLinkActive="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-r-4 border-blue-700 font-semibold" class="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 p-3 rounded-lg transition-all duration-150 ease-in-out hover:translate-x-1">
              <span class="material-symbols-outlined">history_edu</span> Claims History
            </a>
          </ng-container>

          <!-- Admin Links -->
          <ng-container *ngIf="authService.isAdmin()">
            <a routerLink="/admin/dashboard" routerLinkActive="bg-surface-container-low text-primary font-bold border-r-4 border-primary" class="text-outline hover:text-primary hover:bg-surface-container-low flex items-center gap-3 px-4 py-3 transition-colors duration-200">
              <span class="material-symbols-outlined">dashboard</span>
              <span class="font-label-bold text-label-bold">Dashboard</span>
            </a>
            <a routerLink="/admin/claims" routerLinkActive="bg-surface-container-low text-primary font-bold border-r-4 border-primary" class="text-outline hover:text-primary hover:bg-surface-container-low flex items-center gap-3 px-4 py-3 transition-colors duration-200">
              <span class="material-symbols-outlined">description</span>
              <span class="font-label-bold text-label-bold">Claims</span>
            </a>
            <a routerLink="/admin/policies" routerLinkActive="bg-surface-container-low text-primary font-bold border-r-4 border-primary" class="text-outline hover:text-primary hover:bg-surface-container-low flex items-center gap-3 px-4 py-3 transition-colors duration-200">
              <span class="material-symbols-outlined">policy</span>
              <span class="font-label-bold text-label-bold">All Policies</span>
            </a>
            <a routerLink="/admin/policy-types" routerLinkActive="bg-surface-container-low text-primary font-bold border-r-4 border-primary" class="text-outline hover:text-primary hover:bg-surface-container-low flex items-center gap-3 px-4 py-3 transition-colors duration-200">
              <span class="material-symbols-outlined">category</span>
              <span class="font-label-bold text-label-bold">Policy Types</span>
            </a>
            <a routerLink="/admin/users" routerLinkActive="bg-surface-container-low text-primary font-bold border-r-4 border-primary" class="text-outline hover:text-primary hover:bg-surface-container-low flex items-center gap-3 px-4 py-3 transition-colors duration-200">
              <span class="material-symbols-outlined">group</span>
              <span class="font-label-bold text-label-bold">Users</span>
            </a>
          </ng-container>

          <div class="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
            <a [routerLink]="['/', authService.isCustomer() ? 'customer' : 'admin', 'profile']" routerLinkActive="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-r-4 border-blue-700 font-semibold" class="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 p-3 rounded-lg transition-all duration-150 ease-in-out hover:translate-x-1">
              <span class="material-symbols-outlined">account_circle</span> Profile
            </a>
            <button (click)="logout()" class="w-full text-slate-500 dark:text-slate-400 hover:bg-error-container hover:text-error flex items-center gap-3 p-3 rounded-lg transition-all duration-150 ease-in-out">
              <span class="material-symbols-outlined">logout</span> Logout
            </button>
          </div>
        </div>

        <div class="mt-auto px-4 pb-4" *ngIf="authService.isCustomer()">
          <button routerLink="/customer/claims/file" class="w-full bg-secondary-container text-on-secondary-container py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
            <span class="material-symbols-outlined">add</span> New Claim
          </button>
        </div>
      </nav>

      <!-- Main Content Canvas -->
      <div class="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <!-- Customer Top Navbar -->
        <header *ngIf="authService.isCustomer()" class="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-blue-700 dark:text-blue-400 font-manrope antialiased sticky top-0 z-40 border-b border-slate-100 dark:border-slate-800 shadow-sm h-16 w-full">
          <div class="max-w-full mx-auto h-full flex justify-between items-center px-6 md:px-8">
            <div class="flex items-center">
              <div class="text-xl font-extrabold tracking-tight text-blue-800 dark:text-blue-300">SmartSure</div>
            </div>
            <div class="flex items-center gap-4">
              <div [routerLink]="['/customer/profile']" class="flex items-center gap-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 p-1.5 rounded-xl transition-all border border-transparent hover:border-slate-200">
                <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-sm">
                  {{ getUserInitials() }}
                </div>
                <span class="text-primary font-bold text-sm hidden sm:block">{{ getFirstName() }}</span>
              </div>
            </div>
          </div>
        </header>

        <!-- Admin Top Navbar -->
        <header *ngIf="authService.isAdmin()" class="flex items-center justify-between px-6 h-16 bg-white shadow-sm sticky top-0 z-40 border-b border-slate-100">
          <div class="flex items-center gap-6">
            <h2 class="text-lg font-bold text-primary font-headline-md">Admin Console</h2>
          </div>
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer transition-colors border bg-blue-50 border-blue-100 hover:bg-blue-100">
              <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs">
                {{ getUserInitials() }}
              </div>
              <span class="font-semibold text-sm text-primary">{{ getFirstName() }}</span>
            </div>
          </div>
        </header>

        <main class="flex-1 p-6 md:p-8">
          <router-outlet></router-outlet>
        </main>

        <!-- Shared Footer -->
        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class MainLayout implements OnInit {
  authService = inject(AuthService);
  private router = inject(Router);
  ngOnInit() {
    if (this.authService.isAuthenticated()) {
      this.authService.getUserProfile().subscribe();
    }
  }

  logout() {
    this.authService.clearAuthData();
    this.router.navigate(['/login']);
  }

  getUserInitials(): string {
    if (this.authService.isAdmin()) return 'AD';
    const profile = this.authService.userProfile();
    if (!profile?.name) return '??';
    const names = profile.name.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return names[0].substring(0, 2).toUpperCase();
  }

  getFirstName(): string {
    if (this.authService.isAdmin()) return 'Admin';
    const profile = this.authService.userProfile();
    if (!profile?.name) return 'Customer';
    return profile.name.split(' ')[0];
  }
}
