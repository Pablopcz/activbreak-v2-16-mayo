import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { StorageService } from '../../services/storage.service'; // <--- 1. IMPORTANTE: Necesitas el Storage

// 🚀 Firebase Auth
import { Auth, signInWithPopup, GoogleAuthProvider } from '@angular/fire/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(
    private authService: AuthService, 
    private router: Router,
    private auth: Auth,
    private storage: StorageService // <--- 2. Inyectamos el storage
  ) {}

  // --- LOGIN CON PHP/MYSQL ---
  onLogin() {
    const credentials = { email: this.email, password: this.password };
    this.authService.login(credentials).subscribe({
      next: (res: any) => {
        if (res.success) {
          // 3. Guardamos el nombre en el Storage para que el perfil "PZ" se actualice
          this.storage.nombreActual.set(res.user.nombre);
          localStorage.setItem('user_name', res.user.nombre);
          
          // 4. CAMBIO DE RUTA: Mandamos al catálogo, no a /home
          this.router.navigate(['/catalog']); 
        } else {
          alert('Error: ' + res.message);
        }
      },
      error: (err) => console.error('Error Apache', err)
    });
  }

  // --- LOGIN CON GOOGLE (FIREBASE) ---
  async loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(this.auth, provider);
      const nombreGoogle = result.user.displayName;
      
      // 5. Sincronizamos con el StorageService
      // Esto es lo que hace que el nombre aparezca arriba del botón "Salir"
      this.storage.nombreActual.set(nombreGoogle || 'Usuario Google');
      localStorage.setItem('user_name', nombreGoogle || 'Usuario Google');
      
      // 6. CAMBIO DE RUTA: Directo al catálogo/cronómetro
      this.router.navigate(['/catalog']);
      
    } catch (error) {
      console.error('Error en el flujo de Google:', error);
      alert('No se pudo completar el inicio de sesión con Google');
    }
  }
}