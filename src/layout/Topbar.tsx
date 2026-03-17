import { Search, Bell, Menu } from "lucide-react";

export const Topbar = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar propiedades, clientes o más..."
            className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
        <div className="h-4 w-[1px] bg-gray-200 mx-2"></div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700 hidden sm:block">ES</span>
          <button className="md:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-full">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};
