import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClaimsService } from '../../../../core/services/claims.service';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-claim-review-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './claim-review-detail.html',
  styleUrl: './claim-review-detail.css'
})
export class ClaimReviewDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private claimsService = inject(ClaimsService);

  claim: any;
  loading = true;
  error = '';
  processing = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  showToast = false;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadClaim(Number(id));
    }
  }

  loadClaim(id: number) {
    this.claimsService.getAdminClaimDetail(id).subscribe({
      next: (data) => {
        this.claim = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load claim details.';
        this.loading = false;
      }
    });
  }

  approveClaim() {
    if (!this.claim || this.processing) return;
    this.processing = true;
    this.claimsService.reviewClaim(this.claim.claimId, { status: 'APPROVED', remarks: 'Claim approved by admin.' }).subscribe({
      next: () => {
        this.showToastMessage('Claim has been approved successfully!', 'success');
        setTimeout(() => this.router.navigate(['/admin/claims']), 2000);
      },
      error: (err) => {
        this.showToastMessage('Failed to approve claim.', 'error');
        this.processing = false;
      }
    });
  }

  rejectClaim() {
    if (!this.claim || this.processing) return;
    this.processing = true;
    this.claimsService.reviewClaim(this.claim.claimId, { status: 'REJECTED', remarks: 'Claim rejected by admin.' }).subscribe({
      next: () => {
        this.showToastMessage('Claim has been rejected.', 'error');
        setTimeout(() => this.router.navigate(['/admin/claims']), 2000);
      },
      error: (err) => {
        this.showToastMessage('Failed to reject claim.', 'error');
        this.processing = false;
      }
    });
  }

  private showToastMessage(message: string, type: 'success' | 'error') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
  }

  getClaimIdDisplay(): string {
    if (!this.claim) return '';
    return `CLM-${this.claim.claimId}`;
  }

  getPolicyNumber(): string {
    if (!this.claim) return '';
    return `POL-00${this.claim.policyId}`;
  }

  getDocumentUrl(doc: any): string {
    if (!doc || !doc.filePath) return '';
    if (doc.filePath.startsWith('http://') || doc.filePath.startsWith('https://')) {
      return doc.filePath;
    }
    return `${environment.apiUrl}${doc.filePath}`;
  }

  getImages() {
    return this.claim?.documents?.filter((doc: any) => doc.contentType?.startsWith('image/')) || [];
  }

  getDocs() {
    return this.claim?.documents?.filter((doc: any) => !doc.contentType?.startsWith('image/')) || [];
  }
}
