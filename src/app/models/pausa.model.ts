export interface PausaLog {
  rutina: string;
  fecha: string;
  hora: string;
  duracion: string;
  estado: 'Cumplida' | 'No Cumple' | 'Pospuesta';
}