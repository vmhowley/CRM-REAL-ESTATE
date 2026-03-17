import { Eye, Edit2, Trash2 } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import type { Property } from "../types";

interface PropertyTableProps {
  properties: Property[];
  onView: (property: Property) => void;
  onEdit: (property: Property) => void;
  onDelete: (property: Property) => void;
}

export const PropertyTable = ({
  properties,
  onView,
  onEdit,
  onDelete,
}: PropertyTableProps) => {
  const columns = [
    { header: "Código", accessor: "code" as const },
    { 
      header: "Tipo", 
      accessor: (p: Property) => (
        <span className="font-medium text-gray-900">{p.type}</span>
      )
    },
    { 
      header: "Precio", 
      accessor: (p: Property) => (
        <span className="font-bold text-gray-900">
          {new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(p.price)}
          {p.status === 'Alquiler' && '/mes'}
        </span>
      )
    },
    { 
      header: "Estado", 
      accessor: (p: Property) => {
        const variants: Record<string, "info" | "success" | "warning" | "danger" | "gray"> = {
          'Venta': 'info',
          'Alquiler': 'success',
          'Reservado': 'warning',
          'Vendido': 'danger'
        };
        return <Badge variant={variants[p.status]}>{p.status}</Badge>;
      }
    },
    { header: "Dirección", accessor: "address" as const, className: "max-w-[200px] truncate" },
    { header: "Agente", accessor: "agent" as const },
    { header: "Fecha", accessor: "date" as const },
    {
      header: "Acciones",
      accessor: (p: Property) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={() => onView(p)} className="h-8 w-8 p-0">
            <Eye className="w-4 h-4 text-blue-600" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onEdit(p)} className="h-8 w-8 p-0">
            <Edit2 className="w-4 h-4 text-orange-600" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete(p)} className="h-8 w-8 p-0">
            <Trash2 className="w-4 h-4 text-red-600" />
          </Button>
        </div>
      )
    }
  ];

  return <Table columns={columns} data={properties} />;
};
