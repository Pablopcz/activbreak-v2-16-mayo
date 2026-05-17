import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-panel-logros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './panel-logros.component.html',
  styleUrls: ['./panel-logros.component.css']
})
export class PanelLogrosComponent implements OnInit {
  // Mantenemos la racha como una variable local si prefieres, 
  // aunque también podrías usar la del storage directamente.
  racha: number = 0;

  // 💡 IMPORTANTE: El constructor debe ser 'public' para que el HTML 
  // pueda acceder a 'storage.historial()' y 'storage.getRacha()'
  constructor(public storage: StorageService) {}

  ngOnInit(): void {
    // Sincronizamos la racha al iniciar
    this.racha = this.storage.getRacha();
    
    // Opcional: Podrías forzar una recarga del historial al entrar al panel
    // para asegurarte de que los datos de MySQL estén frescos.
    // this.storage.cargarHistorialDesdeBD(1); 
  }
}