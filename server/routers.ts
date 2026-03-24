import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getAllProveedores, getProveedorById, createProveedor, updateProveedor, deleteProveedor } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  proveedores: router({
    list: publicProcedure.query(async () => {
      return await getAllProveedores();
    }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const proveedor = await getProveedorById(input.id);
        if (!proveedor) {
          throw new Error(`Proveedor con ID ${input.id} no encontrado`);
        }
        return proveedor;
      }),

    create: publicProcedure
      .input(z.object({
        nombre: z.string().min(1, "El nombre es requerido"),
        contacto: z.string().min(1, "El contacto es requerido"),
        telefono: z.string().min(1, "El teléfono es requerido"),
        email: z.string().email("Email inválido"),
        direccion: z.string().min(1, "La dirección es requerida"),
        ciudad: z.string().min(1, "La ciudad es requerida"),
        pais: z.string().min(1, "El país es requerido"),
      }))
      .mutation(async ({ input }) => {
        await createProveedor(input);
        const proveedores = await getAllProveedores();
        const nuevoProveedor = proveedores[proveedores.length - 1];
        return { success: true, id: nuevoProveedor?.id };
      }),

    update: publicProcedure
      .input(z.object({
        id: z.number(),
        nombre: z.string().min(1).optional(),
        contacto: z.string().min(1).optional(),
        telefono: z.string().min(1).optional(),
        email: z.string().email().optional(),
        direccion: z.string().min(1).optional(),
        ciudad: z.string().min(1).optional(),
        pais: z.string().min(1).optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        const proveedor = await getProveedorById(id);
        if (!proveedor) {
          throw new Error(`Proveedor con ID ${id} no encontrado`);
        }
        await updateProveedor(id, data);
        return { success: true };
      }),

    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const proveedor = await getProveedorById(input.id);
        if (!proveedor) {
          throw new Error(`Proveedor con ID ${input.id} no encontrado`);
        }
        await deleteProveedor(input.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
