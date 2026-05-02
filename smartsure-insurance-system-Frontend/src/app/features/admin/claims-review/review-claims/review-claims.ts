import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ClaimsService } from '../../../../core/services/claims.service';
import { AdminService } from '../../../../core/services/admin.service';
import { AdminMetricsComponent } from '../../../../shared/components/admin-metrics/admin-metrics';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-review-claims',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, AdminMetricsComponent, PaginationComponent],
  templateUrl: './review-claims.html',
  styleUrl: './review-claims.css'
})
export class ReviewClaims implements OnInit {
  claims: any[] = [];
  filteredClaims: any[] = [];
  loading = true;
  report: any = null;
  activeFilter = 'ALL';
  currentPage = 1;
  itemsPerPage = 10;

  private claimsService = inject(ClaimsService);
  private adminService = inject(AdminService);

  ngOnInit() {
    this.loadClaims();
    this.loadReport();
  }

  loadReport() {
    this.adminService.getReports().subscribe({
      next: (data) => this.report = data,
      error: (err: any) => console.error(err)
    });
  }

  loadClaims() {
    this.claimsService.getAllClaims().subscribe({
      next: (data) => {
        this.claims = data.map((c: any) => ({ ...c, _remarks: '' }));
        this.applyFilter(this.activeFilter);
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  applyFilter(status: string) {
    this.activeFilter = status;
    this.currentPage = 1; // Reset to first page on filter change
    if (status === 'ALL') {
      this.filteredClaims = [...this.claims];
    } else if (status === 'UNDER_REVIEW') {
      // Merge SUBMITTED and UNDER_REVIEW into one filter
      this.filteredClaims = this.claims.filter(c => c.status === 'UNDER_REVIEW' || c.status === 'SUBMITTED');
    } else {
      this.filteredClaims = this.claims.filter(c => c.status === status);
    }
  }

  get paginatedClaims() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredClaims.slice(startIndex, startIndex + this.itemsPerPage);
  }

  onPageChange(page: number) {
    this.currentPage = page;
  }

  getStatusCount(status: string): number {
    if (status === 'ALL') return this.claims.length;
    if (status === 'UNDER_REVIEW') {
      return this.claims.filter(c => c.status === 'UNDER_REVIEW' || c.status === 'SUBMITTED').length;
    }
    return this.claims.filter(c => c.status === status).length;
  }

  getInitials(name: string): string {
    if (!name) return '??';
    const parts = name.split(' ');
    return parts.map(p => p.charAt(0).toUpperCase()).join('').substring(0, 2);
  }
}
