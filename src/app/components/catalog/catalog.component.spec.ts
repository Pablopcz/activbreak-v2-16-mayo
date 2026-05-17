import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PausaService } from '../../services/pausa.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {
  rutinas: any[] = [];

  constructor(
    private pausaService: PausaService, // Cambiado de pausasService a pausaService
    private storage: StorageService
  ) {}

  ngOnInit(): void {
    this.cargarDatosDesdeMySQL();
  }

  cargarDatosDesdeMySQL(): void {
    this.pausaService.getPausas().subscribe({
      next: (data: any[]) => {
        console.log('DATOS RECIBIDOS:', data);
        this.rutinas = data.map(item => ({
          ...item,
          segundos: Number(item.segundos || 0)
        }));
      },
      error: (err: any) => { // El ': any' corrige el error TS7006
        console.error('Error al conectar con PHP:', err);
      }
    });
  }
}