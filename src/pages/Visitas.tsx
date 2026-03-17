import { useState, useMemo } from "react";
import { CalendarPlus } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { VisitFilters } from "../modules/visits/components/VisitFilters";
import { VisitTable } from "../modules/visits/components/VisitTable";
import { VisitForm } from "../modules/visits/components/VisitForm";
import { mockVisits } from "../modules/visits/mockData";
import type { Visit } from "../modules/visits/types";

const Visitas = () => {
  const [visits, setVisits] = useState<Visit[]>(mockVisits);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);
  
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [agent, setAgent] = useState("");
  const [status, setStatus] = useState("");

  const filteredVisits = useMemo(() => {
    return visits.filter((v) => {
      const matchesSearch = 
        v.client.toLowerCase().includes(search.toLowerCase()) ||
        v.property.toLowerCase().includes(search.toLowerCase());
      
      const matchesDate = !date || v.date === date;
      const matchesAgent = !agent || v.agent === agent;
      const matchesStatus = !status || v.status === status;

      return matchesSearch && matchesDate && matchesAgent && matchesStatus;
    });
  }, [visits, search, date, agent, status]);

  const handleAdd = () => {
    setSelectedVisit(null);
    setIsFormOpen(true);
  };

  const handleEdit = (v: Visit) => {
    setSelectedVisit(v);
    setIsFormOpen(true);
  };

  const handleDelete = (v: Visit) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar la visita del cliente ${v.client}?`)) {
      setVisits(prev => prev.filter(item => item.id !== v.id));
    }
  };

  const handleSubmit = (data: Partial<Visit>) => {
    if (selectedVisit) {
      setVisits(prev => prev.map(v => v.id === selectedVisit.id ? { ...v, ...data } as Visit : v));
    } else {
      const newVisit: Visit = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
      } as Visit;
      setVisits(prev => [newVisit, ...prev]);
    }
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Agenda de Visitas</h1>
          <p className="text-gray-500 text-sm">Gestiona y programa las visitas de clientes a las propiedades.</p>
        </div>
        <Button variant="primary" icon={CalendarPlus} onClick={handleAdd}>
          Agendar visita
        </Button>
      </div>

      <VisitFilters 
        onSearch={setSearch}
        onDateChange={setDate}
        onAgentChange={setAgent}
        onStatusChange={setStatus}
      />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <VisitTable 
          visits={filteredVisits}
          onView={(v) => console.log('View', v)}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedVisit ? "Editar Detalles de Visita" : "Programar Nueva Visita"}
        size="xl"
      >
        <VisitForm 
          initialData={selectedVisit}
          onSubmit={handleSubmit}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default Visitas;
