import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, UserInfo } from '../../../../core/services/user.service';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, PaginationComponent],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css'
})
export class UserManagement implements OnInit {
  users: UserInfo[] = [];
  loading = true;
  currentPage = 1;
  itemsPerPage = 10;

  private userService = inject(UserService);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.currentPage = 1;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  get paginatedUsers() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.users.slice(startIndex, startIndex + this.itemsPerPage);
  }

  onPageChange(page: number) {
    this.currentPage = page;
  }

  getInitials(name: string): string {
    if (!name) return '??';
    const parts = name.split(' ');
    return parts.map(p => p.charAt(0).toUpperCase()).join('').substring(0, 2);
  }

  getAvatarBgClass(role: string): string {
    return role === 'ADMIN' ? 'bg-primary-fixed text-primary' : 'bg-secondary-fixed text-secondary';
  }

  getRoleBadgeClass(role: string): string {
    return role === 'ADMIN'
      ? 'bg-blue-100 text-blue-700 border-blue-200'
      : 'bg-slate-100 text-slate-600 border-slate-200';
  }
}
