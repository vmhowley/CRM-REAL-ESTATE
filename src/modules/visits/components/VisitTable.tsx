import { Eye, Edit2, Trash2, Calendar, Clock, MapPin, User } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import type { Visit } from "../types";

interface VisitTableProps {
  visits: Visit[];
  onView: (visit: Visit) => void;
  onEdit: (visit: Visit) => void;
  onDelete: (visit: Visit) => void;
}

export const VisitTable = ({
  visits,
  onView,
  onEdit,
  onDelete,
}: VisitTableProps) => {
  const columns = [
    { 
      header: "Cliente", 
      accessor: (v: Visit) => (
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 font-semibold text-xs">
            {v.client.charAt(0)}
          </div>
          <span className="font-medium text-gray-900">{v.client}</span>
        </div>
      )
    },
    { 
      header: "Propiedad", 
      accessor: (v: Visit) => (
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-600 font-medium">{v.property}</span>
        </div>
      )
    },
    { 
      header: "Agente", 
      accessor: (v: Visit) => (
        <div className="flex items-center gap-2">
          <User className="w-3.5 h-3.5 text-orange-400" />
          <span className="text-gray-600">{v.agent}</span>
        </div>
      )
    },
    { 
      header: "Fecha/Hora", 
      accessor: (v: Visit) => (
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-gray-800 font-semibold">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>{v.date}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <Clock className="w-3.5 h-3.5" />
            <span>{v.time}</span>
          </div>
        </div>
      )
    },
    { 
      header: "Estado", 
      accessor: (v: Visit) => {
        const variants: Record<string, "info" | "success" | "warning" | "danger" | "gray"> = {
          'Pendiente': 'info',
          'Confirmada': 'success',
          'Realizada': 'gray',
          'Cancelada': 'danger'
        };
        return <Badge variant={variants[v.status]}>{v.status}</Badge>;
      }
    },
    { 
      header: "Resultado", 
      accessor: (v: Visit) => {
        const variants: Record<string, "info" | "success" | "warning" | "danger" | "gray"> = {
          'Interesado': 'success',
          'No Interesado': 'danger',
          'Oferta Realizada': 'info',
          'Sin Resultado': 'gray'
        };
        return (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            v.result === 'Sin Resultado' ? 'text-gray-400' : 'bg-gray-100 text-gray-700'
          }`}>
            {v.result}
          </span>
        );
      }
    },
    {
      header: "Acciones",
      accessor: (v: Visit) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={() => onEdit(v)} className="h-8 w-8 p-0">
            <Edit2 className="w-4 h-4 text-orange-600" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete(v)} className="h-8 w-8 p-0">
            <Trash2 className="w-4 h-4 text-red-600" />
          </Button>
        </div>
      )
    }
  ];

  return <Table columns={columns} data={visits} />;
};
