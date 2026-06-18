import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

const BASE = 'https://dummyjson.com/posts';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any>(BASE);
  }

  getById(id: number) {
    return this.http.get<any>(`${BASE}/${id}`);
  }

  add(post: any) {
    return this.http.post<any>(`${BASE}/add`, post);
  }

  update(id: number, post: any) {
    return this.http.put<any>(`${BASE}/${id}`, post);
  }

  delete(id: number) {
    return this.http.delete<any>(`${BASE}/${id}`);
  }
}
