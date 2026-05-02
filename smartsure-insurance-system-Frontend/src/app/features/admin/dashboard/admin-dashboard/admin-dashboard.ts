import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminService } from '../../../../core/services/admin.service';
import { AdminMetricsComponent } from '../../../../shared/components/admin-metrics/admin-metrics';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, AdminMetricsComponent],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {
  report: any = null;
  recentClaims: any[] = [];
  policyTypesList: any[] = [];

  private adminService = inject(AdminService);

  ngOnInit() {
    this.adminService.getReports().subscribe({
      next: (data: any) => {
        this.report = data;
        if (data.policyDistribution) {
          this.policyTypesList = Object.entries(data.policyDistribution)
            .map(([name, count]) => ({
              name,
              count: count as number
            }))
            .sort((a, b) => b.count - a.count);
        }
      },
      error: (err: any) => console.error('Failed to load reports:', err)
    });

    this.adminService.getAllClaims().subscribe({
      next: (data: any[]) => {
        this.recentClaims = data
          .sort((a: any, b: any) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )
          .slice(0, 3);
      },
      error: (err: any) => console.error('Failed to load claims:', err)
    });
  }
}
