import type { Visit } from "./types";

export const mockVisits: Visit[] = [
  {
    id: "1",
    client: "Juan Pérez",
    property: "PROP-001",
    agent: "Carlos Ruiz",
    date: "2024-03-20",
    time: "10:30",
    status: "Pendiente",
    result: "Sin Resultado",
    notes: "Primera visita al inmueble. El cliente está muy interesado en la zona."
  },
  {
    id: "2",
    client: "María Garcia",
    property: "PROP-002",
    agent: "Ana Martínez",
    date: "2024-03-18",
    time: "16:00",
    status: "Confirmada",
    result: "Sin Resultado",
    notes: "Segunda visita para ver detalles técnicos de la piscina."
  },
  {
    id: "3",
    client: "Luis Rodríguez",
    property: "PROP-003",
    agent: "Roberto Gómez",
    date: "2024-03-15",
    time: "11:00",
    status: "Realizada",
    result: "Interesado",
    notes: "Le gustó el local. Solicita información sobre la comunidad de propietarios."
  },
  {
    id: "4",
    client: "Elena Blanco",
    property: "PROP-004",
    agent: "Carlos Ruiz",
    date: "2024-03-14",
    time: "09:30",
    status: "Realizada",
    result: "No Interesado",
    notes: "La nave es demasiado pequeña para sus necesidades de almacenamiento."
  },
  {
    id: "5",
    client: "Pedro Sánchez",
    property: "PROP-001",
    agent: "Ana Martínez",
    date: "2024-03-22",
    time: "17:30",
    status: "Cancelada",
    result: "Sin Resultado",
    notes: "Cancelada por motivo personal del cliente. Reprogramar."
  }
];
