import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClaimsService } from '../../../../core/services/claims.service';
import { PolicyService } from '../../../../core/services/policy.service';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-my-claims',
  standalone: true,
  imports: [CommonModule, RouterLink, PaginationComponent],
  templateUrl: './my-claims.html',
  styleUrl: './my-claims.css'
})
export class MyClaims implements OnInit {
  // Stats
  totalClaims = 0;
  underReview = 0;
  settledClaims = 0;
  submitted = 0;
  rejected = 0;

  claims: any[] = [];
  filteredClaims: any[] = [];
  currentFilter: string = 'ALL';
  currentPage = 1;
  itemsPerPage = 10;
  loading = true;
  
  private claimsService = inject(ClaimsService);
  private policyService = inject(PolicyService);

  ngOnInit() {
    this.policyService.getMyPolicies().subscribe({
      next: (policies) => {
        const policyMap = new Map();
        policies.forEach((p: any) => policyMap.set(p.policyId, p.policyTypeName));
        
        this.claimsService.getMyClaims().subscribe({
          next: (data) => {
            if (data && data.length > 0) {
              this.claims = data.map((c: any) => this.mapClaimToUI(c, policyMap));
              this.filteredClaims = this.claims;
              
              this.totalClaims = this.claims.length;
              this.underReview = this.claims.filter(c => c.statusRaw === 'UNDER_REVIEW').length;
              this.settledClaims = this.claims.filter(c => c.statusRaw === 'APPROVED' || c.statusRaw === 'CLOSED').length;
              this.submitted = this.claims.filter(c => c.statusRaw === 'SUBMITTED').length;
              this.rejected = this.claims.filter(c => c.statusRaw === 'REJECTED').length;
            }
            this.loading = false;
          },
          error: () => {
            this.loading = false;
          }
        });
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  setFilter(status: string) {
    this.currentFilter = status;
    this.currentPage = 1;
    if (status === 'ALL') {
      this.filteredClaims = this.claims;
    } else if (status === 'APPROVED_CLOSED') {
      this.filteredClaims = this.claims.filter(c => c.statusRaw === 'APPROVED' || c.statusRaw === 'CLOSED');
    } else {
      this.filteredClaims = this.claims.filter(c => c.statusRaw === status);
    }
  }

  get paginatedClaims() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredClaims.slice(startIndex, startIndex + this.itemsPerPage);
  }

  onPageChange(page: number) {
    this.currentPage = page;
  }

  private mapClaimToUI(c: any, policyMap: Map<number, string>): any {
    let icon = 'assignment';
    
    // Get actual policy type from map instead of using description
    let policyType = policyMap.get(c.policyId) || 'Insurance';
    let type = policyType + ' Claim';
    
    // Attempt to guess icon from policy type
    const typeLower = policyType.toLowerCase();
    if (typeLower.includes('auto') || typeLower.includes('car')) {
      icon = 'directions_car';
    } else if (typeLower.includes('home')) {
      icon = 'home';
    } else if (typeLower.includes('health') || typeLower.includes('medical')) {
      icon = 'medical_services';
    } else if (typeLower.includes('pet')) {
      icon = 'pets';
    } else if (typeLower.includes('travel')) {
      icon = 'flight';
    } else if (typeLower.includes('life')) {
      icon = 'favorite';
    }

    let statusDisplay = c.status;
    let statusTheme = { bg: 'bg-gray-100', text: 'text-gray-800', dot: 'bg-gray-500' };

    switch (c.status) {
      case 'SUBMITTED':
        statusDisplay = 'Submitted';
        statusTheme = { bg: 'bg-blue-100', text: 'text-blue-800', dot: 'bg-blue-500' };
        break;
      case 'UNDER_REVIEW':
        statusDisplay = 'Under Review';
        statusTheme = { bg: 'bg-orange-100', text: 'text-orange-800', dot: 'bg-orange-500' };
        break;
      case 'APPROVED':
        statusDisplay = 'Approved';
        statusTheme = { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-500' };
        break;
      case 'CLOSED':
        statusDisplay = 'Closed';
        statusTheme = { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-500' };
        break;
      case 'REJECTED':
        statusDisplay = 'Rejected';
        statusTheme = { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-500' };
        break;
    }

    // Format Date from "2026-04-10T10:00:00" to "Apr 10, 2026"
    let formattedDate = c.incidentDate || c.createdAt || '';
    if (formattedDate && formattedDate.length >= 10) {
      const d = new Date(formattedDate);
      if (!isNaN(d.getTime())) {
        formattedDate = d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
      }
    }

    return {
      id: 'CLM-' + c.claimId.toString().padStart(4, '0'),
      originalId: c.claimId,
      type: type,
      date: formattedDate,
      status: statusDisplay,
      statusRaw: c.status,
      icon: icon,
      statusTheme: statusTheme
    };
  }
}
