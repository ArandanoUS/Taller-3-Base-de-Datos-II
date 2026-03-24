import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Loader2, Trash2, Edit2, Plus } from "lucide-react";

interface FormData {
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  direccion: string;
  ciudad: string;
  pais: string;
}

const initialFormData: FormData = {
  nombre: "",
  contacto: "",
  telefono: "",
  email: "",
  direccion: "",
  ciudad: "",
  pais: "",
};

export default function Proveedores() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Queries y mutations
  const { data: proveedores = [], isLoading, refetch } = trpc.proveedores.list.useQuery();
  const createMutation = trpc.proveedores.create.useMutation();
  const updateMutation = trpc.proveedores.update.useMutation();
  const deleteMutation = trpc.proveedores.delete.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setEditingId(null);
  };

  const handleOpenDialog = (proveedor?: (typeof proveedores)[0]) => {
    if (proveedor) {
      setFormData({
        nombre: proveedor.nombre,
        contacto: proveedor.contacto,
        telefono: proveedor.telefono,
        email: proveedor.email,
        direccion: proveedor.direccion,
        ciudad: proveedor.ciudad,
        pais: proveedor.pais,
      });
      setEditingId(proveedor.id);
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    resetForm();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          ...formData,
        });
        toast.success("Proveedor actualizado correctamente");
      } else {
        await createMutation.mutateAsync(formData);
        toast.success("Proveedor creado correctamente");
      }
      handleCloseDialog();
      refetch();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Error al guardar proveedor"
      );
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Está seguro de que desea eliminar este proveedor?")) {
      return;
    }

    try {
      await deleteMutation.mutateAsync({ id });
      toast.success("Proveedor eliminado correctamente");
      refetch();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Error al eliminar proveedor"
      );
    }
  };

  const filteredProveedores = proveedores.filter(p =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.ciudad.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Gestión de Proveedores
          </h1>
          <p className="text-slate-600">
            Administra la información de todos tus proveedores
          </p>
        </div>

        {/* Controls */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <Input
            placeholder="Buscar por nombre, email o ciudad..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
          />
          <Button
            onClick={() => handleOpenDialog()}
            className="gap-2 bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Nuevo Proveedor
          </Button>
        </div>

        {/* Table Card */}
        <Card className="overflow-hidden shadow-lg">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          ) : filteredProveedores.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-500">
              <p className="text-lg font-medium mb-2">No hay proveedores</p>
              <p className="text-sm">
                Haz clic en "Nuevo Proveedor" para agregar uno
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-100 border-b border-slate-200">
                  <TableRow>
                    <TableHead className="font-semibold text-slate-900">
                      Nombre
                    </TableHead>
                    <TableHead className="font-semibold text-slate-900">
                      Contacto
                    </TableHead>
                    <TableHead className="font-semibold text-slate-900">
                      Email
                    </TableHead>
                    <TableHead className="font-semibold text-slate-900">
                      Teléfono
                    </TableHead>
                    <TableHead className="font-semibold text-slate-900">
                      Ciudad
                    </TableHead>
                    <TableHead className="font-semibold text-slate-900">
                      País
                    </TableHead>
                    <TableHead className="font-semibold text-slate-900 text-right">
                      Acciones
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProveedores.map((proveedor) => (
                    <TableRow
                      key={proveedor.id}
                      className="hover:bg-slate-50 border-b border-slate-200"
                    >
                      <TableCell className="font-medium text-slate-900">
                        {proveedor.nombre}
                      </TableCell>
                      <TableCell className="text-slate-700">
                        {proveedor.contacto}
                      </TableCell>
                      <TableCell className="text-slate-700">
                        {proveedor.email}
                      </TableCell>
                      <TableCell className="text-slate-700">
                        {proveedor.telefono}
                      </TableCell>
                      <TableCell className="text-slate-700">
                        {proveedor.ciudad}
                      </TableCell>
                      <TableCell className="text-slate-700">
                        {proveedor.pais}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenDialog(proveedor)}
                            className="text-blue-600 hover:bg-blue-50"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(proveedor.id)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>

        {/* Dialog para crear/editar */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingId ? "Editar Proveedor" : "Nuevo Proveedor"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Nombre *
                  </label>
                  <Input
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    placeholder="Nombre de la empresa"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Contacto *
                  </label>
                  <Input
                    name="contacto"
                    value={formData.contacto}
                    onChange={handleInputChange}
                    placeholder="Nombre del contacto"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Teléfono *
                  </label>
                  <Input
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    placeholder="+34 912 345 678"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email *
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="email@example.com"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Dirección *
                  </label>
                  <Input
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleInputChange}
                    placeholder="Calle Principal 123"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Ciudad *
                  </label>
                  <Input
                    name="ciudad"
                    value={formData.ciudad}
                    onChange={handleInputChange}
                    placeholder="Madrid"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    País *
                  </label>
                  <Input
                    name="pais"
                    value={formData.pais}
                    onChange={handleInputChange}
                    placeholder="España"
                    required
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseDialog}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={
                    createMutation.isPending || updateMutation.isPending
                  }
                >
                  {createMutation.isPending || updateMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Guardando...
                    </>
                  ) : (
                    "Guardar"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
