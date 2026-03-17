export type PropertyStatus = 'Venta' | 'Alquiler' | 'Reservado' | 'Vendido';
export type PropertyType = 'Casa' | 'Apartamento' | 'Local' | 'Terreno' | 'Oficina' | 'Nave';

export interface Property {
  id: string;
  code: string;
  type: PropertyType;
  price: number;
  status: PropertyStatus;
  address: string;
  agent: string;
  date: string;
  description: string;
  photos: string[];
}

export const PROPERTY_TYPES: PropertyType[] = [
  'Casa',
  'Apartamento',
  'Local',
  'Terreno',
  'Oficina',
  'Nave'
];

export const PROPERTY_STATUSES: PropertyStatus[] = [
  'Venta',
  'Alquiler',
  'Reservado',
  'Vendido'
];
