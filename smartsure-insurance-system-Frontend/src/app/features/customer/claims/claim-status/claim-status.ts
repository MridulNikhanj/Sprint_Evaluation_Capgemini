import { Component, OnInit, inject, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClaimsService } from '../../../../core/services/claims.service';

@Component({
  selector: 'app-claim-status',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <h1 class="text-3xl font-bold text-on-surface">Claim Status</h1>
      @if (claim) {
        <div class="bg-surface rounded-lg shadow-sm border border-outline/20 p-6 space-y-3">
          <p><span class="font-semibold">Claim ID:</span> {{ claim.claimId }}</p>
          <p><span class="font-semibold">Policy ID:</span> {{ claim.policyId }}</p>
          <p><span class="font-semibold">Description:</span> {{ claim.description }}</p>
          <p><span class="font-semibold">Status:</span>
            <span class="font-bold"
              [class.text-yellow-600]="claim.status === 'SUBMITTED'"
              [class.text-blue-600]="claim.status === 'UNDER_REVIEW'"
              [class.text-green-600]="claim.status === 'APPROVED'"
              [class.text-error]="claim.status === 'REJECTED'">{{ claim.status }}</span>
          </p>
          <p><span class="font-semibold">Filed:</span> {{ claim.createdAt }}</p>
        </div>
      } @else {
        <p class="text-on-surface/70">Loading claim details...</p>
      }
    </div>
  `
})
export class ClaimStatus implements OnInit {
  id = input<string>();
  claim: any = null;
  private claimsService = inject(ClaimsService);

  ngOnInit() {
    const claimId = this.id();
    if (claimId) {
      this.claimsService.getClaimStatus(+claimId).subscribe({
        next: (data) => this.claim = data,
        error: (err: any) => console.error(err)
      });
    }
  }
}
