import { 
  Home, 
  Users, 
  TrendingUp, 
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

const stats = [
  { 
    label: "Propiedades Activas", 
    value: "124", 
    change: "+12%", 
    trend: "up", 
    icon: Home,
    color: "bg-blue-500"
  },
  { 
    label: "Nuevos Clientes", 
    value: "48", 
    change: "+18%", 
    trend: "up", 
    icon: Users,
    color: "bg-green-500"
  },
  { 
    label: "Ventas este Mes", 
    value: "12", 
    change: "-4%", 
    trend: "down", 
    icon: TrendingUp,
    color: "bg-purple-500"
  },
  { 
    label: "Visitas Pendientes", 
    value: "25", 
    change: "+5%", 
    trend: "up", 
    icon: Clock,
    color: "bg-orange-500"
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Buenos días, Juan</h1>
        <p className="text-gray-500">Aquí tienes un resumen de lo que está pasando hoy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-2 rounded-lg`}>
                <stat.icon className="text-white w-5 h-5" />
              </div>
              <div className={`flex items-center text-xs font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3 ml-1" /> : <ArrowDownRight className="w-3 h-3 ml-1" />}
              </div>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800">Actividad Reciente</h3>
            <button className="text-sm text-blue-600 font-medium hover:underline">Ver todo</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Home className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">Nueva propiedad registrada</p>
                  <p className="text-xs text-gray-500">Calle Mayor 12, Madrid • Hace 2 horas</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">450.000€</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Próximas Visitas</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 p-3 rounded-xl border border-gray-50">
                <div className="flex flex-col items-center justify-center w-12 py-2 bg-gray-50 rounded-lg">
                  <span className="text-xs font-bold text-blue-600 uppercase">Mar</span>
                  <span className="text-lg font-bold text-gray-800">1{i}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">Visita: Apartamento Centro</p>
                  <p className="text-xs text-gray-500">10:30 AM • Con Carlos Ruiz</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
