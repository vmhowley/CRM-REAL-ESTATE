import type { Client } from "../types";
import { Badge } from "../../../components/ui/Badge";
import { Phone, Mail, MapPin, CreditCard, FileText, Home, Calendar, User } from "lucide-react";

interface ClientDetailProps {
  client: Client;
}

export const ClientDetail = ({ client }: ClientDetailProps) => {
  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-2xl font-bold">
            {client.name.charAt(0)}
          </div>
          <div>
            <h4 className="text-xl font-bold text-gray-900">{client.name}</h4>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="info">{client.interest}</Badge>
              <span className="text-sm text-gray-500">• Registrado el {client.date}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h5 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Información de Contacto</h5>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
              <Phone className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-xs text-gray-500 font-medium">Teléfono</p>
                <p className="text-sm text-gray-800 font-semibold">{client.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
              <Mail className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-xs text-gray-500 font-medium">Correo Electrónico</p>
                <p className="text-sm text-gray-800 font-semibold">{client.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
              <MapPin className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-xs text-gray-500 font-medium">Dirección</p>
                <p className="text-sm text-gray-800 font-semibold">{client.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
              <CreditCard className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-xs text-gray-500 font-medium">Cédula / ID</p>
                <p className="text-sm text-gray-800 font-semibold">{client.cedula}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h5 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Detalles de CRM</h5>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
              <User className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-xs text-gray-500 font-medium">Agente Asignado</p>
                <p className="text-sm text-gray-800 font-semibold">{client.agent}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
              <Home className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-xs text-gray-500 font-medium">Propiedad de Interés</p>
                <p className="text-sm text-gray-800 font-semibold">{client.propertyInterested || "Ninguna especificada"}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
              <FileText className="w-5 h-5 text-orange-500 mt-1" />
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-medium">Notas</p>
                <p className="text-sm text-gray-600 leading-relaxed mt-1">{client.notes || "No hay notas adicionales."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
