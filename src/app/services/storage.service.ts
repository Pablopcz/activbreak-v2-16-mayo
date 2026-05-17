import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import * as XLSX from 'xlsx-js-style';
import { Observable, firstValueFrom } from 'rxjs';

type HistorialItem = { nombre: string; fecha: Date };

// Esto es lo que devuelve tu microservicio Mongo (según lo que ya probaste)
type ActividadDTO = {
  id?: string;
  firebaseUid: string;
  rutina: string;
  fecha: string; // "YYYY-MM-DD"
  hora: string;  // "HH:mm"
};

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  
// ✅ Microservicio REAL (Spring Boot) -> Mongo (local)
private readonly API_ACTIVIDAD = 'http://localhost:8081/api/actividad';


  private readonly RACHA_KEY = 'activbreak_racha';
  private readonly USER_KEY = 'activbreak_user';

  // --- SIGNALS DE ESTADO ---
  tiempoActual = signal(0);
  tiempoTotalRutina = signal(0);
  nombreActual = signal('Seleccione una rutina');
  historial = signal<HistorialItem[]>([]);
  porcentajeMensual = signal(0);

  // Fuente real para Excel (se llena desde Mongo)
  private historialCompletoExcel: HistorialItem[] = [];
  private isBrowser: boolean;

  // UID actual (por ahora fijo; luego lo conectas al UID real de Firebase)
  private firebaseUidActual = 'test123';

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);

    // ✅ Cargar historial real desde Mongo al iniciar
    if (this.isBrowser) {
      this.cargarHistorialDesdeMongo(this.firebaseUidActual);
    }
  }

  // ------------------------------------------------------------
  // 🕒 RELOJ / BARRA
  // ------------------------------------------------------------
  obtenerReloj(): string {
    const totalSegundos = this.tiempoActual();
    const minutos = Math.floor(totalSegundos / 60);
    const segundos = totalSegundos % 60;
    return `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
  }

  obtenerPorcentajeRestante(): number {
    const total = this.tiempoTotalRutina();
    const actual = this.tiempoActual();
    if (total === 0) return 0;
    return (actual / total) * 100;
  }

  seleccionarRutina(nombre: string, segundos: number) {
    this.tiempoTotalRutina.set(segundos);
    this.tiempoActual.set(segundos);
    this.nombreActual.set(nombre);
  }

  // ------------------------------------------------------------
  // ✅ MICRO: ACTIVIDADES (Mongo)
  // ------------------------------------------------------------
  obtenerActividades(firebaseUid: string): Observable<ActividadDTO[]> {
    return this.http.get<ActividadDTO[]>(`${this.API_ACTIVIDAD}?firebaseUid=${firebaseUid}`);
  }

  registrarActividadEnMongo(firebaseUid: string, rutina: string): Observable<ActividadDTO> {
    const ahora = new Date();
    const fecha = ahora.toISOString().slice(0, 10); // YYYY-MM-DD
    const hora = ahora.toTimeString().slice(0, 5);  // HH:mm

    const payload: ActividadDTO = { firebaseUid, rutina, fecha, hora };
    return this.http.post<ActividadDTO>(this.API_ACTIVIDAD, payload);
  }

  async cargarHistorialDesdeMongo(firebaseUid: string) {
    try {
      const data = await firstValueFrom(this.obtenerActividades(firebaseUid));

      // Convertimos a HistorialItem (lo que tu UI/Excel usa)
      this.historialCompletoExcel = (data || []).map(a => ({
        nombre: a.rutina,
        fecha: new Date(`${a.fecha}T${a.hora}:00`)
      }))
      // Ordenar más recientes primero
      .sort((a, b) => b.fecha.getTime() - a.fecha.getTime());

      // Historial visible (top 10)
      this.historial.set(this.historialCompletoExcel.slice(0, 10));

      // Actualiza porcentaje mensual (meta por defecto 20)
      this.actualizarLogros(20);
    } catch (err) {
      console.error('❌ Error cargando historial desde Mongo:', err);
    }
  }

  // ------------------------------------------------------------
  // 🔥 Racha / sesión
  // ------------------------------------------------------------
  cerrarSesion() {
    if (this.isBrowser) {
      localStorage.removeItem(this.USER_KEY);
      localStorage.removeItem(this.RACHA_KEY);
      window.location.href = '/login';
    }
  }

  getRacha(): number {
    if (this.isBrowser) {
      const racha = localStorage.getItem(this.RACHA_KEY);
      return racha ? parseInt(racha, 10) : 0;
    }
    return 0;
  }

  private incrementarRacha() {
    if (this.isBrowser) {
      let actual = this.getRacha();
      actual++;
      localStorage.setItem(this.RACHA_KEY, actual.toString());
    }
  }

  actualizarLogros(meta: number = 20) {
    const realizadas = this.historialCompletoExcel.length;
    const calculo = meta > 0 ? Math.round((realizadas / meta) * 100) : 0;
    this.porcentajeMensual.set(calculo);
  }

  // ------------------------------------------------------------
  // ✅ Cuando el usuario inicia/termina una rutina -> registrar en Mongo
  // ------------------------------------------------------------
  agregarAlHistorial(nombre: string) {
    // 1) Actualiza UI local inmediata
    const nuevaPausa: HistorialItem = { nombre, fecha: new Date() };
    this.historial.update(lista => [nuevaPausa, ...lista].slice(0, 10));
    this.incrementarRacha();

    // 2) Registra en Mongo (microservicio)
    this.registrarActividadEnMongo(this.firebaseUidActual, nombre).subscribe({
      next: async () => {
        // 3) Recarga desde Mongo para que quede 100% sincronizado
        await this.cargarHistorialDesdeMongo(this.firebaseUidActual);
      },
      error: (err) => console.error('❌ Error registrando actividad en Mongo:', err)
    });
  }

  // ------------------------------------------------------------
  // 📊 EXPORTACIÓN A EXCEL (ahora desde Mongo real)
  // ------------------------------------------------------------
  async exportarAExcel(metaMensual: number = 20) {
    // Asegura que el excel se arma con lo último guardado en Mongo
    await this.cargarHistorialDesdeMongo(this.firebaseUidActual);

    const realizadas = this.historialCompletoExcel.length;
    const pendientes = Math.max(metaMensual - realizadas, 0);

    const filasRealizadas = this.historialCompletoExcel.map(item => ({
      'USUARIO': 'Pablo Cesar Zuñiga',
      'RUTINA': item.nombre,
      'FECHA': item.fecha.toLocaleDateString(),
      'HORA': item.fecha.toLocaleTimeString(),
      'ESTADO': '✅ COMPLETADA'
    }));

    const filasPendientes = Array.from({ length: pendientes }, () => ({
      'USUARIO': 'Pablo Cesar Zuñiga',
      'RUTINA': 'Pendiente por definir',
      'FECHA': '---',
      'HORA': '---',
      'ESTADO': '❌ PENDIENTE'
    }));

    const datosFinales = [...filasRealizadas, ...filasPendientes];
    const hoja = XLSX.utils.json_to_sheet(datosFinales);

    // Estilo encabezado
    const estiloActivBreak = {
      fill: { fgColor: { rgb: '007BFF' } },
      font: { color: { rgb: 'FFFFFF' }, bold: true },
      alignment: { horizontal: 'center' }
    };

    ['A1', 'B1', 'C1', 'D1', 'E1'].forEach(celda => {
      if ((hoja as any)[celda]) (hoja as any)[celda].s = estiloActivBreak;
    });

    (hoja as any)['!cols'] = [{ wch: 25 }, { wch: 28 }, { wch: 15 }, { wch: 15 }, { wch: 20 }];

    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, 'Reporte de Cumplimiento');

    const fechaArchivo = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(libro, `ActivBreak_Reporte_${fechaArchivo}.xlsx`);
  }

  // ------------------------------------------------------------
  // ❌ (Opcional) Bloques viejos MySQL/logros/agendamientos
  // ------------------------------------------------------------
  // Los dejo comentados para que no rompan el flujo microservicios + Mongo.
  // En el PASO 2 haremos el microservicio logros-service y ahí se reactivan.

  // getAgendamientos(): Observable<any[]> {
  //   return this.http.get<any[]>(`${this.API_ACTIVIDAD}/agendamientos`);
  // }

  // completarAgendamiento(id: number) {
  //   return this.http.put(`${this.API_ACTIVIDAD}/agendamientos/${id}`, { estado: 'completado' });
  // }
}