import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowRight, Database, Zap, BarChart3 } from "lucide-react";

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">API Proveedores</h1>
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => navigate("/proveedores")}
            >
              Ir a Proveedores
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">
            Sistema de Gestión de Proveedores
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            API REST completa con operaciones CRUD para administrar información de proveedores,
            integración con inventario y gestión de productos.
          </p>
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 gap-2"
            onClick={() => navigate("/proveedores")}
          >
            Acceder a Gestión de Proveedores
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <Database className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Base de Datos Robusta
            </h3>
            <p className="text-slate-600">
              Almacenamiento persistente con tablas optimizadas para proveedores,
              productos e inventario.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <Zap className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              API REST Completa
            </h3>
            <p className="text-slate-600">
              Endpoints para crear, leer, actualizar y eliminar proveedores
              con validación de datos.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <BarChart3 className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Interfaz Intuitiva
            </h3>
            <p className="text-slate-600">
              Panel visual para gestionar proveedores sin necesidad de herramientas
              externas como Postman.
            </p>
          </Card>
        </div>

        {/* API Endpoints */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">
            Endpoints Disponibles
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border-l-4 border-green-500 pl-4">
              <p className="font-mono text-green-600 font-bold">GET /api/trpc/proveedores.list</p>
              <p className="text-slate-600 text-sm mt-1">Obtener lista de todos los proveedores</p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="font-mono text-blue-600 font-bold">GET /api/trpc/proveedores.getById</p>
              <p className="text-slate-600 text-sm mt-1">Obtener proveedor por ID</p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4">
              <p className="font-mono text-yellow-600 font-bold">POST /api/trpc/proveedores.create</p>
              <p className="text-slate-600 text-sm mt-1">Crear nuevo proveedor</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <p className="font-mono text-purple-600 font-bold">PUT /api/trpc/proveedores.update</p>
              <p className="text-slate-600 text-sm mt-1">Actualizar proveedor existente</p>
            </div>
            <div className="border-l-4 border-red-500 pl-4">
              <p className="font-mono text-red-600 font-bold">DELETE /api/trpc/proveedores.delete</p>
              <p className="text-slate-600 text-sm mt-1">Eliminar proveedor</p>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
          <h3 className="text-xl font-bold text-blue-900 mb-4">
            Sobre esta API
          </h3>
          <ul className="text-blue-800 space-y-2">
            <li>✓ Desarrollada con tRPC, Express y MySQL</li>
            <li>✓ Validación de datos con Zod</li>
            <li>✓ Tests unitarios incluidos</li>
            <li>✓ Documentación completa en Postman</li>
            <li>✓ Caso de uso integrado: Sistema de Gestión de Inventario</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
