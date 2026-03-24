# Caso de Uso: Sistema de Gestión de Inventario

## Descripción General

Este documento describe cómo la API de Proveedores se integra con un sistema completo de gestión de inventario. El sistema permite rastrear productos de múltiples proveedores, gestionar niveles de stock y generar reportes de disponibilidad.

## Escenario de Negocio

Una empresa de distribución necesita gestionar proveedores de diversos productos y mantener un control preciso del inventario. El sistema debe permitir:

1. Registrar y mantener información actualizada de proveedores
2. Asociar productos a proveedores específicos
3. Rastrear el stock disponible de cada producto
4. Alertar cuando el inventario cae por debajo del mínimo
5. Consultar rápidamente qué proveedor suministra un producto específico

## Estructura de Datos Integrada

### Relaciones entre Tablas

```
┌─────────────────┐
│   proveedores   │
│─────────────────│
│ id (PK)         │
│ nombre          │
│ contacto        │
│ telefono        │
│ email           │
│ direccion       │
│ ciudad          │
│ pais            │
│ createdAt       │
│ updatedAt       │
└────────┬────────┘
         │ (1:N)
         │
┌────────▼──────────────┐
│     productos         │
│───────────────────────│
│ id (PK)               │
│ nombre                │
│ descripcion           │
│ proveedorId (FK)      │
│ precio                │
│ sku (UNIQUE)          │
│ createdAt             │
│ updatedAt             │
└────────┬──────────────┘
         │ (1:1)
         │
┌────────▼──────────────┐
│     inventario        │
│───────────────────────│
│ id (PK)               │
│ productoId (FK)       │
│ cantidad              │
│ cantidadMinima        │
│ ubicacion             │
│ ultimaActualizacion   │
└───────────────────────┘
```

## Tablas del Sistema

### 1. Tabla: proveedores

Almacena información de los proveedores.

```sql
CREATE TABLE proveedores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  contacto VARCHAR(255) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  email VARCHAR(320) NOT NULL,
  direccion TEXT NOT NULL,
  ciudad VARCHAR(100) NOT NULL,
  pais VARCHAR(100) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. Tabla: productos

Almacena información de productos y su relación con proveedores.

```sql
CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  descripcion TEXT,
  proveedorId INT NOT NULL,
  precio INT NOT NULL,
  sku VARCHAR(100) NOT NULL UNIQUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (proveedorId) REFERENCES proveedores(id)
);
```

### 3. Tabla: inventario

Rastrea el stock disponible de cada producto.

```sql
CREATE TABLE inventario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  productoId INT NOT NULL,
  cantidad INT NOT NULL DEFAULT 0,
  cantidadMinima INT NOT NULL DEFAULT 10,
  ubicacion VARCHAR(255),
  ultimaActualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (productoId) REFERENCES productos(id)
);
```

## Flujos de Trabajo

### Flujo 1: Registrar un Nuevo Proveedor y sus Productos

**Objetivo:** Agregar un nuevo proveedor y registrar sus productos en el sistema.

**Pasos:**

1. **Crear el Proveedor**
   ```bash
   POST /api/trpc/proveedores.create
   {
     "nombre": "Electrónica Global",
     "contacto": "Pedro Martínez",
     "telefono": "+34 915 678 901",
     "email": "pedro@electronicaglobal.com",
     "direccion": "Polígono Industrial Sur 45",
     "ciudad": "Sevilla",
     "pais": "España"
   }
   ```
   **Respuesta:** `{ "success": true, "id": 5 }`

2. **Registrar Productos del Proveedor**
   
   Producto 1: Procesador Intel
   ```bash
   POST /api/trpc/productos.create
   {
     "nombre": "Procesador Intel Core i7",
     "descripcion": "Procesador de última generación",
     "proveedorId": 5,
     "precio": 35000,  // En centavos: $350.00
     "sku": "INTEL-I7-12700K"
   }
   ```

   Producto 2: Memoria RAM
   ```bash
   POST /api/trpc/productos.create
   {
     "nombre": "Memoria RAM 16GB DDR4",
     "descripcion": "Memoria RAM de alto rendimiento",
     "proveedorId": 5,
     "precio": 8000,  // En centavos: $80.00
     "sku": "RAM-DDR4-16GB"
   }
   ```

3. **Inicializar Inventario**
   
   ```bash
   POST /api/trpc/inventario.create
   {
     "productoId": 1,
     "cantidad": 50,
     "cantidadMinima": 10,
     "ubicacion": "Almacén A - Estante 3"
   }
   ```

### Flujo 2: Consultar Disponibilidad de Producto

**Objetivo:** Verificar si un producto está disponible y obtener información del proveedor.

**Pasos:**

1. **Buscar Producto por SKU**
   ```bash
   GET /api/trpc/productos.getBySku?input={"sku":"INTEL-I7-12700K"}
   ```
   **Respuesta:**
   ```json
   {
     "id": 1,
     "nombre": "Procesador Intel Core i7",
     "proveedorId": 5,
     "precio": 35000,
     "sku": "INTEL-I7-12700K"
   }
   ```

2. **Consultar Inventario**
   ```bash
   GET /api/trpc/inventario.getByProducto?input={"productoId":1}
   ```
   **Respuesta:**
   ```json
   {
     "id": 1,
     "productoId": 1,
     "cantidad": 50,
     "cantidadMinima": 10,
     "ubicacion": "Almacén A - Estante 3",
     "ultimaActualizacion": "2026-03-19T10:30:00.000Z"
   }
   ```

3. **Obtener Información del Proveedor**
   ```bash
   GET /api/trpc/proveedores.getById?input={"id":5}
   ```
   **Respuesta:**
   ```json
   {
     "id": 5,
     "nombre": "Electrónica Global",
     "contacto": "Pedro Martínez",
     "telefono": "+34 915 678 901",
     "email": "pedro@electronicaglobal.com",
     "direccion": "Polígono Industrial Sur 45",
     "ciudad": "Sevilla",
     "pais": "España"
   }
   ```

### Flujo 3: Actualizar Stock Después de una Venta

**Objetivo:** Reducir el inventario cuando se vende un producto.

**Pasos:**

1. **Verificar Stock Actual**
   ```bash
   GET /api/trpc/inventario.getByProducto?input={"productoId":1}
   ```
   Stock actual: 50 unidades

2. **Actualizar Inventario (Venta de 5 unidades)**
   ```bash
   PUT /api/trpc/inventario.update
   {
     "id": 1,
     "cantidad": 45
   }
   ```
   **Respuesta:** `{ "success": true }`

3. **Verificar si se Alcanzó el Mínimo**
   - Stock actual: 45 unidades
   - Stock mínimo: 10 unidades
   - **Resultado:** Stock disponible (no se requiere reorden)

### Flujo 4: Generar Alerta de Stock Bajo

**Objetivo:** Identificar productos que necesitan reorden.

**Pasos:**

1. **Consultar Productos con Stock Bajo**
   ```bash
   GET /api/trpc/inventario.getProductosConStockBajo
   ```
   **Respuesta:**
   ```json
   [
     {
       "id": 2,
       "nombre": "Memoria RAM 16GB DDR4",
       "sku": "RAM-DDR4-16GB",
       "cantidad": 8,
       "cantidadMinima": 10,
       "proveedor": "Electrónica Global",
       "email_proveedor": "pedro@electronicaglobal.com",
       "telefono_proveedor": "+34 915 678 901"
     }
   ]
   ```

2. **Contactar al Proveedor**
   - Usar la información de contacto para solicitar reorden
   - Email: pedro@electronicaglobal.com
   - Teléfono: +34 915 678 901

3. **Registrar Nueva Entrada de Stock**
   ```bash
   PUT /api/trpc/inventario.update
   {
     "id": 2,
     "cantidad": 100
   }
   ```

## Casos de Uso Específicos

### Caso 1: Búsqueda de Proveedor Alternativo

**Escenario:** El proveedor principal de un producto no tiene stock disponible.

**Solución:**
1. Obtener lista de todos los proveedores
   ```bash
   GET /api/trpc/proveedores.list
   ```

2. Contactar a proveedores alternativos
3. Actualizar la relación producto-proveedor si es necesario

### Caso 2: Reporte de Productos por Proveedor

**Escenario:** Necesito saber qué productos suministra cada proveedor.

**Solución:**
```bash
GET /api/trpc/productos.getByProveedor?input={"proveedorId":5}
```

**Respuesta:**
```json
[
  {
    "id": 1,
    "nombre": "Procesador Intel Core i7",
    "sku": "INTEL-I7-12700K",
    "precio": 35000,
    "stock": 45
  },
  {
    "id": 2,
    "nombre": "Memoria RAM 16GB DDR4",
    "sku": "RAM-DDR4-16GB",
    "precio": 8000,
    "stock": 100
  }
]
```

### Caso 3: Auditoría de Inventario

**Escenario:** Realizar una auditoría física y actualizar el sistema.

**Pasos:**
1. Obtener inventario actual de un almacén
   ```bash
   GET /api/trpc/inventario.getByUbicacion?input={"ubicacion":"Almacén A"}
   ```

2. Comparar con conteo físico
3. Actualizar diferencias
   ```bash
   PUT /api/trpc/inventario.update
   {
     "id": 1,
     "cantidad": 48  // Diferencia encontrada
   }
   ```

## Métricas y Reportes

### Reporte 1: Valor Total del Inventario

```sql
SELECT 
  p.nombre,
  p.sku,
  i.cantidad,
  p.precio,
  (i.cantidad * p.precio / 100) as valor_total
FROM inventario i
JOIN productos p ON i.productoId = p.id
ORDER BY valor_total DESC;
```

### Reporte 2: Productos con Stock Bajo

```sql
SELECT 
  p.nombre,
  p.sku,
  i.cantidad,
  i.cantidadMinima,
  pr.nombre as proveedor,
  pr.email,
  pr.telefono
FROM inventario i
JOIN productos p ON i.productoId = p.id
JOIN proveedores pr ON p.proveedorId = pr.id
WHERE i.cantidad <= i.cantidadMinima
ORDER BY i.cantidad ASC;
```

### Reporte 3: Productos por Proveedor

```sql
SELECT 
  pr.nombre as proveedor,
  COUNT(p.id) as cantidad_productos,
  SUM(i.cantidad) as stock_total,
  SUM(i.cantidad * p.precio / 100) as valor_total
FROM proveedores pr
LEFT JOIN productos p ON pr.id = p.proveedorId
LEFT JOIN inventario i ON p.id = i.productoId
GROUP BY pr.id
ORDER BY valor_total DESC;
```

## Beneficios del Sistema

| Beneficio | Descripción |
|-----------|-------------|
| **Centralización** | Toda la información de proveedores e inventario en un solo lugar |
| **Trazabilidad** | Saber exactamente qué proveedor suministra cada producto |
| **Control de Stock** | Alertas automáticas cuando el inventario es bajo |
| **Eficiencia** | Reducir tiempos de búsqueda y gestión manual |
| **Escalabilidad** | Fácil de expandir con nuevos proveedores y productos |
| **Integración** | API REST permite integración con otros sistemas |

## Conclusión

Este sistema de gestión de inventario demuestra cómo la API de Proveedores puede ser el núcleo de una solución empresarial completa. Al integrar información de proveedores, productos e inventario, se logra un control eficiente de la cadena de suministro.

---

**Documento Versión:** 1.0  
**Fecha:** 19 de Marzo de 2026
