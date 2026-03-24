# Documentación de API REST - Sistema de Gestión de Proveedores

## Descripción General

Esta API REST proporciona operaciones CRUD completas para gestionar información de proveedores. Está construida con **tRPC**, **Express** y **MySQL**, ofreciendo una solución robusta y escalable para la administración de datos de proveedores.

## Información del Proyecto

| Aspecto | Detalles |
|--------|---------|
| **Nombre** | API CRUD de Proveedores |
| **Versión** | 1.0.0 |
| **Tecnologías** | tRPC, Express, MySQL, Node.js |
| **Validación** | Zod |
| **Base de Datos** | MySQL |
| **Autenticación** | Pública (sin autenticación requerida) |

## Estructura de Datos

### Tabla: proveedores

La tabla `proveedores` contiene la siguiente estructura:

| Campo | Tipo | Descripción | Requerido |
|-------|------|-------------|-----------|
| `id` | INT | Identificador único (auto-incremento) | Sí |
| `nombre` | VARCHAR(255) | Nombre de la empresa proveedora | Sí |
| `contacto` | VARCHAR(255) | Nombre de la persona de contacto | Sí |
| `telefono` | VARCHAR(20) | Número de teléfono | Sí |
| `email` | VARCHAR(320) | Correo electrónico | Sí |
| `direccion` | TEXT | Dirección física | Sí |
| `ciudad` | VARCHAR(100) | Ciudad | Sí |
| `pais` | VARCHAR(100) | País | Sí |
| `createdAt` | TIMESTAMP | Fecha de creación | Automático |
| `updatedAt` | TIMESTAMP | Fecha de última actualización | Automático |

## Endpoints de la API

### 1. Listar Todos los Proveedores

**Endpoint:** `GET /api/trpc/proveedores.list`

**Descripción:** Obtiene la lista completa de todos los proveedores registrados en el sistema.

**Parámetros:** Ninguno

**Ejemplo de Request:**
```bash
curl -X GET "http://localhost:3000/api/trpc/proveedores.list" \
  -H "Content-Type: application/json"
```

**Ejemplo de Response (200 OK):**
```json
[
  {
    "id": 1,
    "nombre": "Distribuidora ABC",
    "contacto": "Juan García",
    "telefono": "+34 912 345 678",
    "email": "juan@distribuidorabc.com",
    "direccion": "Calle Principal 123",
    "ciudad": "Madrid",
    "pais": "España",
    "createdAt": "2026-03-19T01:30:00.000Z",
    "updatedAt": "2026-03-19T01:30:00.000Z"
  },
  {
    "id": 2,
    "nombre": "Proveedores XYZ",
    "contacto": "María López",
    "telefono": "+34 933 456 789",
    "email": "maria@proveedoresxyz.com",
    "direccion": "Avenida Secundaria 456",
    "ciudad": "Barcelona",
    "pais": "España",
    "createdAt": "2026-03-19T01:35:00.000Z",
    "updatedAt": "2026-03-19T01:35:00.000Z"
  }
]
```

---

### 2. Obtener Proveedor por ID

**Endpoint:** `GET /api/trpc/proveedores.getById`

**Descripción:** Obtiene los detalles de un proveedor específico usando su ID.

**Parámetros:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | number | ID del proveedor |

**Ejemplo de Request:**
```bash
curl -X GET "http://localhost:3000/api/trpc/proveedores.getById?input=%7B%22id%22%3A1%7D" \
  -H "Content-Type: application/json"
```

**Ejemplo de Response (200 OK):**
```json
{
  "id": 1,
  "nombre": "Distribuidora ABC",
  "contacto": "Juan García",
  "telefono": "+34 912 345 678",
  "email": "juan@distribuidorabc.com",
  "direccion": "Calle Principal 123",
  "ciudad": "Madrid",
  "pais": "España",
  "createdAt": "2026-03-19T01:30:00.000Z",
  "updatedAt": "2026-03-19T01:30:00.000Z"
}
```

**Ejemplo de Response (Error 404):**
```json
{
  "error": "Proveedor con ID 999 no encontrado"
}
```

---

### 3. Crear Nuevo Proveedor

**Endpoint:** `POST /api/trpc/proveedores.create`

**Descripción:** Crea un nuevo registro de proveedor con los datos proporcionados.

**Parámetros (Body JSON):**
| Parámetro | Tipo | Descripción | Requerido |
|-----------|------|-------------|-----------|
| `nombre` | string | Nombre de la empresa | Sí |
| `contacto` | string | Nombre del contacto | Sí |
| `telefono` | string | Número de teléfono | Sí |
| `email` | string | Correo electrónico válido | Sí |
| `direccion` | string | Dirección física | Sí |
| `ciudad` | string | Ciudad | Sí |
| `pais` | string | País | Sí |

**Ejemplo de Request:**
```bash
curl -X POST "http://localhost:3000/api/trpc/proveedores.create" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Nuevos Proveedores SA",
    "contacto": "Carlos Rodríguez",
    "telefono": "+34 914 567 890",
    "email": "carlos@nuevosproveeedores.com",
    "direccion": "Plaza Central 789",
    "ciudad": "Valencia",
    "pais": "España"
  }'
```

**Ejemplo de Response (200 OK):**
```json
{
  "success": true,
  "id": 3
}
```

**Ejemplo de Response (Error 400 - Validación):**
```json
{
  "error": "Email inválido"
}
```

---

### 4. Actualizar Proveedor

**Endpoint:** `PUT /api/trpc/proveedores.update`

**Descripción:** Actualiza la información de un proveedor existente. Solo los campos proporcionados serán actualizados.

**Parámetros (Body JSON):**
| Parámetro | Tipo | Descripción | Requerido |
|-----------|------|-------------|-----------|
| `id` | number | ID del proveedor a actualizar | Sí |
| `nombre` | string | Nombre de la empresa | No |
| `contacto` | string | Nombre del contacto | No |
| `telefono` | string | Número de teléfono | No |
| `email` | string | Correo electrónico | No |
| `direccion` | string | Dirección física | No |
| `ciudad` | string | Ciudad | No |
| `pais` | string | País | No |

**Ejemplo de Request:**
```bash
curl -X PUT "http://localhost:3000/api/trpc/proveedores.update" \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "nombre": "Distribuidora ABC Actualizada",
    "email": "nuevo.email@distribuidorabc.com"
  }'
```

**Ejemplo de Response (200 OK):**
```json
{
  "success": true
}
```

**Ejemplo de Response (Error 404):**
```json
{
  "error": "Proveedor con ID 999 no encontrado"
}
```

---

### 5. Eliminar Proveedor

**Endpoint:** `DELETE /api/trpc/proveedores.delete`

**Descripción:** Elimina un proveedor del sistema de forma permanente.

**Parámetros (Body JSON):**
| Parámetro | Tipo | Descripción | Requerido |
|-----------|------|-------------|-----------|
| `id` | number | ID del proveedor a eliminar | Sí |

**Ejemplo de Request:**
```bash
curl -X DELETE "http://localhost:3000/api/trpc/proveedores.delete" \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1
  }'
```

**Ejemplo de Response (200 OK):**
```json
{
  "success": true
}
```

**Ejemplo de Response (Error 404):**
```json
{
  "error": "Proveedor con ID 999 no encontrado"
}
```

---

## Códigos de Estado HTTP

| Código | Descripción |
|--------|-------------|
| `200` | Operación exitosa |
| `400` | Error de validación en los datos enviados |
| `404` | Recurso no encontrado |
| `500` | Error interno del servidor |

## Validaciones

### Email
- Debe ser un correo electrónico válido
- Formato: `usuario@dominio.com`

### Campos Requeridos
- Todos los campos son requeridos al crear un proveedor
- Al actualizar, solo se requiere el ID

### Longitud de Campos
- `nombre`: máximo 255 caracteres
- `contacto`: máximo 255 caracteres
- `telefono`: máximo 20 caracteres
- `email`: máximo 320 caracteres
- `ciudad`: máximo 100 caracteres
- `pais`: máximo 100 caracteres

## Ejemplos de Uso en Postman

### Configuración Básica

1. **URL Base:** `http://localhost:3000` (desarrollo) o `https://tu-dominio.com` (producción)

2. **Headers Comunes:**
   ```
   Content-Type: application/json
   ```

### Colección Postman

Se proporciona una colección Postman completa con todos los endpoints. Importa el archivo `Proveedores_API.postman_collection.json` en Postman para acceder a todos los ejemplos preconfigurados.

## Integración con Sistema de Inventario

Esta API de proveedores se integra con un sistema de gestión de inventario que incluye:

- **Tabla `productos`:** Almacena información de productos asociados a proveedores
- **Tabla `inventario`:** Rastrea el stock disponible de cada producto

### Relación de Datos

```
proveedores (1) ──── (N) productos
                        │
                        └── (1) inventario
```

## Instalación y Configuración

### Requisitos Previos
- Node.js 18+
- MySQL 8.0+
- npm o pnpm

### Pasos de Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone <repository-url>
   cd proveedores_api
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

3. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   # Editar .env con tu configuración de base de datos
   ```

4. **Ejecutar migraciones:**
   ```bash
   pnpm db:push
   ```

5. **Iniciar el servidor de desarrollo:**
   ```bash
   pnpm dev
   ```

6. **Ejecutar tests:**
   ```bash
   pnpm test
   ```

## Testing

La API incluye tests unitarios completos para todas las operaciones CRUD:

```bash
pnpm test
```

Los tests validan:
- Creación correcta de proveedores
- Validación de datos
- Búsqueda por ID
- Actualización de registros
- Eliminación de registros
- Manejo de errores

## Estructura del Proyecto

```
proveedores_api/
├── client/                 # Frontend React
│   └── src/
│       └── pages/
│           ├── Home.tsx    # Página de inicio
│           └── Proveedores.tsx  # Gestión de proveedores
├── server/                 # Backend Express + tRPC
│   ├── db.ts              # Funciones de base de datos
│   ├── routers.ts         # Definición de procedures tRPC
│   └── proveedores.test.ts # Tests unitarios
├── drizzle/               # Esquema de base de datos
│   └── schema.ts          # Definición de tablas
└── docs/                  # Documentación
    └── API_DOCUMENTATION.md
```

## Notas de Seguridad

- Esta versión es una API pública sin autenticación. Para producción, se recomienda implementar autenticación OAuth2 o JWT.
- Validar siempre los datos de entrada en el cliente y servidor.
- Usar HTTPS en producción.
- Implementar rate limiting para prevenir abuso.
- Mantener las credenciales de base de datos en variables de entorno.

## Soporte y Contacto

Para reportar problemas o sugerencias, contacta al equipo de desarrollo.

---

**Última actualización:** 19 de Marzo de 2026  
**Versión de Documentación:** 1.0
