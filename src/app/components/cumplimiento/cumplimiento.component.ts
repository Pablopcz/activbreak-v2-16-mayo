import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router'; // 🚀 Importado para la navegación
import { StorageService } from '../../services/storage.service';
import { PausasService } from '../../services/pausas.service';

@Component({
  selector: 'app-cumplimiento',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule], 
  templateUrl: './cumplimiento.component.html',
  styleUrl: './cumplimiento.component.css'
})
export class CumplimientoComponent implements OnInit {
  // Alimenta el *ngFor en tu tabla de "Rutinas Pendientes por Validar"
  rutinasPendientes: any[] = [];

  constructor(
    private pausasService: PausasService,
    private http: HttpClient, 
    private router: Router, // 🚀 Inyectado para el botón de volver
    public storage: StorageService 
  ) {}

  ngOnInit(): void {
    // Carga inicial de pausas disponibles
    this.pausasService.getPausas().subscribe(data => {
      this.rutinasPendientes = data.map(r => ({
        ...r,
        fechaProg: '', 
        horaProg: ''
      }));
    });
  }

  /**
   * 🚀 ENVÍO A MYSQL Y DESAPARICIÓN DE LISTA
   */
  agendar(rutina: any) {
    if (!rutina.fechaProg || !rutina.horaProg) {
      alert('Por favor selecciona fecha y hora.');
      return;
    }

    const datosAgendamiento = {
      nombre_rutina: rutina.nombre,
      fecha: rutina.fechaProg,
      hora: rutina.horaProg
    };

    // Petición al backend en el puerto 3000
    this.http.post('http://localhost:3000/api/agendar', datosAgendamiento)
      .subscribe({
        next: (res: any) => {
          console.log('✅ Guardado en MySQL:', res);
          alert(`¡Rutina "${rutina.nombre}" agendada con éxito!`);

          // 🚀 Filtra la lista para que la rutina desaparezca de los pendientes
          this.rutinasPendientes = this.rutinasPendientes.filter(r => r !== rutina);
        },
        error: (err) => {
          console.error('❌ Error de conexión:', err);
          alert('No se pudo conectar con el servidor backend.');
        }
      });
  }

  /**
   * 🏠 NAVEGACIÓN A LA PÁGINA PRINCIPAL
   */
  irAlHome() {
    this.router.navigate(['/home']); // 🚀 Asegúrate de que '/home' sea tu ruta principal
  }
}