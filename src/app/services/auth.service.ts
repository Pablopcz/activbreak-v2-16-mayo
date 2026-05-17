import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Auth, GoogleAuthProvider, signInWithPopup, signOut } from '@angular/fire/auth';
import { Observable, map } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8082/guardar-pausa';
  usuarioActual = signal<any>(null);

  constructor(
    private http: HttpClient, 
    private auth: Auth,
    private router: Router
  ) {}

  /**
   * LOGIN CON GOOGLE
   */
  async loginConGoogle() {
    try {
      const result = await signInWithPopup(this.auth, new GoogleAuthProvider());
      const emailDeGmail = result.user.email;

      this.http.post(this.apiUrl, { 
        email: emailDeGmail, 
        isSocialLogin: true 
      }).subscribe({
        next: (res: any) => {
          this.usuarioActual.set(res.usuario);
          this.router.navigate(['/catalog']);
        },
        error: (err: any) => { // 🚀 Agregamos ': any' para quitar el error TS7006
          console.error('❌ Error Gmail:', err);
          alert('Tu correo no está registrado en la base de datos.');
          this.logout();
        }
      });
    } catch (error) {
      console.error('Error en Firebase:', error);
    }
  }

  /**
   * 🚀 CAMBIO CLAVE: Renombramos a 'login' para que coincida 
   * con lo que pide tu componente y evitar el error TS2339
   */
  login(credentials: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, { ...credentials, isSocialLogin: false })
      .pipe(
        map(res => {
          if (res.success) this.usuarioActual.set(res.usuario);
          return res;
        })
      );
  }

  logout() {
    signOut(this.auth).then(() => {
      this.usuarioActual.set(null);
      this.router.navigate(['/login']);
    });
  }
}