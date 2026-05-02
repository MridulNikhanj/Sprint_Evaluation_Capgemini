import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PolicyService } from '../../../../core/services/policy.service';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-all-policies',
  standalone: true,
  imports: [CommonModule, PaginationComponent],
  templateUrl: './all-policies.html',
  styleUrl: './all-policies.css'
})
export class AllPolicies implements OnInit {
  policies: any[] = [];
  loading = true;
  currentPage = 1;
  itemsPerPage = 10;

  private policyService = inject(PolicyService);

  ngOnInit() {
    this.loadPolicies();
  }

  loadPolicies() {
    this.policyService.getAllPurchasedPolicies().subscribe({
      next: (data) => {
        this.policies = data;
        this.currentPage = 1;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  get paginatedPolicies() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.policies.slice(startIndex, startIndex + this.itemsPerPage);
  }

  onPageChange(page: number) {
    this.currentPage = page;
  }

  formatCurrency(amount: number): string {
    if (!amount) return '₹0';
    return '₹' + amount.toLocaleString('en-IN');
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-700';
      case 'EXPIRED': return 'bg-slate-100 text-slate-600';
      case 'CANCELLED': return 'bg-red-100 text-red-700';
      case 'CREATED': return 'bg-blue-100 text-blue-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  }

  getStatusDotClass(status: string): string {
    switch (status) {
      case 'ACTIVE': return 'bg-green-600';
      case 'EXPIRED': return 'bg-slate-500';
      case 'CANCELLED': return 'bg-red-600';
      case 'CREATED': return 'bg-blue-600';
      default: return 'bg-slate-500';
    }
  }

  formatPolicyNumber(policyId: number): string {
    return 'POL-' + policyId.toString().padStart(4, '0');
  }
}
