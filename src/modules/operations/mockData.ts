import type { Operation } from "./types";

export const mockOperations: Operation[] = [
  {
    id: "1",
    type: "Venta",
    property: "PROP-001",
    client: "Juan Pérez",
    agent: "Carlos Ruiz",
    price: 150000,
    commission: 4500,
    date: "2024-03-10",
    status: "Completada",
    notes: "Venta cerrada con éxito. Firma en notaría realizada."
  },
  {
    id: "2",
    type: "Alquiler",
    property: "PROP-002",
    client: "María Garcia",
    agent: "Ana Martínez",
    price: 1200,
    commission: 1200,
    date: "2024-03-12",
    status: "En Proceso",
    notes: "Contrato de alquiler en revisión por el departamento legal."
  },
  {
    id: "3",
    type: "Venta",
    property: "PROP-003",
    client: "Luis Rodríguez",
    agent: "Roberto Gómez",
    price: 350000,
    commission: 10500,
    date: "2024-03-14",
    status: "Pendiente",
    notes: "Oferta aceptada. Esperando confirmación de hipoteca."
  },
  {
    id: "4",
    type: "Alquiler",
    property: "PROP-004",
    client: "Elena Blanco",
    agent: "Carlos Ruiz",
    price: 850,
    commission: 850,
    date: "2024-03-05",
    status: "Completada",
    notes: "Alquiler de estudio por un año. Depósito recibido."
  },
  {
    id: "5",
    type: "Venta",
    property: "PROP-005",
    client: "Pedro Sánchez",
    agent: "Ana Martínez",
    price: 220000,
    commission: 6600,
    date: "2024-03-01",
    status: "Cancelada",
    notes: "Operación cancelada por el comprador antes de la reserva."
  }
];
