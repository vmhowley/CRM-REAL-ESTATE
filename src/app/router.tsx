import { createBrowserRouter } from "react-router-dom"
import MainLayout from "../layout/MainLayout"
import Dashboard from "../pages/Dashboard"
import Propiedades from "../pages/Propiedades"
import Clientes from "../pages/Clientes"
import Visitas from "../pages/Visitas"
import Operaciones from "../pages/Operaciones"
import Usuarios from "../pages/Usuarios"
import Reportes from "../pages/Reportes"
import Configuracion from "../pages/Configuracion"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { index: true, element: <Dashboard /> },
            { path: "propiedades", element: <Propiedades /> },
            { path: "clientes", element: <Clientes /> },
            { path: "visitas", element: <Visitas /> },
            { path: "operaciones", element: <Operaciones /> },
            { path: "usuarios", element: <Usuarios /> },
            { path: "reportes", element: <Reportes /> },
            { path: "configuracion", element: <Configuracion /> },
        ],
    },
])
