import { useState, useEffect } from "react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Button } from "../../../components/ui/Button";
import type { Client, ClientInterest } from "../types";
import { CLIENT_INTERESTS } from "../types";

interface ClientFormProps {
  initialData?: Client | null;
  onSubmit: (data: Partial<Client>) => void;
  onCancel: () => void;
}

export const ClientForm = ({
  initialData,
  onSubmit,
  onCancel,
}: ClientFormProps) => {
  const [formData, setFormData] = useState<Partial<Client>>({
    name: "",
    phone: "",
    email: "",
    interest: "Compra",
    agent: "",
    date: new Date().toISOString().split('T')[0],
    address: "",
    cedula: "",
    notes: "",
    propertyInterested: "",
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
          label="Nombre Completo"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ej: Juan Pérez"
          required
        />
        <Input
          label="Cédula / ID"
          name="cedula"
          value={formData.cedula}
          onChange={handleChange}
          placeholder="000-0000000-0"
          required
        />
        <Input
          label="Teléfono"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+34 000 000 000"
          required
        />
        <Input
          label="Correo Electrónico"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="correo@ejemplo.com"
          required
        />
        <Select
          label="Interés Principal"
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          options={CLIENT_INTERESTS.map((i) => ({ label: i, value: i }))}
          required
        />
        <Select
          label="Agente Asignado"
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
          label="Propiedad Interesada (Código)"
          name="propertyInterested"
          value={formData.propertyInterested}
          onChange={handleChange}
          placeholder="Ej: PROP-001"
        />
        <Input
          label="Fecha de Registro"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <Input
        label="Dirección"
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Calle, Ciudad, Provincia"
      />

      <div className="space-y-1.5 w-full">
        <label className="text-sm font-medium text-gray-700 ml-1">Notas / Observaciones</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={4}
          className="w-full bg-white border border-gray-200 rounded-xl py-2 px-3 text-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 placeholder:text-gray-400"
          placeholder="Detalles adicionales sobre el cliente..."
        />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Button variant="outline" type="button" onClick={onCancel}>
          Cancelar
        </Button>
        <Button variant="primary" type="submit">
          {initialData ? "Actualizar Cliente" : "Registrar Cliente"}
        </Button>
      </div>
    </form>
  );
};
