import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; 
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-history-full',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './history-full.component.html',
  styleUrls: ['./history-full.component.css']
})
export class HistoryFullComponent implements OnInit {
  
  // ✅ Inyección correcta: Esto elimina los errores en la terminal y permite usar 'storage' en el HTML
  public storage = inject(StorageService);
  private router = inject(Router);

  ngOnInit(): void {
    console.log('✅ Historial de ActivBreak cargado para Pablo Zuñiga');
    
    // 🔗 MEJORA: En lugar de datos locales, cargamos lo que hay en la BD de MySQL
    // Esto hará que tu reporte de cumplimiento (95%) sea real
   this.storage.cargarHistorialDesdeMongo('test123'); 
  }

  /**
   * 🏠 Volver al catálogo
   */
  volverAlCatalogo() {
    this.router.navigate(['/catalog']);
  }
}