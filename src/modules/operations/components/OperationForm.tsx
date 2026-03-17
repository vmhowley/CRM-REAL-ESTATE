import { useState, useEffect } from "react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Button } from "../../../components/ui/Button";
import type { Operation } from "../types";
import { OPERATION_TYPES, OPERATION_STATUSES } from "../types";

interface OperationFormProps {
  initialData?: Operation | null;
  onSubmit: (data: Partial<Operation>) => void;
  onCancel: () => void;
}

export const OperationForm = ({
  initialData,
  onSubmit,
  onCancel,
}: OperationFormProps) => {
  const [formData, setFormData] = useState<Partial<Operation>>({
    type: "Venta",
    property: "",
    client: "",
    agent: "",
    price: 0,
    commission: 0,
    date: new Date().toISOString().split('T')[0],
    status: "Pendiente",
    notes: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: (name === "price" || name === "commission") ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          label="Tipo de Operación"
          name="type"
          value={formData.type}
          onChange={handleChange}
          options={OPERATION_TYPES.map((t) => ({ label: t, value: t }))}
          required
        />
        <Select
          label="Estado de la Operación"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={OPERATION_STATUSES.map((s) => ({ label: s, value: s }))}
          required
        />
        <Input
          label="Propiedad (Código)"
          name="property"
          value={formData.property}
          onChange={handleChange}
          placeholder="Ej: PROP-001"
          required
        />
        <Input
          label="Cliente"
          name="client"
          value={formData.client}
          onChange={handleChange}
          placeholder="Nombre del cliente"
          required
        />
        <Select
          label="Agente"
          name="agent"
          value={formData.agent}
          onChange={handleChange}
          options={[
            { label: "Seleccionar Agente", value: "" },
            { label: "Carlos Ruiz", value: "Carlos Ruiz" },
            { label: "Ana Martínez", value: "Ana Martínez" },
            { label: "Roberto Gómez", value: "Roberto Gómez" },
          ]}
          required
        />
        <Input
          label="Fecha"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <Input
          label="Precio Pactado"
          name="price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          placeholder="0.00"
          required
        />
        <Input
          label={`Comisión (${((formData.commission || 0) / (formData.price || 1) * 100).toFixed(1)}%)`}
          name="commission"
          type="number"
          value={formData.commission}
          onChange={handleChange}
          placeholder="0.00"
          required
        />
      </div>

      <div className="space-y-1.5 w-full">
        <label className="text-sm font-medium text-gray-700 ml-1">Notas / Observaciones</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={4}
          className="w-full bg-white border border-gray-200 rounded-xl py-2 px-3 text-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 placeholder:text-gray-400"
          placeholder="Detalles sobre la negociación, términos del contrato..."
        />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Button variant="outline" type="button" onClick={onCancel}>
          Cancelar
        </Button>
        <Button variant="primary" type="submit">
          {initialData ? "Guardar Cambios" : "Registrar Operación"}
        </Button>
      </div>
    </form>
  );
};
