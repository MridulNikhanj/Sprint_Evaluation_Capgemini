import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-metrics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-metrics.html'
})
export class AdminMetricsComponent {
  @Input() report: any;
}
