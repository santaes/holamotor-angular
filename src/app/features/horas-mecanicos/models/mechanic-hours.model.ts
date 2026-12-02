export interface MechanicHoursEntry {
  id: number;
  mecanicoId: number;
  mecanicoNombre: string;
  descripcion: string;
  horas: number;
  fecha: string;
}

export interface MechanicHoursRecord {
  id: string;
  mecanicoId: number;
  mecanicoNombre: string;
  descripcion: string;
  horas: number;
  fecha: Date;
  origen: 'Orden de reparación' | 'Registro manual';
  editable: boolean;
}

export interface MechanicHoursSummary {
  mecanicoId: number;
  mecanicoNombre: string;
  horas: number;
  registrosOrdenes: number;
  registrosManuales: number;
}
