import { useState, useEffect } from "react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Button } from "../../../components/ui/Button";
import type { Visit } from "../types";
import { VISIT_STATUSES, VISIT_RESULTS } from "../types";

interface VisitFormProps {
  initialData?: Visit | null;
  onSubmit: (data: Partial<Visit>) => void;
  onCancel: () => void;
}

export const VisitForm = ({
  initialData,
  onSubmit,
  onCancel,
}: VisitFormProps) => {
  const [formData, setFormData] = useState<Partial<Visit>>({
    client: "",
    property: "",
    agent: "",
    date: new Date().toISOString().split('T')[0],
    time: "10:00",
    status: "Pendiente",
    result: "Sin Resultado",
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
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Cliente"
          name="client"
          value={formData.client}
          onChange={handleChange}
          placeholder="Nombre del cliente"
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
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Fecha"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <Input
            label="Hora"
            name="time"
            type="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </div>
        <Select
          label="Estado de la Visita"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={VISIT_STATUSES.map((s) => ({ label: s, value: s }))}
          required
        />
        <Select
          label="Resultado / Feedback"
          name="result"
          value={formData.result}
          onChange={handleChange}
          options={VISIT_RESULTS.map((r) => ({ label: r, value: r }))}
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
          placeholder="Detalles de la visita, requerimientos del cliente..."
        />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Button variant="outline" type="button" onClick={onCancel}>
          Cancelar
        </Button>
        <Button variant="primary" type="submit">
          {initialData ? "Actualizar Visita" : "Agendar Visita"}
        </Button>
      </div>
    </form>
  );
};
