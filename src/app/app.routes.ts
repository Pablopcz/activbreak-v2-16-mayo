import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component'; 
import { CatalogComponent } from './components/catalog/catalog.component';
import { HistoryFullComponent } from './components/history-full/history-full.component';
// 🚀 PASO 1: Importar el nuevo componente de cumplimiento
import { CumplimientoComponent } from './components/cumplimiento/cumplimiento.component';

export const routes: Routes = [
  // 1. Redirección inicial al login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // 2. Ruta del Login
  { path: 'login', component: LoginComponent },

  // 3. Ruta del Catálogo (donde está el cronómetro y perfil de Pablo Cesar Zuñiga)
  { path: 'catalog', component: CatalogComponent },

  // 4. Ruta para el historial completo de MySQL
{ path: 'history-full', component: HistoryFullComponent },

  // 🚀 PASO 2: Definir la ruta para agendar rutinas (El botón de la campana)
  // Esta ruta debe coincidir con: this.router.navigate(['/cumplimiento'])
  { path: 'cumplimiento', component: CumplimientoComponent },

  // 5. Ruta alternativa 'home'
  { path: 'home', component: CatalogComponent },

  // 6. Comodín: Cualquier ruta inexistente vuelve al Login
  { path: '**', redirectTo: 'login' }
];