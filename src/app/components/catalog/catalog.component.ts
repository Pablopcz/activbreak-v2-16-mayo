import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { HistoryComponent } from '../history/history.component';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HistoryComponent
  ],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {

  // 🔧 Servicios
  public storage = inject(StorageService);
  private router = inject(Router);

  // 🎥 Cámara y temporizador
  camaraActiva = false;
  intervalo: any = null;

  // 🧘 Rutinas (TIEMPOS REALES)
  rutinas = [
    { nombre: 'Flexiones de Cuello', segundos: 60, imagen: 'assets/img/cuello.jpg' },
    { nombre: 'Estiramiento Espalda', segundos: 120, imagen: 'assets/img/espalda.jpg' },
    { nombre: 'Movilidad de Manos', segundos: 45, imagen: 'assets/img/manos.jpg' }
  ];

  // ✅ Al iniciar: cargar historial desde Mongo
  ngOnInit(): void {
    this.storage.cargarHistorialDesdeMongo('test123');
  }

  // ✅ Seleccionar rutina (NO guarda todavía)
  seleccionar(nombre: string, segundos: number) {
    this.storage.seleccionarRutina(nombre, segundos);

    // Reset seguro
    this.camaraActiva = false;
    if (this.intervalo) {
      clearInterval(this.intervalo);
      this.intervalo = null;
    }
  }

  // ▶️ Iniciar temporizador (AQUÍ ESTÁ EL ARREGLO)
  iniciarPausa() {
    if (this.storage.nombreActual() === 'Seleccione una rutina') {
      return;
    }

    this.camaraActiva = true;

    this.intervalo = setInterval(() => {
      const tiempoActual = this.storage.tiempoActual();

      // ✅ CAMBIO CLAVE PARA QUE SIEMPRE GUARDE EN MONGO
      if (tiempoActual > 1) {
        this.storage.tiempoActual.set(tiempoActual - 1);
      } else {
        this.storage.tiempoActual.set(0);
        this.finalizarRutina();
      }
    }, 1000);
  }

  // ✅ Finalizar rutina → GUARDA EN MONGO
  finalizarRutina() {
    if (this.intervalo) {
      clearInterval(this.intervalo);
      this.intervalo = null;
    }

    this.camaraActiva = false;

    const nombre = this.storage.nombreActual();
    this.storage.agregarAlHistorial(nombre);

    alert(`✅ Rutina finalizada: ${nombre}`);
  }

  // 📄 Navegación
  verHistorialCompleto() {
    this.router.navigate(['/history-full']);
  }

  irACumplimiento() {
    this.router.navigate(['/ia-validation']);
  }

  onLogout() {
    this.storage.cerrarSesion();
  }
}