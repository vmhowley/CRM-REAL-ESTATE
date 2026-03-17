export type OperationType = 'Venta' | 'Alquiler';
export type OperationStatus = 'Pendiente' | 'Completada' | 'Cancelada' | 'En Proceso';

export interface Operation {
  id: string;
  type: OperationType;
  property: string;
  client: string;
  agent: string;
  price: number;
  commission: number;
  date: string;
  status: OperationStatus;
  notes: string;
}

export const OPERATION_TYPES: OperationType[] = ['Venta', 'Alquiler'];
export const OPERATION_STATUSES: OperationStatus[] = ['Pendiente', 'Completada', 'Cancelada', 'En Proceso'];
