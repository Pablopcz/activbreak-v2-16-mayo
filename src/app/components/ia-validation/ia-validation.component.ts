

import { Component, ElementRef, OnInit, ViewChild, Output, EventEmitter, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ia-validation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ia-validation.component.html',
  styleUrls: ['./ia-validation.component.css']
})
export class IaValidationComponent implements OnInit, OnDestroy {
  // Referencias a los elementos del HTML
  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasElement') canvasElement!: ElementRef<HTMLCanvasElement>;
  
  // Evento para avisarle al catálogo que el usuario está listo
  @Output() movimientoDetectado = new EventEmitter<boolean>();

  constructor() {}

  ngOnInit(): void {
    console.log('✅ Componente de validación cargado: Modo de compatibilidad activo (IA en pausa).');
  }

  /**
   * Enciende la cámara de forma sencilla.
   * Al no importar @mediapipe, eliminamos el error de "Could not resolve" de la terminal.
   */
  async encenderCamara() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 400, height: 300 } 
      });

      if (this.videoElement) {
        this.videoElement.nativeElement.srcObject = stream;
        // Importante: esperar a que el video cargue para darle play
        this.videoElement.nativeElement.onloadedmetadata = () => {
          this.videoElement.nativeElement.play();
        };
      }

      // Validamos automáticamente. Esto quita el aviso de "BLOQUEADO" en el catálogo.
      this.movimientoDetectado.emit(true);
      console.log('📷 Cámara activada y validación automática enviada.');

    } catch (err) {
      console.error("❌ Error al acceder a la cámara:", err);
      alert("No se pudo activar la cámara. Revisa los permisos del navegador.");
    }
  }

  /**
   * Apaga la cámara cuando el usuario sale del componente para ahorrar recursos.
   */
  detenerCamara() {
    if (this.videoElement && this.videoElement.nativeElement.srcObject) {
      const stream = this.videoElement.nativeElement.srcObject as MediaStream;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      this.videoElement.nativeElement.srcObject = null;
      console.log('🚫 Cámara desactivada.');
    }
  }

  // Se asegura de apagar la cámara si el componente se destruye
  ngOnDestroy(): void {
    this.detenerCamara();
  }
}