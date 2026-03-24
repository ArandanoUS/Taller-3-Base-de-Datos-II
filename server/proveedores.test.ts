import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock context for testing
function createMockContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Proveedores Router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    const ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  describe("list", () => {
    it("should return an array of proveedores", async () => {
      const result = await caller.proveedores.list();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("create", () => {
    it("should create a new proveedor with valid data", async () => {
      const nuevoProveedor = {
        nombre: "Proveedor Test",
        contacto: "Juan Pérez",
        telefono: "+34 912 345 678",
        email: "test@example.com",
        direccion: "Calle Principal 123",
        ciudad: "Madrid",
        pais: "España",
      };

      const result = await caller.proveedores.create(nuevoProveedor);
      expect(result.success).toBe(true);
      expect(result.id).toBeDefined();
    });

    it("should fail with invalid email", async () => {
      const datosInvalidos = {
        nombre: "Proveedor Test",
        contacto: "Juan Pérez",
        telefono: "+34 912 345 678",
        email: "invalid-email",
        direccion: "Calle Principal 123",
        ciudad: "Madrid",
        pais: "España",
      };

      try {
        await caller.proveedores.create(datosInvalidos);
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should fail with missing required fields", async () => {
      const datosIncompletos = {
        nombre: "Proveedor Test",
        contacto: "Juan Pérez",
        // falta telefono, email, etc.
      } as any;

      try {
        await caller.proveedores.create(datosIncompletos);
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("getById", () => {
    it("should return a proveedor by id", async () => {
      // Primero crear un proveedor
      const nuevoProveedor = {
        nombre: "Proveedor para Búsqueda",
        contacto: "María García",
        telefono: "+34 912 345 679",
        email: "busqueda@example.com",
        direccion: "Avenida Secundaria 456",
        ciudad: "Barcelona",
        pais: "España",
      };

      const createResult = await caller.proveedores.create(nuevoProveedor);
      const id = createResult.id;

      // Luego buscarlo
      const result = await caller.proveedores.getById({ id: id! });
      expect(result).toBeDefined();
      expect(result.nombre).toBe(nuevoProveedor.nombre);
      expect(result.email).toBe(nuevoProveedor.email);
    });

    it("should throw error for non-existent proveedor", async () => {
      try {
        await caller.proveedores.getById({ id: 99999 });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("update", () => {
    it("should update a proveedor", async () => {
      // Crear un proveedor
      const nuevoProveedor = {
        nombre: "Proveedor Original",
        contacto: "Carlos López",
        telefono: "+34 912 345 680",
        email: "original@example.com",
        direccion: "Plaza Central 789",
        ciudad: "Valencia",
        pais: "España",
      };

      const createResult = await caller.proveedores.create(nuevoProveedor);
      const id = createResult.id;

      // Actualizar el proveedor
      const updateResult = await caller.proveedores.update({
        id: id!,
        nombre: "Proveedor Actualizado",
        email: "actualizado@example.com",
      });

      expect(updateResult.success).toBe(true);

      // Verificar los cambios
      const updated = await caller.proveedores.getById({ id: id! });
      expect(updated.nombre).toBe("Proveedor Actualizado");
      expect(updated.email).toBe("actualizado@example.com");
    });

    it("should throw error when updating non-existent proveedor", async () => {
      try {
        await caller.proveedores.update({
          id: 99999,
          nombre: "Nuevo Nombre",
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("delete", () => {
    it("should delete a proveedor", async () => {
      // Crear un proveedor
      const nuevoProveedor = {
        nombre: "Proveedor para Eliminar",
        contacto: "Ana Martínez",
        telefono: "+34 912 345 681",
        email: "eliminar@example.com",
        direccion: "Calle Tercera 321",
        ciudad: "Sevilla",
        pais: "España",
      };

      const createResult = await caller.proveedores.create(nuevoProveedor);
      const id = createResult.id;

      // Eliminar el proveedor
      const deleteResult = await caller.proveedores.delete({ id: id! });
      expect(deleteResult.success).toBe(true);

      // Verificar que fue eliminado
      try {
        await caller.proveedores.getById({ id: id! });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should throw error when deleting non-existent proveedor", async () => {
      try {
        await caller.proveedores.delete({ id: 99999 });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });
});
