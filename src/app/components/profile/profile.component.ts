// 1. Traemos las herramientas de Angular
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// 2. Traemos tu servicio de datos (donde está tu nombre)
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  // 3. INYECCIÓN: Al poner 'public', el HTML ya puede leer "storageService"
  // Si no pones 'public', el HTML te saca el error rojo que vimos.
  constructor(public storageService: StorageService) {}
}