import { useState, useEffect } from "react";
import { Plus, X } from "lucide-react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Button } from "../../../components/ui/Button";
import type { Property } from "../types";
import { PROPERTY_TYPES, PROPERTY_STATUSES } from "../types";

interface PropertyFormProps {
  initialData?: Property | null;
  onSubmit: (data: Partial<Property>) => void;
  onCancel: () => void;
}

export const PropertyForm = ({
  initialData,
  onSubmit,
  onCancel,
}: PropertyFormProps) => {
  const [formData, setFormData] = useState<Partial<Property>>({
    code: "",
    type: "Apartamento",
    price: 0,
    status: "Venta",
    address: "",
    description: "",
    agent: "",
    date: new Date().toISOString().split('T')[0],
    photos: [],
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
      [name]: name === "price" ? parseFloat(value) : value,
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
          label="Código"
          name="code"
          value={formData.code}
          onChange={handleChange}
          placeholder="Ej: PROP-001"
          required
        />
        <Select
          label="Tipo"
          name="type"
          value={formData.type}
          onChange={handleChange}
          options={PROPERTY_TYPES.map((t) => ({ label: t, value: t }))}
          required
        />
        <Input
          label="Precio"
          name="price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          placeholder="0.00"
          required
        />
        <Select
          label="Estado"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={PROPERTY_STATUSES.map((s) => ({ label: s, value: s }))}
          required
        />
        <Input
          label="Agente"
          name="agent"
          value={formData.agent}
          onChange={handleChange}
          placeholder="Nombre del agente"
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
      </div>

      <Input
        label="Dirección"
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Calle, Ciudad, Provincia"
        required
      />

      <div className="space-y-1.5 w-full">
        <label className="text-sm font-medium text-gray-700 ml-1">Descripción</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className="w-full bg-white border border-gray-200 rounded-xl py-2 px-3 text-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 placeholder:text-gray-400"
          placeholder="Describe los detalles de la propiedad..."
          required
        />
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-700 ml-1">Fotos</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {formData.photos?.map((photo, i) => (
            <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-gray-100 group">
              <img src={photo} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => setFormData(prev => ({ ...prev, photos: prev.photos?.filter((_, idx) => idx !== i) }))}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          <button
            type="button"
            className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 transition-all"
            onClick={() => {
              const url = prompt("Introduce la URL de la imagen (simulación de subida):");
              if (url) setFormData(prev => ({ ...prev, photos: [...(prev.photos || []), url] }));
            }}
          >
            <Plus className="w-6 h-6" />
            <span className="text-xs font-medium">Añadir</span>
          </button>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Button variant="outline" type="button" onClick={onCancel}>
          Cancelar
        </Button>
        <Button variant="primary" type="submit">
          {initialData ? "Guardar Cambios" : "Agregar Propiedad"}
        </Button>
      </div>
    </form>
  );
};
