import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PolicyService } from '../../../../core/services/policy.service';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-manage-policies',
  standalone: true,
  imports: [CommonModule, FormsModule, PaginationComponent],
  templateUrl: './manage-policies.html',
  styleUrl: './manage-policies.css'
})
export class ManagePolicies implements OnInit {
  policyTypes: any[] = [];
  loading = true;
  showForm = false;
  editingId: number | null = null;
  form = { name: '', description: '', basePremium: 0, durationInMonths: 0 };
  showActionsMenu: number | null = null;
  currentPage = 1;
  itemsPerPage = 10;
  
  showDeleteModal = false;
  policyToDelete: any = null;

  private policyService = inject(PolicyService);

  ngOnInit() { this.loadPolicies(); }

  loadPolicies(isSilent: boolean = false) {
    if (!isSilent) this.loading = true;
    this.policyService.getAllPolicyTypes().subscribe({
      next: (data) => {
        this.policyTypes = [...data];
        this.loading = false;
      },
      error: (err) => {
        console.error('Fetch failed', err);
        this.loading = false;
      }
    });
  }

  get paginatedPolicyTypes() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.policyTypes.slice(startIndex, startIndex + this.itemsPerPage);
  }

  onPageChange(page: number) {
    this.currentPage = page;
  }

  openCreateForm() {
    this.editingId = null;
    this.resetForm();
    this.showForm = true;
    this.showActionsMenu = null;
  }

  savePolicyType() {
    const obs = this.editingId
      ? this.policyService.updatePolicyType(this.editingId, this.form)
      : this.policyService.createPolicyType(this.form);
    obs.subscribe({
      next: () => { 
        this.showForm = false; 
        this.editingId = null; 
        this.resetForm(); 
        this.loadPolicies(true);
      },
      error: (err: any) => alert(err.error?.message || 'Error saving policy type')
    });
  }

  editPolicy(p: any) {
    this.editingId = p.id;
    this.form = { name: p.name, description: p.description, basePremium: p.basePremium, durationInMonths: p.durationInMonths };
    this.showForm = true;
    this.showActionsMenu = null;
  }

  openDeleteModal(p: any) {
    this.policyToDelete = p;
    this.showDeleteModal = true;
    this.showActionsMenu = null;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.policyToDelete = null;
  }

  confirmDelete() {
    if (!this.policyToDelete) return;
    
    this.loading = true; 
    this.policyService.deletePolicyType(this.policyToDelete.id).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadPolicies(true);
      },
      error: (err) => {
        console.error('Delete failed', err);
        alert('Failed to delete policy type. It may be in use by active policies.');
        this.loading = false;
        this.closeDeleteModal();
      }
    });
  }

  toggleActions(id: number) {
    this.showActionsMenu = this.showActionsMenu === id ? null : id;
  }

  cancelForm() {
    this.showForm = false;
    this.editingId = null;
    this.resetForm();
  }

  formatCurrency(amount: number): string {
    if (!amount) return '₹0';
    return '₹' + amount.toLocaleString('en-IN');
  }

  resetForm() { this.form = { name: '', description: '', basePremium: 0, durationInMonths: 0 }; }
}
