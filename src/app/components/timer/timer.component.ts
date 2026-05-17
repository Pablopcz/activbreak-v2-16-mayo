import { Component, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-timer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timer.component.html',
  styleUrl: './timer.component.css'
})
export class TimerComponent {
  tiempoOriginal = computed(() => this.storage.tiempoActual());
  tiempoVisual = signal(0);
  corriendo = false;
  private intervalo: any;

  strokeDashoffset = computed(() => {
    const total = this.tiempoOriginal();
    const actual = this.tiempoVisual();
    if (total === 0) return 0;
    const porcentajeConsumido = (total - actual) / total;
    return 283 * porcentajeConsumido;
  });

  constructor(private storage: StorageService) {
    effect(() => {
      // ESTO ES LO QUE ARREGLA EL ERROR NG0600
      // Al cambiar de rutina en el catálogo, reiniciamos el visual
      this.detenerCronometro();
      this.tiempoVisual.set(this.tiempoOriginal());
    }, { allowSignalWrites: true }); // <--- ESTA LÍNEA ES LA CLAVE
  }

  iniciarCronometro() {
    if (this.corriendo || this.tiempoVisual() <= 0) return;
    this.corriendo = true;
    
    this.intervalo = setInterval(() => {
      if (this.tiempoVisual() > 0) {
        this.tiempoVisual.update(v => v - 1);
      } else {
        this.detenerCronometro();
        
        // Obtenemos el nombre real para el historial
        const nombreFinalizado = this.storage.nombreActual();
        this.storage.agregarAlHistorial(nombreFinalizado);
        
        alert(`¡Has terminado: ${nombreFinalizado}!`);
      }
    }, 1000);
  }

  detenerCronometro() {
    this.corriendo = false;
    if (this.intervalo) {
      clearInterval(this.intervalo);
      this.intervalo = null;
    }
  }

  formatearTiempo(total: number): string {
    const min = Math.floor(total / 60);
    const seg = total % 60;
    return `${min.toString().padStart(2, '0')}:${seg.toString().padStart(2, '0')}`;
  }
}