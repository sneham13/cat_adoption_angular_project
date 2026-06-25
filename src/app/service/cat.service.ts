import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CatService {
  BASE_URL = `${environment.supabaseUrl}/rest/v1/cats`;

  constructor(private http: HttpClient) {}

  //supabase header requirements
  headers = new HttpHeaders({
    apikey: environment.supabaseKey,
    Authorization: `Bearer ${environment.supabaseKey}`,
    'Content-Type': 'application/json',
    Prefer: `return=representation`,
  });

  getAllCats() {
    return this.http.get(`${this.BASE_URL}?select=*`, { headers: this.headers });
  }

  getCatById(id: number) {
    return this.http.get(`${this.BASE_URL}?id=eq.${id}`, { headers: this.headers });
  }

  addCat(catObj: any) {
    return this.http.post(`${this.BASE_URL}`, catObj, {
      headers: this.headers,
    });
  }

  updateCat(id: number, catObj: any) {
    return this.http.patch(`${this.BASE_URL}?id=eq.${id}`, catObj, {
      headers: this.headers,
    });
  }

  deleteCat(id: number) {
    return this.http.delete(`${this.BASE_URL}?id=eq.${id}`, {
      headers: this.headers,
    });
  }
}
