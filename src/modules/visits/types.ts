export type VisitStatus = 'Pendiente' | 'Confirmada' | 'Realizada' | 'Cancelada';
export type VisitResult = 'Interesado' | 'No Interesado' | 'Oferta Realizada' | 'Sin Resultado';

export interface Visit {
  id: string;
  client: string;
  property: string;
  agent: string;
  date: string;
  time: string;
  status: VisitStatus;
  result: VisitResult;
  notes: string;
}

export const VISIT_STATUSES: VisitStatus[] = [
  'Pendiente',
  'Confirmada',
  'Realizada',
  'Cancelada'
];

export const VISIT_RESULTS: VisitResult[] = [
  'Interesado',
  'No Interesado',
  'Oferta Realizada',
  'Sin Resultado'
];
