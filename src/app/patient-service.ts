import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Patient {
  id?: number;
  nom: string;
  prenom: string;
  telephone: string;
  medecin_id: any;
}

@Injectable({
  providedIn: 'root',
})
export class PatientService {

  private host = "http://127.0.0.1:8000/api"

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  storePatient(data: Patient){
    return this.http.post(this.host + '/patients', data, { headers: this.getHeaders() })
  }

  getAll(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.host + '/patients', { headers: this.getHeaders() })
  }

  getPatient(){
    return this.http.get(this.host + '/patients', { headers: this.getHeaders() })
  }

  findPatient(id:any){
    return this.http.get(this.host + '/patients/' + id, { headers: this.getHeaders() })
  }

  updatePatient(id:any, data:any){
    return this.http.put(this.host + '/patients/' + id, data, { headers: this.getHeaders() })
  }

  deletePatient(id: number): Observable<void> {
  return this.http.delete<void>(this.host + '/patients/' + id, { headers: this.getHeaders() });
}

}
