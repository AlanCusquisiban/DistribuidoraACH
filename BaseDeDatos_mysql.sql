CREATE DATABASE IF NOT EXISTS `bd_distribuidoraach`
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `bd_distribuidoraach`;

CREATE TABLE `usuario` (
  `IdUsuario` int NOT NULL AUTO_INCREMENT,
  `Nombres` varchar(100) NOT NULL,
  `Apellidos` varchar(100) NOT NULL,
  `Rol` varchar(50) NOT NULL,
  `UsuarioLogin` varchar(50) NOT NULL,
  `Contrasena` varchar(255) NOT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`IdUsuario`),
  UNIQUE KEY `UsuarioLogin` (`UsuarioLogin`)
) ENGINE=InnoDB;

INSERT INTO `usuario` VALUES
(1,'Administrador','ACH','ADMINISTRADOR','admin01','$2a$10$cZHLoP56f8S/LBCi7yPxcO87g8NE2mnw3LwP3sW85BJrdryaelKIq',1),
(2,'Vendedor','ACH','VENDEDOR','vendedor01','$2a$10$duoRQkJJ5LtdQ0veDcnBPuaTlHfyT5btqpTo2oCkPoxZ9vCWp8i0u',1),
(3,'Almacen','ACH','ALMACEN','almacen01','$2a$10$AFYwhaV6Gk.MoIX9Mu5k0OtlLwFmx1cFwIP8tThm71iqDiUt0MVQm',1);

CREATE TABLE `institucion_educativa` (
  `IdColegio` int NOT NULL AUTO_INCREMENT,
  `NombreColegio` varchar(150) NOT NULL,
  `Direccion` varchar(200) DEFAULT NULL,
  `Contacto` varchar(100) DEFAULT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`IdColegio`)
) ENGINE=InnoDB;

INSERT INTO `institucion_educativa` VALUES
(1,'Colegio de Prueba','Lima','999999999',1),
(2,'San martin','Lima-carabayllo','987654321',1),
(5,'Cesar vallejo','Lima','956478189',1);

CREATE TABLE `texto_escolar` (
  `IdTexto` int NOT NULL AUTO_INCREMENT,
  `Titulo` varchar(150) NOT NULL,
  `Editorial` varchar(100) NOT NULL,
  `Nivel` varchar(50) DEFAULT NULL,
  `PrecioBase` decimal(8,2) NOT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`IdTexto`)
) ENGINE=InnoDB;

INSERT INTO `texto_escolar` VALUES
(1,'Matemática 1','Editorial San Marcos','Primaria',55.00,1),
(2,'Historia del Perú','Lumbreras','Secundaria',65.00,1),
(3,'Comunicación 3','Corefo','Primaria',50.00,1),
(4,'Ciencias y Tecnología','Santillana','Secundaria',60.00,1),
(5,'Inglés - Nivel Básico','Británico','Primaria',72.00,1);

CREATE TABLE `caja_diaria` (
  `IdCaja` int NOT NULL AUTO_INCREMENT,
  `IdUsuario` int NOT NULL,
  `FechaCierre` datetime DEFAULT CURRENT_TIMESTAMP,
  `TotalEfectivoDeclarado` decimal(8,2) NOT NULL,
  `TotalDigitalCalculado` decimal(8,2) NOT NULL,
  `TotalGeneral` decimal(8,2) NOT NULL,
  `Descuadre` decimal(8,2) DEFAULT '0.00',
  `EstadoCaja` varchar(20) DEFAULT 'Cerrada',
  PRIMARY KEY (`IdCaja`),
  CONSTRAINT `caja_diaria_ibfk_1` FOREIGN KEY (`IdUsuario`) REFERENCES `usuario` (`IdUsuario`)
) ENGINE=InnoDB;

CREATE TABLE `convenio_precio` (
  `IdConvenio` int NOT NULL AUTO_INCREMENT,
  `IdColegio` int NOT NULL,
  `IdTexto` int NOT NULL,
  `PrecioAcordado` decimal(8,2) NOT NULL,
  PRIMARY KEY (`IdConvenio`),
  CONSTRAINT `convenio_precio_ibfk_1` FOREIGN KEY (`IdColegio`) REFERENCES `institucion_educativa` (`IdColegio`),
  CONSTRAINT `convenio_precio_ibfk_2` FOREIGN KEY (`IdTexto`) REFERENCES `texto_escolar` (`IdTexto`)
) ENGINE=InnoDB;

INSERT INTO `convenio_precio` VALUES (2,5,1,45.00);

CREATE TABLE `venta` (
  `IdVenta` int NOT NULL AUTO_INCREMENT,
  `IdColegio` int NOT NULL,
  `IdUsuario` int NOT NULL,
  `FechaVenta` datetime DEFAULT CURRENT_TIMESTAMP,
  `MontoTotal` decimal(8,2) NOT NULL,
  `EstadoVenta` varchar(20) DEFAULT 'Procesada',
  PRIMARY KEY (`IdVenta`),
  CONSTRAINT `venta_ibfk_1` FOREIGN KEY (`IdColegio`) REFERENCES `institucion_educativa` (`IdColegio`),
  CONSTRAINT `venta_ibfk_2` FOREIGN KEY (`IdUsuario`) REFERENCES `usuario` (`IdUsuario`)
) ENGINE=InnoDB;

INSERT INTO `venta` VALUES
(1,5,2,'2026-10-23 19:32:13',95.00,'Procesada'),
(2,2,2,'2026-10-23 19:33:08',155.00,'Procesada'),
(3,5,2,'2026-10-23 19:35:11',90.00,'Procesada'),
(4,5,2,'2026-10-23 19:36:18',45.00,'Procesada'),
(5,5,2,'2026-10-23 19:37:47',72.00,'Procesada'),
(6,5,2,'2026-10-23 19:38:06',60.00,'Procesada'),
(7,5,2,'2026-10-23 19:38:21',72.00,'Procesada'),
(8,5,2,'2026-10-23 19:39:46',100.00,'Procesada'),
(9,2,2,'2026-10-23 19:40:05',60.00,'Procesada'),
(10,2,2,'2026-10-23 19:40:22',50.00,'Procesada'),
(11,5,2,'2026-10-23 19:43:13',45.00,'Procesada');

CREATE TABLE `detalle_venta` (
  `IdDetalle` int NOT NULL AUTO_INCREMENT,
  `IdVenta` int NOT NULL,
  `IdTexto` int NOT NULL,
  `Cantidad` int NOT NULL,
  `PrecioUnitario` decimal(8,2) NOT NULL,
  `Subtotal` decimal(8,2) NOT NULL,
  PRIMARY KEY (`IdDetalle`),
  CONSTRAINT `detalle_venta_ibfk_1` FOREIGN KEY (`IdVenta`) REFERENCES `venta` (`IdVenta`),
  CONSTRAINT `detalle_venta_ibfk_2` FOREIGN KEY (`IdTexto`) REFERENCES `texto_escolar` (`IdTexto`)
) ENGINE=InnoDB;

INSERT INTO `detalle_venta` VALUES
(1,1,1,1,45.00,45.00),(2,1,3,1,50.00,50.00),(3,2,3,2,50.00,100.00),
(4,2,1,1,55.00,55.00),(5,3,1,2,45.00,90.00),(6,4,1,1,45.00,45.00),
(7,5,5,1,72.00,72.00),(8,6,4,1,60.00,60.00),(9,7,5,1,72.00,72.00),
(10,8,3,2,50.00,100.00),(11,9,4,1,60.00,60.00),(12,10,3,1,50.00,50.00),
(13,11,1,1,45.00,45.00);

CREATE TABLE `inventario` (
  `IdInventario` int NOT NULL AUTO_INCREMENT,
  `IdTexto` int NOT NULL,
  `IdUsuario` int DEFAULT NULL,
  `TipoAlmacen` varchar(50) NOT NULL,
  `StockActual` int NOT NULL DEFAULT '0',
  `UltimaActualizacion` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`IdInventario`),
  CONSTRAINT `inventario_ibfk_1` FOREIGN KEY (`IdTexto`) REFERENCES `texto_escolar` (`IdTexto`),
  CONSTRAINT `inventario_ibfk_2` FOREIGN KEY (`IdUsuario`) REFERENCES `usuario` (`IdUsuario`)
) ENGINE=InnoDB;

INSERT INTO `inventario` VALUES
(1,1,3,'CENTRAL',73,'2026-10-23 19:43:13'),
(2,2,3,'CENTRAL',80,'2026-10-23 00:23:34'),
(3,3,3,'CENTRAL',114,'2026-10-23 19:40:22'),
(4,4,3,'CENTRAL',58,'2026-10-23 19:40:05'),
(5,5,3,'CENTRAL',88,'2026-10-23 19:38:21');

CREATE TABLE `pago` (
  `IdPago` int NOT NULL AUTO_INCREMENT,
  `IdVenta` int NOT NULL,
  `MetodoPago` varchar(50) NOT NULL,
  `CodigoOperacion` varchar(50) DEFAULT NULL,
  `Monto` decimal(8,2) NOT NULL,
  `EstadoPago` varchar(20) DEFAULT 'Validado',
  PRIMARY KEY (`IdPago`),
  CONSTRAINT `pago_ibfk_1` FOREIGN KEY (`IdVenta`) REFERENCES `venta` (`IdVenta`)
) ENGINE=InnoDB;

CREATE TABLE `feria_escolar` (
  `IdFeria` int NOT NULL AUTO_INCREMENT,
  `IdColegio` int NOT NULL,
  `NombreFeria` varchar(100) NOT NULL,
  `FechaInicio` date NOT NULL,
  `FechaFin` date NOT NULL,
  `Estado` varchar(20) DEFAULT 'Programada',
  PRIMARY KEY (`IdFeria`),
  CONSTRAINT `feria_escolar_ibfk_1` FOREIGN KEY (`IdColegio`) REFERENCES `institucion_educativa` (`IdColegio`)
) ENGINE=InnoDB;

INSERT INTO `feria_escolar` VALUES
(1,1,'Feria Escolar de Prueba','2026-11-02','2026-11-05','Programada'),
(2,1,'Feria Escolar San Martin','2026-11-10','2026-11-12','Programada');

CREATE TABLE `inventario_feria` (
  `IdInventarioFeria` int NOT NULL AUTO_INCREMENT,
  `IdFeria` int NOT NULL,
  `IdTexto` int NOT NULL,
  `StockActual` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`IdInventarioFeria`),
  UNIQUE KEY `uq_feria_texto` (`IdFeria`,`IdTexto`),
  CONSTRAINT `fk_inventario_feria` FOREIGN KEY (`IdFeria`) REFERENCES `feria_escolar` (`IdFeria`),
  CONSTRAINT `fk_inventario_texto` FOREIGN KEY (`IdTexto`) REFERENCES `texto_escolar` (`IdTexto`)
) ENGINE=InnoDB;

INSERT INTO `inventario_feria` VALUES (1,1,1,20),(2,2,1,1);