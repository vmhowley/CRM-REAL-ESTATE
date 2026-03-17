import { useState, useMemo } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { ClientFilters } from "../modules/clients/components/ClientFilters";
import { ClientTable } from "../modules/clients/components/ClientTable";
import { ClientForm } from "../modules/clients/components/ClientForm";
import { ClientDetail } from "../modules/clients/components/ClientDetail";
import { mockClients } from "../modules/clients/mockData";
import type { Client } from "../modules/clients/types";

const Clientes = () => {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  
  const [search, setSearch] = useState("");
  const [interest, setInterest] = useState("");
  const [agent, setAgent] = useState("");
  const [date, setDate] = useState("");

  const filteredClients = useMemo(() => {
    return clients.filter((c) => {
      const matchesSearch = 
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.toLowerCase().includes(search.toLowerCase());
      
      const matchesInterest = !interest || c.interest === interest;
      const matchesAgent = !agent || c.agent === agent;
      const matchesDate = !date || c.date === date;

      return matchesSearch && matchesInterest && matchesAgent && matchesDate;
    });
  }, [clients, search, interest, agent, date]);

  const handleAdd = () => {
    setSelectedClient(null);
    setIsFormOpen(true);
  };

  const handleEdit = (c: Client) => {
    setSelectedClient(c);
    setIsFormOpen(true);
  };

  const handleView = (c: Client) => {
    setSelectedClient(c);
    setIsDetailOpen(true);
  };

  const handleDelete = (c: Client) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar al cliente ${c.name}?`)) {
      setClients(prev => prev.filter(item => item.id !== c.id));
    }
  };

  const handleSubmit = (data: Partial<Client>) => {
    if (selectedClient) {
      setClients(prev => prev.map(c => c.id === selectedClient.id ? { ...c, ...data } as Client : c));
    } else {
      const newClient: Client = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
      } as Client;
      setClients(prev => [newClient, ...prev]);
    }
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Clientes</h1>
          <p className="text-gray-500 text-sm">Administra la base de datos de prospectos y clientes de la inmobiliaria.</p>
        </div>
        <Button variant="primary" icon={UserPlus} onClick={handleAdd}>
          Agregar cliente
        </Button>
      </div>

      <ClientFilters 
        onSearch={setSearch}
        onInterestChange={setInterest}
        onAgentChange={setAgent}
        onDateChange={setDate}
      />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <ClientTable 
          clients={filteredClients}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedClient ? "Editar Cliente" : "Nuevo Registro de Cliente"}
        size="xl"
      >
        <ClientForm 
          initialData={selectedClient}
          onSubmit={handleSubmit}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Ficha del Cliente"
        size="lg"
      >
        {selectedClient && <ClientDetail client={selectedClient} />}
      </Modal>
    </div>
  );
};

export default Clientes;
