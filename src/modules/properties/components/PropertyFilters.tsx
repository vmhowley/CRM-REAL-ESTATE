import { Search } from "lucide-react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { PROPERTY_TYPES, PROPERTY_STATUSES } from "../types";

interface PropertyFiltersProps {
  onSearch: (value: string) => void;
  onTypeChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onAgentChange: (value: string) => void;
}

export const PropertyFilters = ({
  onSearch,
  onTypeChange,
  onStatusChange,
  onAgentChange,
}: PropertyFiltersProps) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-end">
      <div className="flex-1 w-full">
        <Input
          placeholder="Buscar por código, dirección o agente..."
          icon={<Search className="w-4 h-4" />}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <div className="w-full md:w-48">
        <Select
          label="Tipo"
          options={[
            { label: "Todos los tipos", value: "" },
            ...PROPERTY_TYPES.map(t => ({ label: t, value: t }))
          ]}
          onChange={(e) => onTypeChange(e.target.value)}
        />
      </div>
      <div className="w-full md:w-48">
        <Select
          label="Estado"
          options={[
            { label: "Todos los estados", value: "" },
            ...PROPERTY_STATUSES.map(s => ({ label: s, value: s }))
          ]}
          onChange={(e) => onStatusChange(e.target.value)}
        />
      </div>
      <div className="w-full md:w-48">
        <Select
          label="Agente"
          options={[
            { label: "Todos los agentes", value: "" },
            { label: "Carlos Ruiz", value: "Carlos Ruiz" },
            { label: "Ana Martínez", value: "Ana Martínez" },
            { label: "Roberto Gómez", value: "Roberto Gómez" },
          ]}
          onChange={(e) => onAgentChange(e.target.value)}
        />
      </div>
    </div>
  );
};
