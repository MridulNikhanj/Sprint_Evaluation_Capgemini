import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  authService = inject(AuthService);
  
  isEditing = false;
  loading = false;

  userProfile: any = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: ''
  };

  ngOnInit() {
    this.fetchProfile();
  }

  fetchProfile() {
    this.authService.getUserProfile().subscribe({
      next: (profile) => {
        const nameParts = profile.name ? profile.name.split(' ') : [''];
        this.userProfile.firstName = nameParts[0] || '';
        this.userProfile.lastName = nameParts.slice(1).join(' ') || '';
        this.userProfile.email = profile.email || '';
        this.userProfile.phone = profile.phone || '';
        this.userProfile.address = profile.address || '';
      },
      error: (err) => console.error('Error fetching profile', err)
    });
  }

  toggleEdit() {
    if (this.isEditing) {
      this.saveChanges();
    } else {
      this.isEditing = true;
    }
  }

  saveChanges() {
    this.loading = true;
    const profileData = {
      name: `${this.userProfile.firstName} ${this.userProfile.lastName}`.trim(),
      email: this.userProfile.email,
      phone: this.userProfile.phone,
      address: this.userProfile.address
    };

    this.authService.updateUserProfile(profileData).subscribe({
      next: (updatedProfile) => {
        this.isEditing = false;
        this.loading = false;
        // Update local state just in case, though fetchProfile would also work
        const nameParts = updatedProfile.name ? updatedProfile.name.split(' ') : [''];
        this.userProfile.firstName = nameParts[0] || '';
        this.userProfile.lastName = nameParts.slice(1).join(' ') || '';
        this.userProfile.email = updatedProfile.email || '';
        this.userProfile.phone = updatedProfile.phone || '';
        this.userProfile.address = updatedProfile.address || '';
      },
      error: (err) => {
        console.error('Error updating profile', err);
        this.loading = false;
        alert('Failed to update profile. Please try again.');
      }
    });
  }
}
