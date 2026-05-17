import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs'; // 1. Añadimos BehaviorSubject

@Injectable({
  providedIn: 'root'
})
export class PausasService {
  private apiUrl = 'http://localhost:8082/guardar-pausa';

  // 2. Este es el "canal" nuevo para el tiempo del reloj
  private tiempoSeleccionado = new BehaviorSubject<number>(0);
  tiempoActual$ = this.tiempoSeleccionado.asObservable();

  constructor(private http: HttpClient) { }

  // 3. Esto se queda IGUAL para que no se ponga rojo el catálogo
  getPausas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // 4. Función nueva para avisarle al reloj que baje la línea naranja
  enviarTiempo(segundos: number) {
    this.tiempoSeleccionado.next(segundos);
  }
}