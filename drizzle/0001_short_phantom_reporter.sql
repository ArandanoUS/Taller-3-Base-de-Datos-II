CREATE TABLE `inventario` (
	`id` int AUTO_INCREMENT NOT NULL,
	`productoId` int NOT NULL,
	`cantidad` int NOT NULL DEFAULT 0,
	`cantidadMinima` int NOT NULL DEFAULT 10,
	`ubicacion` varchar(255),
	`ultimaActualizacion` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `inventario_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `productos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nombre` varchar(255) NOT NULL,
	`descripcion` text,
	`proveedorId` int NOT NULL,
	`precio` int NOT NULL,
	`sku` varchar(100) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `productos_id` PRIMARY KEY(`id`),
	CONSTRAINT `productos_sku_unique` UNIQUE(`sku`)
);
--> statement-breakpoint
CREATE TABLE `proveedores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nombre` varchar(255) NOT NULL,
	`contacto` varchar(255) NOT NULL,
	`telefono` varchar(20) NOT NULL,
	`email` varchar(320) NOT NULL,
	`direccion` text NOT NULL,
	`ciudad` varchar(100) NOT NULL,
	`pais` varchar(100) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `proveedores_id` PRIMARY KEY(`id`)
);
