import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { StorageService } from './services/storage.service';

// Importa tus componentes
import { NavComponent } from './components/nav/nav.component';
import { CatalogComponent } from './components/catalog/catalog.component';
import { TimerComponent } from './components/timer/timer.component';
import { HistoryComponent } from './components/history/history.component';
import { ProfileComponent } from './components/profile/profile.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    NavComponent, 
    CatalogComponent, 
    TimerComponent,
    HistoryComponent,
    ProfileComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'activbreak-zuniga';

  // Inyectamos el storage para que el registro de pausas funcione
  constructor(public storage: StorageService) {}
}