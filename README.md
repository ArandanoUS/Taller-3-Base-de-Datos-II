# API CRUD de Proveedores

## 📋 Descripción

Sistema completo de gestión de proveedores desarrollado con **tRPC**, **Express**, **React** y **MySQL**. Incluye una API REST funcional, interfaz web intuitiva, documentación completa y un caso de uso integrado de gestión de inventario.

## ✨ Características

- **API REST Completa:** Operaciones CRUD (Create, Read, Update, Delete) para proveedores
- **Interfaz Web Visual:** Panel de gestión sin necesidad de herramientas externas como Postman
- **Base de Datos Robusta:** Tablas optimizadas para proveedores, productos e inventario
- **Validación de Datos:** Validación con Zod en todos los endpoints
- **Tests Unitarios:** Suite completa de tests con Vitest
- **Documentación Profesional:** Especificación de API y colección Postman
- **Caso de Uso Real:** Sistema de gestión de inventario integrado

## 🚀 Instalación Rápida

### Requisitos Previos

- Node.js 18 o superior
- MySQL 8.0 o superior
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
   ```
   Editar `.env` con tu configuración de base de datos:
   ```env
   DATABASE_URL=mysql://usuario:contraseña@localhost:3306/proveedores_api
   ```

4. **Ejecutar migraciones:**
   ```bash
   pnpm db:push
   ```

5. **Iniciar el servidor de desarrollo:**
   ```bash
   pnpm dev
   ```

6. **Acceder a la aplicación:**
   - Frontend: http://localhost:3000
   - API: http://localhost:3000/api/trpc

## 📚 Documentación

### Archivos de Documentación

| Archivo | Descripción |
|---------|-------------|
| `API_DOCUMENTATION.md` | Especificación completa de la API REST con ejemplos |
| `CASO_DE_USO_INVENTARIO.md` | Caso de uso: Sistema de gestión de inventario |
| `Proveedores_API.postman_collection.json` | Colección Postman con todos los endpoints |

### Acceder a la Documentación

1. **Documentación de API:** Abre `API_DOCUMENTATION.md` en tu editor de texto o navegador
2. **Colección Postman:** Importa `Proveedores_API.postman_collection.json` en Postman
3. **Caso de Uso:** Lee `CASO_DE_USO_INVENTARIO.md` para entender la integración con inventario

## 🔌 Endpoints Principales

### Proveedores

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/trpc/proveedores.list` | Listar todos los proveedores |
| GET | `/api/trpc/proveedores.getById` | Obtener proveedor por ID |
| POST | `/api/trpc/proveedores.create` | Crear nuevo proveedor |
| PUT | `/api/trpc/proveedores.update` | Actualizar proveedor |
| DELETE | `/api/trpc/proveedores.delete` | Eliminar proveedor |

### Ejemplo de Uso

**Crear un proveedor:**
```bash
curl -X POST "http://localhost:3000/api/trpc/proveedores.create" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Distribuidora ABC",
    "contacto": "Juan García",
    "telefono": "+34 912 345 678",
    "email": "juan@distribuidorabc.com",
    "direccion": "Calle Principal 123",
    "ciudad": "Madrid",
    "pais": "España"
  }'
```

**Listar proveedores:**
```bash
curl -X GET "http://localhost:3000/api/trpc/proveedores.list"
```

## 🧪 Testing

Ejecutar todos los tests:
```bash
pnpm test
```

Los tests incluyen:
- Creación de proveedores
- Validación de datos
- Búsqueda por ID
- Actualización de registros
- Eliminación de registros
- Manejo de errores

## 📁 Estructura del Proyecto

```
proveedores_api/
├── client/                      # Frontend React
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx        # Página de inicio
│   │   │   └── Proveedores.tsx # Gestión de proveedores
│   │   ├── components/          # Componentes reutilizables
│   │   ├── lib/
│   │   │   └── trpc.ts         # Cliente tRPC
│   │   └── App.tsx             # Router principal
│   └── index.html
│
├── server/                      # Backend Express + tRPC
│   ├── db.ts                   # Funciones de base de datos
│   ├── routers.ts              # Definición de procedures tRPC
│   ├── proveedores.test.ts     # Tests unitarios
│   └── _core/                  # Configuración interna
│
├── drizzle/                     # Esquema de base de datos
│   ├── schema.ts               # Definición de tablas
│   └── migrations/             # Archivos de migración
│
├── docs/                        # Documentación
│   ├── API_DOCUMENTATION.md    # Especificación de API
│   ├── CASO_DE_USO_INVENTARIO.md
│   └── README.md               # Este archivo
│
├── Proveedores_API.postman_collection.json
├── package.json
├── tsconfig.json
└── .env.example
```

## 🗄️ Estructura de Base de Datos

### Tabla: proveedores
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

### Tabla: productos (para inventario)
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

### Tabla: inventario (para gestión de stock)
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

## 🎯 Casos de Uso

### 1. Gestión de Proveedores
Registrar, actualizar y eliminar información de proveedores desde la interfaz web o API.

### 2. Sistema de Inventario
Rastrear productos de múltiples proveedores y gestionar niveles de stock con alertas automáticas.

### 3. Reportes
Generar reportes de disponibilidad, valor de inventario y productos por proveedor.

## 🔒 Seguridad

**Nota:** Esta versión es una API pública sin autenticación. Para producción, se recomienda:

- Implementar autenticación OAuth2 o JWT
- Usar HTTPS
- Implementar rate limiting
- Validar entrada en cliente y servidor
- Usar variables de entorno para credenciales

## 📦 Tecnologías Utilizadas

| Tecnología | Uso |
|------------|-----|
| **tRPC** | Framework RPC type-safe |
| **Express** | Servidor web |
| **React 19** | Frontend |
| **MySQL** | Base de datos |
| **Drizzle ORM** | ORM para base de datos |
| **Zod** | Validación de esquemas |
| **Tailwind CSS** | Estilos |
| **Vitest** | Testing |
| **TypeScript** | Tipado estático |

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la licencia MIT.

## 📧 Contacto

Para preguntas o soporte, contacta al equipo de desarrollo.

## 🎓 Propósito Educativo

Este proyecto fue desarrollado como parte de una práctica educativa sobre:
- Desarrollo de APIs REST
- Operaciones CRUD con bases de datos
- Uso de herramientas como Postman
- Integración de sistemas
- Buenas prácticas en desarrollo web

## 📅 Información del Proyecto

- **Versión:** 1.0.0
- **Fecha de Creación:** 19 de Marzo de 2026
- **Estado:** Completado y funcional
- **Tests:** 11 tests pasando ✓

---

**¡Gracias por usar API CRUD de Proveedores!**
