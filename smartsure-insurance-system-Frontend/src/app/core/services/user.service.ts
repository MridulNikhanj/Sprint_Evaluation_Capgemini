import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface UserInfo {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/auth`;

  getAllUsers(): Observable<UserInfo[]> {
    return this.http.get<UserInfo[]>(`${this.apiUrl}/admin/users`);
  }
}
