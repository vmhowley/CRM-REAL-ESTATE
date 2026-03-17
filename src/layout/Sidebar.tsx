import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Home, 
  Users, 
  Calendar, 
  Briefcase, 
  UserCog, 
  BarChart3, 
  Settings,
  Building2
} from "lucide-react";
import { cn } from "../utils/cn";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Home, label: "Propiedades", href: "/propiedades" },
  { icon: Users, label: "Clientes", href: "/clientes" },
  { icon: Calendar, label: "Visitas", href: "/visitas" },
  { icon: Briefcase, label: "Operaciones", href: "/operaciones" },
  { icon: UserCog, label: "Usuarios", href: "/usuarios" },
  { icon: BarChart3, label: "Reportes", href: "/reportes" },
  { icon: Settings, label: "Configuración", href: "/configuracion" },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen w-64 bg-white border-r border-gray-200 shadow-sm">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Building2 className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold text-gray-800 tracking-tight">RealCRM</span>
      </div>
      
      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.label}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-sm font-medium",
                isActive 
                  ? "bg-blue-50 text-blue-600" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"
              )} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-xs">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-gray-800 truncate">Juan Doe</p>
            <p className="text-xs text-gray-500 truncate">Administrador</p>
          </div>
        </div>
      </div>
    </div>
  );
};
