import { Search } from "lucide-react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { CLIENT_INTERESTS } from "../types";

interface ClientFiltersProps {
  onSearch: (value: string) => void;
  onInterestChange: (value: string) => void;
  onAgentChange: (value: string) => void;
  onDateChange: (value: string) => void;
}

export const ClientFilters = ({
  onSearch,
  onInterestChange,
  onAgentChange,
  onDateChange,
}: ClientFiltersProps) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-end">
      <div className="flex-1 w-full">
        <Input
          placeholder="Buscar por nombre, correo o teléfono..."
          icon={<Search className="w-4 h-4" />}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <div className="w-full md:w-48">
        <Select
          label="Interés"
          options={[
            { label: "Todos", value: "" },
            ...CLIENT_INTERESTS.map(i => ({ label: i, value: i }))
          ]}
          onChange={(e) => onInterestChange(e.target.value)}
        />
      </div>
      <div className="w-full md:w-48">
        <Select
          label="Agente"
          options={[
            { label: "Todos", value: "" },
            { label: "Carlos Ruiz", value: "Carlos Ruiz" },
            { label: "Ana Martínez", value: "Ana Martínez" },
            { label: "Roberto Gómez", value: "Roberto Gómez" },
          ]}
          onChange={(e) => onAgentChange(e.target.value)}
        />
      </div>
      <div className="w-full md:w-48">
        <Input
          label="Fecha"
          type="date"
          onChange={(e) => onDateChange(e.target.value)}
        />
      </div>
    </div>
  );
};
