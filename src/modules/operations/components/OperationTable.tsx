import { Eye, Edit2, Trash2, TrendingUp, Key } from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import type { Operation } from "../types";

interface OperationTableProps {
  operations: Operation[];
  onView: (operation: Operation) => void;
  onEdit: (operation: Operation) => void;
  onDelete: (operation: Operation) => void;
}

export const OperationTable = ({
  operations,
  onView,
  onEdit,
  onDelete,
}: OperationTableProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  const columns = [
    { 
      header: "Tipo", 
      accessor: (o: Operation) => (
        <div className="flex items-center gap-2">
          {o.type === 'Venta' ? (
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          ) : (
            <Key className="w-4 h-4 text-blue-500" />
          )}
          <span className="font-semibold text-gray-900">{o.type}</span>
        </div>
      )
    },
    { header: "Propiedad", accessor: "property" as const },
    { header: "Cliente", accessor: "client" as const },
    { header: "Agente", accessor: "agent" as const },
    { 
      header: "Precio", 
      accessor: (o: Operation) => (
        <span className="font-bold text-gray-900">{formatCurrency(o.price)}</span>
      )
    },
    { 
      header: "Comisión", 
      accessor: (o: Operation) => (
        <span className="text-emerald-600 font-medium">{formatCurrency(o.commission)}</span>
      )
    },
    { header: "Fecha", accessor: "date" as const },
    { 
      header: "Estado", 
      accessor: (o: Operation) => {
        const variants: Record<string, "info" | "success" | "warning" | "danger" | "gray"> = {
          'Pendiente': 'warning',
          'Completada': 'success',
          'En Proceso': 'info',
          'Cancelada': 'danger'
        };
        return <Badge variant={variants[o.status]}>{o.status}</Badge>;
      }
    },
    {
      header: "Acciones",
      accessor: (o: Operation) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={() => onView(o)} className="h-8 w-8 p-0">
            <Eye className="w-4 h-4 text-blue-600" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onEdit(o)} className="h-8 w-8 p-0">
            <Edit2 className="w-4 h-4 text-orange-600" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete(o)} className="h-8 w-8 p-0">
            <Trash2 className="w-4 h-4 text-red-600" />
          </Button>
        </div>
      )
    }
  ];

  return <Table columns={columns} data={operations} />;
};
