export type ClientInterest = 'Compra' | 'Alquiler' | 'Inversión' | 'Venta';

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  interest: ClientInterest;
  agent: string;
  date: string;
  address: string;
  cedula: string;
  notes: string;
  propertyInterested: string;
}

export const CLIENT_INTERESTS: ClientInterest[] = [
  'Compra',
  'Alquiler',
  'Inversión',
  'Venta'
];
