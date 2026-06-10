import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Medecin {
  id?: number;
  nom: string;
  prenom: string;
  specialite: string;
}

@Injectable({ providedIn: 'root' })
export class MedecinService {
  private apiUrl = 'http://127.0.0.1:8000/api/medecins';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  getAll(): Observable<Medecin[]> {
    return this.http.get<Medecin[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  create(medecin: Medecin): Observable<Medecin> {
    return this.http.post<Medecin>(this.apiUrl, medecin, { headers: this.getHeaders() });
  }

  update(id: number, medecin: Medecin): Observable<Medecin> {
    return this.http.put<Medecin>(`${this.apiUrl}/${id}`, medecin, { headers: this.getHeaders() });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}