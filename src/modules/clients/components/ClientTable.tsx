import { Eye, Edit2, Trash2, Phone, Mail } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import type { Client } from "../types";

interface ClientTableProps {
  clients: Client[];
  onView: (client: Client) => void;
  onEdit: (client: Client) => void;
  onDelete: (client: Client) => void;
}

export const ClientTable = ({
  clients,
  onView,
  onEdit,
  onDelete,
}: ClientTableProps) => {
  const columns = [
    { 
      header: "Nombre", 
      accessor: (c: Client) => (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-900">{c.name}</span>
          <span className="text-xs text-gray-400 font-mono tracking-tighter">{c.cedula}</span>
        </div>
      )
    },
    { 
      header: "Contacto", 
      accessor: (c: Client) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-gray-600">
            <Phone className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs">{c.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Mail className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs truncate max-w-[150px]">{c.email}</span>
          </div>
        </div>
      )
    },
    { 
      header: "Interés", 
      accessor: (c: Client) => {
        const variants: Record<string, "info" | "success" | "warning" | "danger" | "gray"> = {
          'Compra': 'info',
          'Alquiler': 'success',
          'Inversión': 'warning',
          'Venta': 'danger'
        };
        return <Badge variant={variants[c.interest]}>{c.interest}</Badge>;
      }
    },
    { header: "Agente", accessor: "agent" as const },
    { header: "Fecha", accessor: "date" as const },
    {
      header: "Acciones",
      accessor: (c: Client) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={() => onView(c)} className="h-8 w-8 p-0">
            <Eye className="w-4 h-4 text-blue-600" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onEdit(c)} className="h-8 w-8 p-0">
            <Edit2 className="w-4 h-4 text-orange-600" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete(c)} className="h-8 w-8 p-0">
            <Trash2 className="w-4 h-4 text-red-600" />
          </Button>
        </div>
      )
    }
  ];

  return <Table columns={columns} data={clients} />;
};
