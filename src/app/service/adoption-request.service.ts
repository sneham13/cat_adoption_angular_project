import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AdoptionRequestService {
  BASE_URL = `${environment.supabaseUrl}/rest/v1/adoption_requests`;

  // getAllRequests() — GET all rows
  // updateRequestStatus(id, status) — PATCH just the status field
  constructor(private http: HttpClient) {}

  headers = new HttpHeaders({
    apikey: environment.supabaseKey,
    Authorization: `Bearer ${environment.supabaseKey}`,
    'Content-Type': 'application/json',
    Prefer: `return=representation`,
  });

  getAllRequests() {
    return this.http.get(`${this.BASE_URL}?select=*`, {
      headers: this.headers,
    });
  }

  updateRequestStatus(id: number, status: string) {
    return this.http.patch(
      `${this.BASE_URL}?id=eq.${id}`,
      { message: status },
      {
        headers: this.headers,
      },
    );
  }
}
