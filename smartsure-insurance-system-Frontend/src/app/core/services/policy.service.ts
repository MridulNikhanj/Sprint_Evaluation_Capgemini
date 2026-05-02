import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PolicyService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/policies`;
  private adminApiUrl = `${environment.apiUrl}/api/admin/policies`;

  purchasePolicy(data: { policyTypeId: number }): Observable<any> {
    return this.http.post(`${this.apiUrl}/purchase`, data);
  }

  getPolicyDetails(policyId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${policyId}`);
  }

  getMyPolicies(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/my`);
  }

  getAvailablePolicies(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/types`);
  }

  getAllPolicyTypes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.adminApiUrl}?t=${Date.now()}`);
  }

  createPolicyType(data: any): Observable<any> {
    return this.http.post(this.adminApiUrl, data);
  }

  updatePolicyType(id: number, data: any): Observable<any> {
    return this.http.put(`${this.adminApiUrl}/${id}`, data);
  }

  deletePolicyType(id: number): Observable<string> {
    return this.http.delete(`${this.adminApiUrl}/${id}`, { responseType: 'text' });
  }

  getAllPurchasedPolicies(): Observable<any[]> {
    return this.http.get<any[]>(`${this.adminApiUrl}/all`);
  }
}
