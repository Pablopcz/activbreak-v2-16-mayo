import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PausasService {
  private apiUrl = 'http://localhost:3000/guardar-pausa'; 

  constructor(private http: HttpClient) { }

  getPausas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}