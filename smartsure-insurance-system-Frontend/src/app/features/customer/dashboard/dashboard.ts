import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PolicyService } from '../../../core/services/policy.service';
import { ClaimsService } from '../../../core/services/claims.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SummaryStats } from '../../../shared/components/summary-stats/summary-stats';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, SummaryStats],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  policies: any[] = [];
  claims: any[] = [];
  
  // Stats for reusable component
  totalActive = 0;
  totalClaims = 0;
  settledClaims = 0;

  private policyService = inject(PolicyService);
  private claimsService = inject(ClaimsService);
  public authService = inject(AuthService);

  ngOnInit() {
    this.authService.getUserProfile().subscribe();

    this.policyService.getMyPolicies().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.policies = data.map((p: any) => ({
            id: '#POL-' + p.policyId.toString().padStart(4, '0'),
            originalId: p.policyId,
            policyTypeName: p.policyTypeName,
            status: p.status,
            premium: p.premium,
            icon: p.policyTypeName?.toLowerCase().includes('auto') ? 'directions_car' : 
                  p.policyTypeName?.toLowerCase().includes('home') ? 'home' : 'shield'
          }));
          this.totalActive = this.policies.filter(p => p.status === 'ACTIVE').length;
        }
      },
      error: (err) => console.error('Error fetching policies', err)
    });

    this.claimsService.getMyClaims().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.totalClaims = data.length;
          this.settledClaims = data.filter((c: any) => c.status === 'APPROVED' || c.status === 'CLOSED').length;
          
          this.claims = data.map((c: any) => {
            let statusDisplay = c.status;
            if (c.status === 'UNDER_REVIEW') statusDisplay = 'Under Review';
            else if (c.status === 'SUBMITTED') statusDisplay = 'Submitted';
            else if (c.status === 'APPROVED') statusDisplay = 'Approved';
            else if (c.status === 'REJECTED') statusDisplay = 'Rejected';
            
            return {
              id: c.claimId,
              description: c.description,
              status: statusDisplay,
              statusRaw: c.status,
              amount: c.estimatedAmount || 0
            };
          });
        }
      },
      error: (err) => console.error('Error fetching claims', err)
    });
  }

  getInitials(): string {
    const profile = this.authService.userProfile();
    if (!profile?.name) return '??';
    const names = profile.name.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return names[0].substring(0, 2).toUpperCase();
  }

  getFirstName(): string {
    const profile = this.authService.userProfile();
    if (!profile?.name) return 'Guest';
    return profile.name.split(' ')[0];
  }

  // Legacy methods kept if needed by other templates, though we might remove them
  getActivePoliciesCount(): number {
    return this.totalActive;
  }

  getExpiredPoliciesCount(): number {
    return this.policies.filter(p => p.status === 'EXPIRED').length;
  }

  getOpenClaimsCount(): number {
    return this.claims.filter(c => c.statusRaw === 'SUBMITTED' || c.statusRaw === 'UNDER_REVIEW').length;
  }
}
