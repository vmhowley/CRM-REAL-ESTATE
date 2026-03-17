import type { Property } from "../types";
import { Badge } from "../../../components/ui/Badge";

interface PropertyDetailProps {
  property: Property;
}

export const PropertyDetail = ({ property }: PropertyDetailProps) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100 border border-gray-100">
          <img 
            src={property.photos[0]} 
            alt={property.code}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xl font-bold text-gray-900">{property.code}</h4>
            <Badge variant="info">{property.status}</Badge>
          </div>
          <p className="text-2xl font-bold text-blue-600">
            {new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(property.price)}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold">Tipo</p>
              <p className="text-sm text-gray-800 font-medium">{property.type}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold">Agente</p>
              <p className="text-sm text-gray-800 font-medium">{property.agent}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold">Fecha</p>
              <p className="text-sm text-gray-800 font-medium">{property.date}</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold">Dirección</p>
            <p className="text-sm text-gray-800 font-medium">{property.address}</p>
          </div>
        </div>
      </div>
      
      <div>
        <p className="text-xs text-gray-500 uppercase font-semibold mb-2">Descripción</p>
        <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
          {property.description}
        </p>
      </div>

      <div>
        <p className="text-xs text-gray-500 uppercase font-semibold mb-3">Fotos ({property.photos.length})</p>
        <div className="grid grid-cols-4 gap-4">
          {property.photos.map((photo, i) => (
            <div key={i} className="aspect-square rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
              <img src={photo} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
