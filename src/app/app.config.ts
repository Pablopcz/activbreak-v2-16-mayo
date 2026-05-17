import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http'; // 👈 Agregamos withFetch

// 🔥 Mantenemos tu configuración de Firebase que está perfecta
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDuibBiBKulFchoO3KZOebbKuNquZaKF4w",
  authDomain: "activbreak-zuniga-2026.firebaseapp.com",
  projectId: "activbreak-zuniga-2026",
  storageBucket: "activbreak-zuniga-2026.firebasestorage.app",
  messagingSenderId: "1071724880261",
  appId: "1:1071724880261:web:d6d6d32447ec15fd21e4ec"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // 🚀 Ajuste para el Backend: Habilitamos fetch para evitar errores de red
    provideHttpClient(withFetch()), 
    
    // Tu estructura estable de Firebase
    importProvidersFrom(
      provideFirebaseApp(() => initializeApp(firebaseConfig)),
      provideAuth(() => getAuth())
    )
  ]
};