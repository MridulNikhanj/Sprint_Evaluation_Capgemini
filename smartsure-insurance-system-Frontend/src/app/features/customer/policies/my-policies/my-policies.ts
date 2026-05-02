import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PolicyService } from '../../../../core/services/policy.service';
import { ClaimsService } from '../../../../core/services/claims.service';
import { SummaryStats } from '../../../../shared/components/summary-stats/summary-stats';

@Component({
  selector: 'app-my-policies',
  standalone: true,
  imports: [CommonModule, RouterLink, SummaryStats],
  templateUrl: './my-policies.html',
  styleUrl: './my-policies.css'
})
export class MyPolicies implements OnInit {
  policies: any[] = [];
  loading = true;
  private policyService = inject(PolicyService);
  private claimsService = inject(ClaimsService);

  // Seed data aligned with the Stitch UI reference and previous Indian data
  samplePolicies = [
    {
      policyId: 'POL-2023-8901A',
      policyTypeName: 'Auto Comprehensive',
      status: 'Active',
      endDate: 'Nov 15, 2024',
      icon: 'directions_car',
      colorClass: 'primary',
      isActive: true
    },
    {
      policyId: 'POL-2022-4432H',
      policyTypeName: 'Homeowners Standard',
      status: 'Active',
      endDate: 'Mar 02, 2025',
      icon: 'home',
      colorClass: 'primary',
      isActive: true
    },
    {
      policyId: 'POL-2021-1109L',
      policyTypeName: 'Term Life (20 Yr)',
      status: 'Active',
      endDate: 'Jul 20, 2041',
      icon: 'favorite',
      colorClass: 'primary',
      isActive: true
    },
    {
      policyId: 'POL-2019-0045R',
      policyTypeName: 'Renters Basic',
      status: 'Expired',
      endDate: 'Aug 10, 2022',
      icon: 'apartment',
      colorClass: 'on-surface-variant',
      isActive: false
    }
  ];

  // Stats
  totalActive = 0;
  totalClaims = 0;
  settledClaims = 0;

  ngOnInit() {
    this.policyService.getMyPolicies().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.policies = data.map(p => {
            const isActive = p.status === 'ACTIVE';
            return {
              policyId: 'POL-' + p.policyId.toString().padStart(4, '0'),
              policyTypeName: p.policyTypeName,
              status: p.status,
              endDate: p.endDate,
              icon: this.getIconForType(p.policyTypeName),
              colorClass: isActive ? 'primary' : 'on-surface-variant',
              isActive: isActive,
              originalId: p.policyId
            };
          });

          this.totalActive = this.policies.filter(p => p.isActive).length;
        } else {
          this.policies = [];
        }
        this.loading = false;
      },
      error: () => {
        this.policies = [];
        this.loading = false;
      }
    });

    this.claimsService.getMyClaims().subscribe({
      next: (claims) => {
        if (claims) {
          this.totalClaims = claims.length;
          this.settledClaims = claims.filter(c => c.status === 'APPROVED' || c.status === 'CLOSED').length;
        }
      },
      error: () => {
        console.error('Failed to load claims for stats');
      }
    });
  }

  private getIconForType(type: string): string {
    const t = type.toLowerCase();
    if (t.includes('auto')) return 'directions_car';
    if (t.includes('home')) return 'home';
    if (t.includes('life')) return 'favorite';
    if (t.includes('health')) return 'medical_services';
    if (t.includes('travel')) return 'flight_takeoff';
    if (t.includes('pet')) return 'pets';
    return 'shield';
  }
}
