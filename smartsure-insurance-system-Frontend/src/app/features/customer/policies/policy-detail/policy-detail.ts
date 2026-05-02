import { Component, OnInit, inject, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PolicyService } from '../../../../core/services/policy.service';

@Component({
  selector: 'app-policy-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './policy-detail.html',
  styleUrl: './policy-detail.css'
})
export class PolicyDetail implements OnInit {
  id = input<string>();
  policy: any = null;
  loading = true;
  private policyService = inject(PolicyService);

  ngOnInit() {
    const rawId = this.id();
    if (rawId) {
      // Parse the numeric ID from the string (e.g. 'POL-0010' -> 10)
      let numericId: number;
      if (rawId.startsWith('POL-')) {
        numericId = parseInt(rawId.replace('POL-', ''), 10);
      } else {
        numericId = parseInt(rawId, 10);
      }

      if (!isNaN(numericId)) {
        this.policyService.getPolicyDetails(numericId).subscribe({
          next: (data) => {
            this.policy = this.mapPolicyDetailToUI(data, rawId);
            this.loading = false;
          },
          error: (err) => {
            console.error('Failed to load policy details', err);
            this.loading = false;
          }
        });
      } else {
        this.loading = false;
      }
    } else {
      this.loading = false;
    }
  }

  private mapPolicyDetailToUI(p: any, displayId: string): any {
    const nameLower = (p.policyTypeName || '').toLowerCase();
    let icon = 'shield';
    let benefits = [
      { name: 'Standard Coverage', desc: 'Comprehensive protection for your policy.', icon: 'verified' }
    ];

    if (nameLower.includes('auto')) {
      icon = 'directions_car';
      benefits = [
        { name: 'Collision Coverage', desc: 'Full coverage for accidental damages.', icon: 'car_crash' },
        { name: 'Liability Coverage', desc: 'Third-party damage and injury protection.', icon: 'shield' },
        { name: '24/7 Roadside Assistance', desc: 'Towing, jump-starts, and tire changes.', icon: 'rv_hookup' }
      ];
    } else if (nameLower.includes('home')) {
      icon = 'home';
      benefits = [
        { name: 'Dwelling Coverage', desc: 'Coverage for structural damages.', icon: 'house' },
        { name: 'Personal Property', desc: 'Protection for furniture and belongings.', icon: 'chair' },
        { name: 'Liability Protection', desc: 'Protection against legal claims.', icon: 'gavel' }
      ];
    } else if (nameLower.includes('life') || nameLower.includes('health')) {
      icon = nameLower.includes('health') ? 'medical_services' : 'favorite';
      benefits = [
        { name: 'Death/Health Benefit', desc: 'Financial security for your family.', icon: 'family_restroom' },
        { name: 'Critical Illness/Treatment', desc: 'Coverage for medical treatments.', icon: 'local_hospital' }
      ];
    } else if (nameLower.includes('travel')) {
      icon = 'flight_takeoff';
      benefits = [
        { name: 'Medical Emergencies', desc: 'Coverage during international travel.', icon: 'medical_services' },
        { name: 'Trip Cancellation', desc: 'Refunds for non-refundable expenses.', icon: 'event_busy' }
      ];
    } else if (nameLower.includes('pet')) {
      icon = 'pets';
      benefits = [
        { name: 'Veterinary Checkups', desc: 'Routine checkups and vaccinations.', icon: 'vaccines' },
        { name: 'Emergency Surgery', desc: 'Coverage for unexpected illnesses.', icon: 'healing' }
      ];
    }

    return {
      policyId: displayId,
      policyTypeName: p.policyTypeName,
      status: p.status, // This is directly from the backend, so it's consistent
      premium: p.premium,
      paymentFrequency: '/yr', // Assumed from policy length
      startDate: p.startDate,
      endDate: p.endDate,
      nextPayment: p.status === 'ACTIVE' ? p.endDate : 'N/A',
      icon: icon,
      benefits: benefits
    };
  }
}
