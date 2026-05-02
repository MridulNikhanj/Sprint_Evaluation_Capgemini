import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClaimsService } from '../../../../core/services/claims.service';
import { PolicyService } from '../../../../core/services/policy.service';

@Component({
  selector: 'app-file-claim',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './file-claim.html',
  styleUrl: './file-claim.css'
})
export class FileClaim implements OnInit {
  policyId: number | null = null;
  incidentType = '';
  severity = '';
  date = '';
  time = '';
  location = '';
  description = '';
  injuries = '';
  propertyDamage = '';
  estimatedAmount: number | null = null;
  policeReportNumber = '';

  selectedFile: File | null = null;
  isLoading = false;
  errorMessage = '';
  showSuccessToast = false;
  successMessage = '';

  policies: any[] = [];

  private claimsService = inject(ClaimsService);
  private policyService = inject(PolicyService);
  private router = inject(Router);

  ngOnInit() {
    this.loadMyPolicies();
  }

  loadMyPolicies() {
    this.policyService.getMyPolicies().subscribe({
      next: (data) => {
        this.policies = data.map(p => ({
          ...p,
          displayId: 'POL-' + p.policyId.toString().padStart(4, '0')
        }));
      },
      error: () => this.errorMessage = 'Failed to load your policies.'
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      this.errorMessage = 'Only JPG, JPEG, PNG and PDF files are allowed.';
      this.selectedFile = null;
      event.target.value = '';
      return;
    }
    this.errorMessage = '';
    this.selectedFile = file;
  }

  onSubmit() {
    if (!this.description || !this.incidentType || !this.date || !this.policyId) {
      this.errorMessage = 'Please fill out all required fields (Policy, Type, Date, Description).';
      return;
    }
    this.isLoading = true;
    this.errorMessage = '';
    
    // Combine date and time
    const incidentDateTime = this.time ? `${this.date}T${this.time}:00` : `${this.date}T12:00:00`;

    if (this.selectedFile) {
      this.claimsService.uploadDocumentToBackend(this.selectedFile).subscribe({
        next: (res: any) => {
          this.submitClaim([res.documentId], incidentDateTime); // DocumentUploadResponse returns 'documentId'
        },
        error: (err: any) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Failed to upload document';
        }
      });
    } else {
      this.submitClaim([], incidentDateTime);
    }
  }

  private submitClaim(documentIds: number[], incidentDate: string) {
    this.claimsService.initiateClaim({
      policyId: this.policyId,
      description: this.description,
      location: this.location,
      incidentDate: incidentDate,
      estimatedAmount: this.estimatedAmount,
      policeReportNumber: this.policeReportNumber,
      injuries: this.injuries,
      propertyDamage: this.propertyDamage,
      documentIds: documentIds
    }).subscribe({
      next: () => {
        this.isLoading = false;
        this.showSuccessToast = true;
        setTimeout(() => {
          this.showSuccessToast = false;
          this.router.navigate(['/customer/claims/my']);
        }, 2000);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Failed to submit claim';
      }
    });
  }
}
