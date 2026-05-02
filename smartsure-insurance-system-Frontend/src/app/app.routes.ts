import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

import { Landing } from './features/landing/landing/landing';
import { Login } from './features/auth/components/login/login';
import { Register } from './features/auth/components/register/register';

import { MainLayout } from './layout/main-layout/main-layout';

import { Dashboard as CustomerDashboard } from './features/customer/dashboard/dashboard';
import { BrowsePolicies } from './features/customer/policies/browse-policies/browse-policies';
import { MyPolicies } from './features/customer/policies/my-policies/my-policies';
import { PolicyDetail } from './features/customer/policies/policy-detail/policy-detail';
import { FileClaim } from './features/customer/claims/file-claim/file-claim';
import { MyClaims } from './features/customer/claims/my-claims/my-claims';
import { ClaimStatus } from './features/customer/claims/claim-status/claim-status';

import { AdminDashboard } from './features/admin/dashboard/admin-dashboard/admin-dashboard';
import { AllPolicies } from './features/admin/policy-management/all-policies/all-policies';
import { ManagePolicies } from './features/admin/policy-management/manage-policies/manage-policies';
import { ReviewClaims } from './features/admin/claims-review/review-claims/review-claims';
import { ClaimReviewDetail } from './features/admin/claims-review/claim-review-detail/claim-review-detail';
import { UserManagement } from './features/admin/user-management/user-management/user-management';
import { Reports } from './features/admin/reports/reports/reports';

import { Profile } from './shared/components/profile/profile';
import { NotFound } from './shared/components/not-found/not-found';
import { Unauthorized } from './shared/components/unauthorized/unauthorized';

export const routes: Routes = [
  // Public Routes
  { path: '', component: Landing },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'unauthorized', component: Unauthorized },

  // Customer Routes protected by authGuard and role CUSTOMER
  {
    path: 'customer',
    component: MainLayout,
    canActivate: [authGuard],
    data: { role: 'CUSTOMER' },
    children: [
      { path: 'dashboard', component: CustomerDashboard },
      { path: 'policies/browse', component: BrowsePolicies },
      { path: 'policies/my', component: MyPolicies },
      { path: 'policies/:id', component: PolicyDetail },
      { path: 'claims/file', component: FileClaim },
      { path: 'claims/my', component: MyClaims },
      { path: 'claims/:id', component: ClaimStatus },
      { path: 'profile', component: Profile },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Admin Routes protected by authGuard and role ADMIN
  {
    path: 'admin',
    component: MainLayout,
    canActivate: [authGuard],
    data: { role: 'ADMIN' },
    children: [
      { path: 'dashboard', component: AdminDashboard },
      { path: 'policies', component: AllPolicies },
      { path: 'policy-types', component: ManagePolicies },
      { path: 'claims', component: ReviewClaims },
      { path: 'claims/:id', component: ClaimReviewDetail },
      { path: 'users', component: UserManagement },
      { path: 'reports', component: Reports },
      { path: 'profile', component: Profile },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Fallback 404
  { path: '**', component: NotFound }
];

