import { useState, useMemo } from "react";
import { PlusCircle } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { OperationFilters } from "../modules/operations/components/OperationFilters";
import { OperationTable } from "../modules/operations/components/OperationTable";
import { OperationForm } from "../modules/operations/components/OperationForm";
import { OperationDetail } from "../modules/operations/components/OperationDetail";
import { mockOperations } from "../modules/operations/mockData";
import type { Operation } from "../modules/operations/types";

const Operaciones = () => {
  const [operations, setOperations] = useState<Operation[]>(mockOperations);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedOperation, setSelectedOperation] = useState<Operation | null>(null);
  
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [agent, setAgent] = useState("");
  const [date, setDate] = useState("");

  const filteredOperations = useMemo(() => {
    return operations.filter((o) => {
      const matchesSearch = 
        o.property.toLowerCase().includes(search.toLowerCase()) ||
        o.client.toLowerCase().includes(search.toLowerCase());
      
      const matchesType = !type || o.type === type;
      const matchesStatus = !status || o.status === status;
      const matchesAgent = !agent || o.agent === agent;
      const matchesDate = !date || o.date === date;

      return matchesSearch && matchesType && matchesStatus && matchesAgent && matchesDate;
    });
  }, [operations, search, type, status, agent, date]);

  const handleAdd = () => {
    setSelectedOperation(null);
    setIsFormOpen(true);
  };

  const handleEdit = (o: Operation) => {
    setSelectedOperation(o);
    setIsFormOpen(true);
  };

  const handleView = (o: Operation) => {
    setSelectedOperation(o);
    setIsDetailOpen(true);
  };

  const handleDelete = (o: Operation) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar la operación #${o.id}?`)) {
      setOperations(prev => prev.filter(item => item.id !== o.id));
    }
  };

  const handleSubmit = (data: Partial<Operation>) => {
    if (selectedOperation) {
      setOperations(prev => prev.map(o => o.id === selectedOperation.id ? { ...o, ...data } as Operation : o));
    } else {
      const newOperation: Operation = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
      } as Operation;
      setOperations(prev => [newOperation, ...prev]);
    }
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Historial de Operaciones</h1>
          <p className="text-gray-500 text-sm">Registro detallado de ventas, alquileres y comisiones generadas.</p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={handleAdd}>
          Nueva operación
        </Button>
      </div>

      <OperationFilters 
        onSearch={setSearch}
        onTypeChange={setType}
        onStatusChange={setStatus}
        onAgentChange={setAgent}
        onDateChange={setDate}
      />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <OperationTable 
            operations={filteredOperations}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedOperation ? "Editar Operación" : "Registrar Nueva Operación"}
        size="xl"
      >
        <OperationForm 
          initialData={selectedOperation}
          onSubmit={handleSubmit}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Detalles de la Operación"
        size="lg"
      >
        {selectedOperation && <OperationDetail operation={selectedOperation} />}
      </Modal>
    </div>
  );
};

export default Operaciones;
