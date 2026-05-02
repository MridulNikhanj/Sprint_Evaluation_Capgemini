import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PolicyService } from '../../../../core/services/policy.service';

@Component({
  selector: 'app-browse-policies',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './browse-policies.html',
  styleUrl: './browse-policies.css'
})
export class BrowsePolicies implements OnInit {
  policies: any[] = [];
  filteredPolicies: any[] = [];
  loading = true;
  purchasing = false;
  selectedPolicy: any = null;
  showToast = false;
  private policyService = inject(PolicyService);

  categories: string[] = ['Auto Insurance', 'Home & Property', 'Life & Health', 'Travel', 'Other'];
  selectedCategories: Set<string> = new Set(['Auto Insurance', 'Home & Property', 'Life & Health', 'Travel', 'Other']);
  maxPrice: number = 25000;
  selectedCoverageLevel: string | null = null;

  samplePolicies = [
    {
      id: 'AUT-001',
      category: 'Auto Insurance',
      name: 'Comprehensive Auto',
      description: 'Full protection for your vehicle, including collision, comprehensive, and liability coverage.',
      icon: 'directions_car',
      colorClass: 'primary',
      features: [
        { name: 'Collision', included: true },
        { name: 'Liability (₹25,00,000)', included: true },
        { name: 'Roadside', included: true },
        { name: 'Rental Car', included: false }
      ],
      price: 8500,
      coverageLevel: 'Comprehensive'
    },
    {
      id: 'HOM-001',
      category: 'Home & Property',
      name: 'Premium Homeowners',
      description: 'Extensive coverage for your property, personal belongings, and liability protection.',
      icon: 'home',
      colorClass: 'secondary',
      features: [
        { name: 'Dwelling (₹50,00,000)', included: true },
        { name: 'Personal Prop.', included: true },
        { name: 'Liability (₹30,00,000)', included: true },
        { name: 'Loss of Use', included: true }
      ],
      price: 12000,
      coverageLevel: 'Premium'
    },
    {
      id: 'LIF-001',
      category: 'Life & Health',
      name: 'Term Life Basic',
      description: 'Affordable peace of mind for your loved ones with flexible term lengths.',
      icon: 'shield_person',
      colorClass: 'primary',
      features: [
        { name: 'Death Benefit', included: true },
        { name: '10-30 Yrs', included: true },
        { name: 'Fixed Premium', included: true },
        { name: 'Cash Value', included: false }
      ],
      price: 3500,
      coverageLevel: 'Basic'
    },
    {
      id: 'TRV-001',
      category: 'Travel',
      name: 'Global Travel Standard',
      description: 'Coverage for medical emergencies, trip cancellations, and lost luggage worldwide.',
      icon: 'flight_takeoff',
      colorClass: 'tertiary',
      features: [
        { name: 'Medical (₹10,00,000)', included: true },
        { name: 'Trip Cancellation', included: true },
        { name: 'Lost Luggage', included: true },
        { name: 'Flight Delay', included: false }
      ],
      price: 1500,
      coverageLevel: 'Standard'
    }
  ];

  ngOnInit() {
    this.policyService.getAvailablePolicies().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.policies = data.map((pt: any) => this.mapPolicyTypeToUI(pt));
        } else {
          this.policies = [...this.samplePolicies];
        }
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.policies = [...this.samplePolicies];
        this.applyFilters();
        this.loading = false;
      }
    });
  }

  private mapPolicyTypeToUI(pt: any): any {
    const nameLower = pt.name.toLowerCase();
    let category = 'Other';
    let icon = 'shield';
    let colorClass = 'primary';
    let coverageLevel = 'Standard';

    if (nameLower.includes('auto')) {
      category = 'Auto Insurance';
      icon = 'directions_car';
      coverageLevel = pt.basePremium > 5000 ? 'Comprehensive' : 'Basic';
    } else if (nameLower.includes('home')) {
      category = 'Home & Property';
      icon = 'home';
      colorClass = 'secondary';
      coverageLevel = pt.basePremium > 10000 ? 'Premium' : 'Standard';
    } else if (nameLower.includes('life') || nameLower.includes('health')) {
      category = 'Life & Health';
      icon = nameLower.includes('health') ? 'medical_services' : 'shield_person';
      coverageLevel = pt.basePremium > 15000 ? 'Premium' : 'Basic';
    } else if (nameLower.includes('travel')) {
      category = 'Travel';
      icon = 'flight_takeoff';
      colorClass = 'tertiary';
    } else if (nameLower.includes('pet')) {
      category = 'Life & Health';
      icon = 'pets';
    } else {
      category = 'Other';
      icon = 'policy';
      colorClass = 'primary';
    }

    return {
      id: pt.id,
      category: category,
      name: pt.name + ' Plan',
      description: pt.description,
      icon: icon,
      colorClass: colorClass,
      features: [
        { name: 'Duration: ' + pt.durationInMonths + ' months', included: true },
        { name: 'Base Premium: ₹' + pt.basePremium, included: true },
        { name: 'Full Coverage', included: true }
      ],
      price: pt.basePremium,
      coverageLevel: coverageLevel
    };
  }

  toggleCategory(category: string) {
    if (this.selectedCategories.has(category)) {
      this.selectedCategories.delete(category);
    } else {
      this.selectedCategories.add(category);
    }
    this.applyFilters();
  }

  isAllSelected(): boolean {
    return this.categories.every(cat => this.selectedCategories.has(cat));
  }

  toggleAll(event: any) {
    const checked = event.target.checked;
    if (checked) {
      this.categories.forEach(cat => this.selectedCategories.add(cat));
    } else {
      this.selectedCategories.clear();
    }
    this.applyFilters();
  }

  updateMaxPrice(event: any) {
    this.maxPrice = event.target.value;
    this.applyFilters();
  }

  setCoverageLevel(level: string) {
    if (this.selectedCoverageLevel === level) {
      this.selectedCoverageLevel = null;
    } else {
      this.selectedCoverageLevel = level;
    }
    this.applyFilters();
  }

  resetFilters() {
    this.selectedCategories = new Set(['Auto Insurance', 'Home & Property', 'Life & Health', 'Travel', 'Other']);
    this.maxPrice = 25000;
    this.selectedCoverageLevel = null;
    this.applyFilters();
  }

  applyFilters() {
    this.filteredPolicies = this.policies.filter(policy => {
      const categoryMatch = this.selectedCategories.size === 0 || this.selectedCategories.has(policy.category);
      const priceMatch = policy.price <= this.maxPrice;
      const coverageMatch = !this.selectedCoverageLevel || policy.coverageLevel === this.selectedCoverageLevel;
      return categoryMatch && priceMatch && coverageMatch;
    });
  }

  openPurchaseModal(policy: any) {
    this.selectedPolicy = policy;
  }

  closePurchaseModal() {
    this.selectedPolicy = null;
  }

  confirmPurchase() {
    if (!this.selectedPolicy) return;
    
    this.purchasing = true;
    this.policyService.purchasePolicy({ policyTypeId: this.selectedPolicy.id }).subscribe({
      next: (res) => {
        this.purchasing = false;
        this.selectedPolicy = null;
        this.showToast = true;
        setTimeout(() => {
          this.showToast = false;
        }, 2000);
      },
      error: (err) => {
        console.error('Purchase failed', err);
        alert('Failed to purchase policy. Please try again.');
        this.purchasing = false;
      }
    });
  }
}
