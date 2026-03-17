import type { Operation } from "../types";
import { Badge } from "../../../components/ui/Badge";
import { FileText, User, Home, Calendar, DollarSign, PieChart, Tag, CheckCircle2 } from "lucide-react";

interface OperationDetailProps {
  operation: Operation;
}

export const OperationDetail = ({ operation }: OperationDetailProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  const statusVariants: Record<string, "info" | "success" | "warning" | "danger" | "gray"> = {
    'Pendiente': 'warning',
    'Completada': 'success',
    'En Proceso': 'info',
    'Cancelada': 'danger'
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-gray-100 pb-6">
        <div className="flex items-center gap-4">
          <div className={`h-14 w-14 rounded-2xl flex items-center justify-center ${operation.type === 'Venta' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
            <Tag className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-gray-900">Operación #{operation.id}</h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-semibold px-2 py-0.5 bg-gray-100 text-gray-700 rounded-lg">{operation.type}</span>
              <Badge variant={statusVariants[operation.status]}>{operation.status}</Badge>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Monto Total</p>
          <p className="text-3xl font-black text-gray-900">{formatCurrency(operation.price)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h5 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Resumen Económico
          </h5>
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <PieChart className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-xs text-emerald-700 font-bold">Comisión Agente</p>
                  <p className="text-lg font-bold text-emerald-900">{formatCurrency(operation.commission)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-emerald-700 font-medium">Porcentaje</p>
                <p className="text-sm font-bold text-emerald-800">{((operation.commission / operation.price) * 100).toFixed(1)}%</p>
              </div>
            </div>
            <div className="bg-gray-50 border border-gray-100 p-4 rounded-2xl flex items-center gap-3">
              <DollarSign className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-xs text-gray-500 font-bold">Precio del Inmueble</p>
                <p className="text-lg font-bold text-gray-900">{formatCurrency(operation.price)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h5 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <User className="w-4 h-4" /> Participantes y Activos
          </h5>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
              <div className="flex items-center gap-2">
                <Home className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-gray-500">Propiedad:</span>
              </div>
              <span className="text-sm font-bold text-gray-900">{operation.property}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-gray-500">Cliente:</span>
              </div>
              <span className="text-sm font-bold text-gray-900">{operation.client}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-orange-500" />
                <span className="text-sm text-gray-500">Agente:</span>
              </div>
              <span className="text-sm font-bold text-gray-900">{operation.agent}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Fecha:</span>
              </div>
              <span className="text-sm font-bold text-gray-900">{operation.date}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4">
        <h5 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2 mb-3">
          <FileText className="w-4 h-4" /> Notas de la Operación
        </h5>
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-sm text-gray-600 leading-relaxed shadow-inner">
          {operation.notes || "No se han registrado notas adicionales para esta operación."}
        </div>
      </div>
    </div>
  );
};
