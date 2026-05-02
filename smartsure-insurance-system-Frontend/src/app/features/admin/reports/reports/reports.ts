import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../../core/services/admin.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <h1 class="text-3xl font-bold text-on-surface">Reports</h1>
      @if (report) {
        <div class="bg-surface rounded-lg shadow-sm border border-outline/20 p-6">
          <h2 class="text-xl font-semibold text-primary mb-4">System Overview</h2>
          <table class="w-full text-left">
            <tbody>
              <tr class="border-b border-outline/10"><td class="py-3 font-medium">Total Claims</td><td class="py-3 text-right font-bold">{{ report.totalClaims }}</td></tr>
              <tr class="border-b border-outline/10"><td class="py-3 font-medium">Submitted</td><td class="py-3 text-right font-bold text-yellow-600">{{ report.submittedClaims }}</td></tr>
              <tr class="border-b border-outline/10"><td class="py-3 font-medium">Under Review</td><td class="py-3 text-right font-bold text-blue-600">{{ report.underReviewClaims }}</td></tr>
              <tr class="border-b border-outline/10"><td class="py-3 font-medium">Approved</td><td class="py-3 text-right font-bold text-green-600">{{ report.approvedClaims }}</td></tr>
              <tr class="border-b border-outline/10"><td class="py-3 font-medium">Rejected</td><td class="py-3 text-right font-bold text-error">{{ report.rejectedClaims }}</td></tr>
              <tr class="border-b border-outline/10"><td class="py-3 font-medium">Closed</td><td class="py-3 text-right font-bold">{{ report.closedClaims }}</td></tr>
              <tr><td class="py-3 font-medium">Active Policies</td><td class="py-3 text-right font-bold text-primary">{{ report.activePolicies }}</td></tr>
            </tbody>
          </table>
        </div>
      } @else {
        <p class="text-on-surface/70">Loading reports...</p>
      }
    </div>
  `
})
export class Reports implements OnInit {
  report: any = null;
  private adminService = inject(AdminService);

  ngOnInit() {
    this.adminService.getReports().subscribe({
      next: (data) => this.report = data,
      error: (err: any) => console.error(err)
    });
  }
}
