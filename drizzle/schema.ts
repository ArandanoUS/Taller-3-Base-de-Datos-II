import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Tabla de proveedores para gestionar información de proveedores
 */
export const proveedores = mysqlTable("proveedores", {
  id: int("id").autoincrement().primaryKey(),
  nombre: varchar("nombre", { length: 255 }).notNull(),
  contacto: varchar("contacto", { length: 255 }).notNull(),
  telefono: varchar("telefono", { length: 20 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  direccion: text("direccion").notNull(),
  ciudad: varchar("ciudad", { length: 100 }).notNull(),
  pais: varchar("pais", { length: 100 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Proveedor = typeof proveedores.$inferSelect;
export type InsertProveedor = typeof proveedores.$inferInsert;

/**
 * Tabla de productos para el caso de uso de inventario
 */
export const productos = mysqlTable("productos", {
  id: int("id").autoincrement().primaryKey(),
  nombre: varchar("nombre", { length: 255 }).notNull(),
  descripcion: text("descripcion"),
  proveedorId: int("proveedorId").notNull(),
  precio: int("precio").notNull(), // en centavos para evitar decimales
  sku: varchar("sku", { length: 100 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Producto = typeof productos.$inferSelect;
export type InsertProducto = typeof productos.$inferInsert;

/**
 * Tabla de inventario para rastrear stock de productos
 */
export const inventario = mysqlTable("inventario", {
  id: int("id").autoincrement().primaryKey(),
  productoId: int("productoId").notNull(),
  cantidad: int("cantidad").notNull().default(0),
  cantidadMinima: int("cantidadMinima").notNull().default(10),
  ubicacion: varchar("ubicacion", { length: 255 }),
  ultimaActualizacion: timestamp("ultimaActualizacion").defaultNow().onUpdateNow().notNull(),
});

export type Inventario = typeof inventario.$inferSelect;
export type InsertInventario = typeof inventario.$inferInsert;