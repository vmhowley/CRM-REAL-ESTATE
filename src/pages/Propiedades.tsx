import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { PropertyFilters } from "../modules/properties/components/PropertyFilters";
import { PropertyTable } from "../modules/properties/components/PropertyTable";
import { PropertyForm } from "../modules/properties/components/PropertyForm";
import { PropertyDetail } from "../modules/properties/components/PropertyDetail";
import { mockProperties } from "../modules/properties/mockData";
import type { Property } from "../modules/properties/types";

const Propiedades = () => {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [agent, setAgent] = useState("");

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchesSearch = 
        p.code.toLowerCase().includes(search.toLowerCase()) ||
        p.address.toLowerCase().includes(search.toLowerCase()) ||
        p.agent.toLowerCase().includes(search.toLowerCase());
      
      const matchesType = !type || p.type === type;
      const matchesStatus = !status || p.status === status;
      const matchesAgent = !agent || p.agent === agent;

      return matchesSearch && matchesType && matchesStatus && matchesAgent;
    });
  }, [properties, search, type, status, agent]);

  const handleAdd = () => {
    setSelectedProperty(null);
    setIsFormOpen(true);
  };

  const handleEdit = (p: Property) => {
    setSelectedProperty(p);
    setIsFormOpen(true);
  };

  const handleView = (p: Property) => {
    setSelectedProperty(p);
    setIsDetailOpen(true);
  };

  const handleDelete = (p: Property) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar la propiedad ${p.code}?`)) {
      setProperties(prev => prev.filter(item => item.id !== p.id));
    }
  };

  const handleSubmit = (data: Partial<Property>) => {
    if (selectedProperty) {
      setProperties(prev => prev.map(p => p.id === selectedProperty.id ? { ...p, ...data } as Property : p));
    } else {
      const newProperty: Property = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
      } as Property;
      setProperties(prev => [newProperty, ...prev]);
    }
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Listado de Propiedades</h1>
          <p className="text-gray-500 text-sm">Gestiona y administra todas las propiedades del sistema.</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={handleAdd}>
          Agregar propiedad
        </Button>
      </div>

      <PropertyFilters 
        onSearch={setSearch}
        onTypeChange={setType}
        onStatusChange={setStatus}
        onAgentChange={setAgent}
      />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <PropertyTable 
          properties={filteredProperties}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedProperty ? "Editar Propiedad" : "Nueva Propiedad"}
        size="xl"
      >
        <PropertyForm 
          initialData={selectedProperty}
          onSubmit={handleSubmit}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Detalles de la Propiedad"
        size="lg"
      >
        {selectedProperty && <PropertyDetail property={selectedProperty} />}
      </Modal>
    </div>
  );
};

export default Propiedades;
