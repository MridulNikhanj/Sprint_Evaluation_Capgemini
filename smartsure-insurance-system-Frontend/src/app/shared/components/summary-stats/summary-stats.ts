import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-summary-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary-stats.html'
})
export class SummaryStats {
  @Input() totalActive: number = 0;
  @Input() totalClaims: number = 0;
  @Input() settledClaims: number = 0;
}
