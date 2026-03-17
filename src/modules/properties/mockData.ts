import type { Property } from "./types";

export const mockProperties: Property[] = [
  {
    id: "1",
    code: "PROP-001",
    type: "Apartamento",
    price: 150000,
    status: "Venta",
    address: "Calle Mayor 15, Madrid",
    agent: "Carlos Ruiz",
    date: "2024-03-10",
    description: "Hermoso apartamento en el centro de la ciudad con mucha luz natural y vistas increíbles. Recientemente reformado.",
    photos: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800"]
  },
  {
    id: "2",
    code: "PROP-002",
    type: "Casa",
    price: 350000,
    status: "Reservado",
    address: "Av. de la Libertad 42, Barcelona",
    agent: "Ana Martínez",
    date: "2024-03-12",
    description: "Chalet independiente con amplio jardín y piscina privada. Ideal para familias que buscan tranquilidad.",
    photos: ["https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800"]
  },
  {
    id: "3",
    code: "PROP-003",
    type: "Local",
    price: 1200,
    status: "Alquiler",
    address: "Plaza de España 5, Sevilla",
    agent: "Roberto Gómez",
    date: "2024-03-14",
    description: "Local comercial a pie de calle en zona de mucho tránsito. Gran escaparate y techos altos.",
    photos: ["https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800"]
  },
  {
    id: "4",
    code: "PROP-004",
    type: "Nave",
    price: 450000,
    status: "Vendido",
    address: "Polígono Industrial El Viso 12, Málaga",
    agent: "Carlos Ruiz",
    date: "2024-03-05",
    description: "Nave industrial diáfana de 1000m2 con muelles de carga y oficinas integradas. Excelente conexión.",
    photos: ["https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800"]
  },
  {
    id: "5",
    code: "PROP-005",
    type: "Apartamento",
    price: 85000,
    status: "Venta",
    address: "Calle Gran Vía 10, Valencia",
    agent: "Ana Martínez",
    date: "2024-03-15",
    description: "Estudio moderno ideal para inversión. Ubicación privilegiada y gastos de comunidad reducidos.",
    photos: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800"]
  }
];
