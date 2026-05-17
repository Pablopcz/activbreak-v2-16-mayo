import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * SERVICIO DE AUTENTICACIÓN - ACTIVBREAK
 * Este servicio actúa como el puente de comunicación entre el Frontend (Angular)
 * y el Backend (PHP en XAMPP).
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // URL del endpoint en el servidor Apache (Puerto 8080 - Disco F)
  private API_URL = 'http://localhost:8080/activbreak-api/login.php';

  constructor(private http: HttpClient) { }

  /**
   * Método login: Envía las credenciales al servidor mediante una petición POST.
   * @param credentials Objeto con { email, password }
   * @returns Observable con la respuesta del servidor (Success, User data, etc.)
   */
  login(credentials: any): Observable<any> {
    // Se utiliza el cliente HTTP para realizar la petición asíncrona
    return this.http.post(this.API_URL, credentials);
  }
}