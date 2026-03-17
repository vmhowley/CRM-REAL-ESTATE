import { Search } from "lucide-react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { OPERATION_TYPES, OPERATION_STATUSES } from "../types";

interface OperationFiltersProps {
  onSearch: (value: string) => void;
  onTypeChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onAgentChange: (value: string) => void;
  onDateChange: (value: string) => void;
}

export const OperationFilters = ({
  onSearch,
  onTypeChange,
  onStatusChange,
  onAgentChange,
  onDateChange,
}: OperationFiltersProps) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-end">
      <div className="flex-1 w-full">
        <Input
          placeholder="Buscar por propiedad o cliente..."
          icon={<Search className="w-4 h-4" />}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <div className="w-full md:w-36">
        <Select
          label="Tipo"
          options={[
            { label: "Todos", value: "" },
            ...OPERATION_TYPES.map(t => ({ label: t, value: t }))
          ]}
          onChange={(e) => onTypeChange(e.target.value)}
        />
      </div>
      <div className="w-full md:w-40">
        <Select
          label="Estado"
          options={[
            { label: "Todos", value: "" },
            ...OPERATION_STATUSES.map(s => ({ label: s, value: s }))
          ]}
          onChange={(e) => onStatusChange(e.target.value)}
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
