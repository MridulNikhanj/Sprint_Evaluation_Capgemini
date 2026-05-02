import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClaimsService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/claims`;
  private adminApiUrl = `${environment.apiUrl}/api/admin/claims`;

  uploadDocumentToBackend(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.apiUrl}/upload`, formData);
  }

  initiateClaim(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/initiate`, data);
  }

  getClaimStatus(claimId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/status/${claimId}`);
  }

  getMyClaims(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/my`);
  }

  reviewClaim(claimId: number, data: { status: string, remarks: string }): Observable<any> {
    return this.http.put(`${this.adminApiUrl}/${claimId}/review`, data);
  }

  getAllClaims(): Observable<any[]> {
    return this.http.get<any[]>(this.adminApiUrl);
  }

  getAdminClaimDetail(claimId: number): Observable<any> {
    return this.http.get<any>(`${this.adminApiUrl}/${claimId}`);
  }
}
