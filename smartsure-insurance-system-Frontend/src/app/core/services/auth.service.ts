import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'jwt_token';
  private roleKey = 'user_role';

  // Signals for reactive state
  public isAuthenticated = signal<boolean>(this.hasToken());
  public userRole = signal<string | null>(this.getRole());
  public userProfile = signal<any | null>(null);
  
  private http = inject(HttpClient);

  constructor() {}

  setAuthData(token: string, role: string) {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(this.tokenKey, token);
      localStorage.setItem(this.roleKey, role);
      this.isAuthenticated.set(true);
      this.userRole.set(role);
    }
  }

  clearAuthData() {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.roleKey);
      this.isAuthenticated.set(false);
      this.userRole.set(null);
    }
  }

  getToken(): string | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }

  getRole(): string | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem(this.roleKey);
    }
    return null;
  }

  hasToken(): boolean {
    return !!this.getToken();
  }

  isCustomer(): boolean {
    return this.getRole() === 'CUSTOMER';
  }

  isAdmin(): boolean {
    return this.getRole() === 'ADMIN';
  }

  getUserProfile() {
    return this.http.get<any>(`${environment.apiUrl}/api/auth/me`).pipe(
      tap(profile => this.userProfile.set(profile))
    );
  }

  updateUserProfile(profileData: any) {
    return this.http.put<any>(`${environment.apiUrl}/api/auth/me`, profileData).pipe(
      tap(profile => this.userProfile.set(profile))
    );
  }
}
