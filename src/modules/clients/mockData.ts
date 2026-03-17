import type { Client } from "./types";

export const mockClients: Client[] = [
  {
    id: "1",
    name: "Juan Pérez",
    phone: "+34 600 000 001",
    email: "juan.perez@email.com",
    interest: "Compra",
    agent: "Carlos Ruiz",
    date: "2024-03-15",
    address: "Calle Falsa 123, Madrid",
    cedula: "12345678A",
    notes: "Busca un apartamento de 3 habitaciones en el centro.",
    propertyInterested: "PROP-001"
  },
  {
    id: "2",
    name: "María Garcia",
    phone: "+34 600 000 002",
    email: "maria.garcia@email.com",
    interest: "Alquiler",
    agent: "Ana Martínez",
    date: "2024-03-14",
    address: "Avenida Siempre Viva 742, Barcelona",
    cedula: "87654321B",
    notes: "Interesada en alquiler de larga duración.",
    propertyInterested: "PROP-002"
  },
  {
    id: "3",
    name: "Luis Rodríguez",
    phone: "+34 600 000 003",
    email: "luis.rodri@email.com",
    interest: "Inversión",
    agent: "Roberto Gómez",
    date: "2024-03-12",
    address: "Plaza Mayor 1, Sevilla",
    cedula: "11223344C",
    notes: "Busca locales comerciales para rentabilidad.",
    propertyInterested: "PROP-003"
  },
  {
    id: "4",
    name: "Elena Blanco",
    phone: "+34 600 000 004",
    email: "elena.blanco@email.com",
    interest: "Venta",
    agent: "Carlos Ruiz",
    date: "2024-03-10",
    address: "Calle de la Luna 5, Valencia",
    cedula: "44332211D",
    notes: "Quiere vender su chalet en las afueras.",
    propertyInterested: ""
  },
  {
    id: "5",
    name: "Pedro Sánchez",
    phone: "+34 600 000 005",
    email: "pedro.s@email.com",
    interest: "Compra",
    agent: "Ana Martínez",
    date: "2024-03-08",
    address: "Paseo de la Castellana 100, Madrid",
    cedula: "55667788E",
    notes: "Busca terreno para construir vivienda unifamiliar.",
    propertyInterested: ""
  }
];
