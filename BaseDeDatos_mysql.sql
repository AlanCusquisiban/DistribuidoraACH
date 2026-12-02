CREATE DATABASE IF NOT EXISTS `bd_distribuidoraach`
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `bd_distribuidoraach`;

-- =========================================================
-- 1. CATÁLOGOS OFICIALES SUNAT
-- =========================================================

CREATE TABLE IF NOT EXISTS `sunat_tipo_comprobante` (
  `Codigo` char(2) NOT NULL,
  `Descripcion` varchar(100) NOT NULL,
  `Abreviatura` varchar(10) NOT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`Codigo`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `sunat_tipo_comprobante` VALUES
('01', 'FACTURA ELECTRÓNICA', 'FAC', 1),
('03', 'BOLETA DE VENTA ELECTRÓNICA', 'BOL', 1),
('07', 'NOTA DE CRÉDITO ELECTRÓNICA', 'NC', 1),
('08', 'NOTA DE DÉBITO ELECTRÓNICA', 'ND', 1);

CREATE TABLE IF NOT EXISTS `sunat_tipo_documento` (
  `Codigo` char(1) NOT NULL,
  `Descripcion` varchar(100) NOT NULL,
  `Abreviatura` varchar(15) NOT NULL,
  `Longitud` int NOT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`Codigo`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `sunat_tipo_documento` VALUES
('0', 'DOC.TRIB.NO.DOM.SIN.RUC', 'SIN DOC', 15, 1),
('1', 'Documento Nacional de Identidad', 'DNI', 8, 1),
('4', 'Carnet de Extranjería', 'CE', 12, 1),
('6', 'Registro Único de Contribuyentes', 'RUC', 11, 1),
('7', 'Pasaporte', 'PAS', 12, 1);

CREATE TABLE IF NOT EXISTS `sunat_unidad_medida` (
  `Codigo` varchar(5) NOT NULL,
  `Descripcion` varchar(80) NOT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`Codigo`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `sunat_unidad_medida` VALUES
('NIU', 'UNIDAD (BIENES)', 1),
('ZZ',  'UNIDAD (SERVICIOS)', 1),
('BX',  'CAJA', 1),
('PK',  'PAQUETE', 1),
('SET', 'JUEGO / KIT ESCOLAR', 1);

CREATE TABLE IF NOT EXISTS `sunat_tipo_afectacion_igv` (
  `Codigo` char(2) NOT NULL,
  `Descripcion` varchar(120) NOT NULL,
  `CodigoTributo` varchar(4) NOT NULL,
  `NombreTributo` varchar(10) NOT NULL,
  `PorcentajeIgv` decimal(5,2) NOT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`Codigo`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `sunat_tipo_afectacion_igv` VALUES
('10', 'Gravado - Operación Onerosa', '1000', 'IGV', 18.00, 1),
('20', 'Exonerado - Operación Onerosa', '9997', 'EXO', 0.00, 1),
('30', 'Inafecto - Operación Onerosa', '9998', 'INA', 0.00, 1);

CREATE TABLE IF NOT EXISTS `sunat_motivo_nota` (
  `IdMotivo` int NOT NULL AUTO_INCREMENT,
  `TipoComprobante` char(2) NOT NULL,
  `Codigo` char(2) NOT NULL,
  `Descripcion` varchar(150) NOT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`IdMotivo`),
  UNIQUE KEY `uq_tipo_codigo_motivo` (`TipoComprobante`, `Codigo`),
  CONSTRAINT `fk_motivo_tipo_comp` FOREIGN KEY (`TipoComprobante`) REFERENCES `sunat_tipo_comprobante` (`Codigo`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `sunat_motivo_nota` (`IdMotivo`, `TipoComprobante`, `Codigo`, `Descripcion`, `Estado`) VALUES
(1, '07', '01', 'Anulación de la operación', 1),
(2, '07', '02', 'Anulación por error en el RUC', 1),
(3, '07', '03', 'Corrección por error en la descripción', 1),
(4, '07', '06', 'Devolución total', 1),
(5, '07', '07', 'Devolución por ítem', 1),
(6, '08', '01', 'Intereses por mora', 1),
(7, '08', '02', 'Aumento en el valor', 1),
(8, '08', '03', 'Penalidades / otros conceptos', 1);

-- =========================================================
-- 2. MAESTRAS: EMPRESA EMISORA, SERIES, CLIENTES Y USUARIOS
-- =========================================================

CREATE TABLE IF NOT EXISTS `empresa_emisora` (
  `IdEmpresa` int NOT NULL AUTO_INCREMENT,
  `Ruc` char(11) NOT NULL,
  `RazonSocial` varchar(150) NOT NULL,
  `NombreComercial` varchar(150) DEFAULT NULL,
  `DireccionFiscal` varchar(250) NOT NULL,
  `Ubigeo` char(6) DEFAULT '150101',
  `Distrito` varchar(80) DEFAULT 'LIMA',
  `Provincia` varchar(80) DEFAULT 'LIMA',
  `Departamento` varchar(80) DEFAULT 'LIMA',
  `Telefono` varchar(30) DEFAULT NULL,
  `Correo` varchar(120) DEFAULT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`IdEmpresa`),
  UNIQUE KEY `uq_empresa_ruc` (`Ruc`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `empresa_emisora`
(`IdEmpresa`, `Ruc`, `RazonSocial`, `NombreComercial`, `DireccionFiscal`, `Ubigeo`, `Distrito`, `Provincia`, `Departamento`, `Telefono`, `Correo`, `Estado`)
VALUES
(1, '20601234567', 'DISTRIBUIDORA A&CH E.I.R.L.', 'Distribuidora A&CH', 'Av. Universitaria 1234, Los Olivos, Lima', '150117', 'LOS OLIVOS', 'LIMA', 'LIMA', '999888777', 'ventas@distribuidoraach.pe', 1);

CREATE TABLE IF NOT EXISTS `serie_correlativo` (
  `IdSerie` int NOT NULL AUTO_INCREMENT,
  `CodigoTipoComprobante` char(2) NOT NULL,
  `Serie` char(4) NOT NULL,
  `CorrelativoActual` int NOT NULL DEFAULT '0',
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`IdSerie`),
  UNIQUE KEY `uq_serie` (`Serie`),
  CONSTRAINT `fk_serie_tipo_comp` FOREIGN KEY (`CodigoTipoComprobante`) REFERENCES `sunat_tipo_comprobante` (`Codigo`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `serie_correlativo` (`IdSerie`, `CodigoTipoComprobante`, `Serie`, `CorrelativoActual`, `Estado`) VALUES
(1, '03', 'B001', 0, 1),
(2, '01', 'F001', 0, 1),
(3, '07', 'BC01', 0, 1),
(4, '07', 'FC01', 0, 1),
(5, '08', 'BD01', 0, 1),
(6, '08', 'FD01', 0, 1);

CREATE TABLE IF NOT EXISTS `cliente` (
  `IdCliente` int NOT NULL AUTO_INCREMENT,
  `CodigoTipoDocumento` char(1) NOT NULL,
  `NumeroDocumento` varchar(15) NOT NULL,
  `NombreRazonSocial` varchar(200) NOT NULL,
  `Direccion` varchar(250) DEFAULT NULL,
  `Ubigeo` char(6) DEFAULT NULL,
  `Correo` varchar(120) DEFAULT NULL,
  `Telefono` varchar(30) DEFAULT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`IdCliente`),
  UNIQUE KEY `uq_cliente_doc` (`CodigoTipoDocumento`, `NumeroDocumento`),
  CONSTRAINT `fk_cliente_tipodoc` FOREIGN KEY (`CodigoTipoDocumento`) REFERENCES `sunat_tipo_documento` (`Codigo`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `cliente`
(`IdCliente`, `CodigoTipoDocumento`, `NumeroDocumento`, `NombreRazonSocial`, `Direccion`, `Ubigeo`, `Correo`, `Telefono`, `Estado`)
VALUES
(1, '0', '00000000', 'CLIENTES VARIOS', 'LIMA', '150101', NULL, NULL, 1),
(2, '1', '45678912', 'JUAN CARLOS PEREZ GOMEZ', 'Av. Tupac Amaru 450, Comas', '150110', 'jperez@correo.com', '987654321', 1),
(3, '6', '20512345678', 'ASOCIACION EDUCATIVA CESAR VALLEJO S.A.C.', 'Av. Alfredo Mendiola 6232, Los Olivos', '150117', 'contabilidad@colegiocv.edu.pe', '956478189', 1);

CREATE TABLE IF NOT EXISTS `usuario` (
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

INSERT IGNORE INTO `usuario` VALUES
(1,'Administrador','ACH','ADMINISTRADOR','admin01','$2a$10$cZHLoP56f8S/LBCi7yPxcO87g8NE2mnw3LwP3sW85BJrdryaelKIq',1),
(2,'Vendedor','ACH','VENDEDOR','vendedor01','$2a$10$duoRQkJJ5LtdQ0veDcnBPuaTlHfyT5btqpTo2oCkPoxZ9vCWp8i0u',1),
(3,'Almacen','ACH','ALMACEN','almacen01','$2a$10$AFYwhaV6Gk.MoIX9Mu5k0OtlLwFmx1cFwIP8tThm71iqDiUt0MVQm',1);

-- =========================================================
-- 3. COLEGIOS, PRODUCTOS (CON DATOS SUNAT), CONVENIOS Y FERIAS
-- =========================================================

CREATE TABLE IF NOT EXISTS `institucion_educativa` (
  `IdColegio` int NOT NULL AUTO_INCREMENT,
  `NombreColegio` varchar(150) NOT NULL,
  `Direccion` varchar(200) DEFAULT NULL,
  `Contacto` varchar(100) DEFAULT NULL,
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`IdColegio`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `institucion_educativa` VALUES
(1,'Colegio de Prueba','Lima','999999999',1),
(2,'San martin','Lima-carabayllo','987654321',1),
(5,'Cesar vallejo','Lima','956478189',1);

CREATE TABLE IF NOT EXISTS `texto_escolar` (
  `IdTexto` int NOT NULL AUTO_INCREMENT,
  `CodigoProducto` varchar(30) DEFAULT NULL,
  `CodigoSunat` varchar(30) DEFAULT '55101500',
  `Titulo` varchar(150) NOT NULL,
  `Editorial` varchar(100) NOT NULL,
  `Nivel` varchar(50) DEFAULT NULL,
  `UnidadMedida` varchar(5) NOT NULL DEFAULT 'NIU',
  `PrecioBase` decimal(8,2) NOT NULL,
  `TipoAfectacionIgv` char(2) NOT NULL DEFAULT '20',
  `Estado` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`IdTexto`),
  CONSTRAINT `fk_texto_unidad` FOREIGN KEY (`UnidadMedida`) REFERENCES `sunat_unidad_medida` (`Codigo`),
  CONSTRAINT `fk_texto_afectacion` FOREIGN KEY (`TipoAfectacionIgv`) REFERENCES `sunat_tipo_afectacion_igv` (`Codigo`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `texto_escolar` VALUES
(1,'LIB-0001','55101500','Matemática 1','Editorial San Marcos','Primaria','NIU',55.00,'20',1),
(2,'LIB-0002','55101500','Historia del Perú','Lumbreras','Secundaria','NIU',65.00,'20',1),
(3,'LIB-0003','55101500','Comunicación 3','Corefo','Primaria','NIU',50.00,'20',1),
(4,'LIB-0004','55101500','Ciencias y Tecnología','Santillana','Secundaria','NIU',60.00,'20',1),
(5,'LIB-0005','55101500','Inglés - Nivel Básico','Británico','Primaria','NIU',72.00,'20',1);

CREATE TABLE IF NOT EXISTS `convenio_precio` (
  `IdConvenio` int NOT NULL AUTO_INCREMENT,
  `IdColegio` int NOT NULL,
  `IdTexto` int NOT NULL,
  `PrecioAcordado` decimal(8,2) NOT NULL,
  PRIMARY KEY (`IdConvenio`),
  CONSTRAINT `convenio_precio_ibfk_1` FOREIGN KEY (`IdColegio`) REFERENCES `institucion_educativa` (`IdColegio`),
  CONSTRAINT `convenio_precio_ibfk_2` FOREIGN KEY (`IdTexto`) REFERENCES `texto_escolar` (`IdTexto`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `convenio_precio` VALUES (2,5,1,45.00);

CREATE TABLE IF NOT EXISTS `feria_escolar` (
  `IdFeria` int NOT NULL AUTO_INCREMENT,
  `IdColegio` int NOT NULL,
  `NombreFeria` varchar(100) NOT NULL,
  `FechaInicio` date NOT NULL,
  `FechaFin` date NOT NULL,
  `Estado` varchar(20) DEFAULT 'Programada',
  PRIMARY KEY (`IdFeria`),
  CONSTRAINT `feria_escolar_ibfk_1` FOREIGN KEY (`IdColegio`) REFERENCES `institucion_educativa` (`IdColegio`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `feria_escolar` VALUES
(1,1,'Feria Escolar de Prueba','2026-11-02','2026-11-05','Programada'),
(2,1,'Feria Escolar San Martin','2026-11-10','2026-11-12','Programada');

-- =========================================================
-- 4. INVENTARIO, VENTAS, PAGOS Y CAJA DIARIA
-- =========================================================

CREATE TABLE IF NOT EXISTS `inventario` (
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

INSERT IGNORE INTO `inventario` VALUES
(1,1,3,'CENTRAL',73,'2026-10-23 19:43:13'),
(2,2,3,'CENTRAL',80,'2026-10-23 00:23:34'),
(3,3,3,'CENTRAL',114,'2026-10-23 19:40:22'),
(4,4,3,'CENTRAL',58,'2026-10-23 19:40:05'),
(5,5,3,'CENTRAL',88,'2026-10-23 19:38:21');

CREATE TABLE IF NOT EXISTS `inventario_feria` (
  `IdInventarioFeria` int NOT NULL AUTO_INCREMENT,
  `IdFeria` int NOT NULL,
  `IdTexto` int NOT NULL,
  `StockActual` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`IdInventarioFeria`),
  UNIQUE KEY `uq_feria_texto` (`IdFeria`,`IdTexto`),
  CONSTRAINT `fk_inventario_feria` FOREIGN KEY (`IdFeria`) REFERENCES `feria_escolar` (`IdFeria`),
  CONSTRAINT `fk_inventario_texto` FOREIGN KEY (`IdTexto`) REFERENCES `texto_escolar` (`IdTexto`)
) ENGINE=InnoDB;

INSERT IGNORE INTO `inventario_feria` VALUES (1,1,1,20),(2,2,1,1);

CREATE TABLE IF NOT EXISTS `venta` (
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

INSERT IGNORE INTO `venta` VALUES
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

CREATE TABLE IF NOT EXISTS `detalle_venta` (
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

INSERT IGNORE INTO `detalle_venta` VALUES
(1,1,1,1,45.00,45.00),(2,1,3,1,50.00,50.00),(3,2,3,2,50.00,100.00),
(4,2,1,1,55.00,55.00),(5,3,1,2,45.00,90.00),(6,4,1,1,45.00,45.00),
(7,5,5,1,72.00,72.00),(8,6,4,1,60.00,60.00),(9,7,5,1,72.00,72.00),
(10,8,3,2,50.00,100.00),(11,9,4,1,60.00,60.00),(12,10,3,1,50.00,50.00),
(13,11,1,1,45.00,45.00);

CREATE TABLE IF NOT EXISTS `pago` (
  `IdPago` int NOT NULL AUTO_INCREMENT,
  `IdVenta` int NOT NULL,
  `MetodoPago` varchar(50) NOT NULL,
  `CodigoOperacion` varchar(50) DEFAULT NULL,
  `Monto` decimal(8,2) NOT NULL,
  `EstadoPago` varchar(20) DEFAULT 'Validado',
  PRIMARY KEY (`IdPago`),
  CONSTRAINT `pago_ibfk_1` FOREIGN KEY (`IdVenta`) REFERENCES `venta` (`IdVenta`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `caja_diaria` (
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

-- =========================================================
-- 5. FACTURACIÓN ELECTRÓNICA SUNAT (MAESTRA Y DETALLE)
-- =========================================================

CREATE TABLE IF NOT EXISTS `comprobante_electronico` (
  `IdComprobante` int NOT NULL AUTO_INCREMENT,
  `IdVenta` int DEFAULT NULL,
  `IdEmpresa` int NOT NULL DEFAULT '1',
  `IdCliente` int NOT NULL,
  `CodigoTipoComprobante` char(2) NOT NULL,
  `Serie` char(4) NOT NULL,
  `Correlativo` int NOT NULL,
  `NumeroCompleto` varchar(20) NOT NULL,
  `FechaEmision` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `Moneda` char(3) NOT NULL DEFAULT 'PEN',
  `OpGravada` decimal(12,2) NOT NULL DEFAULT '0.00',
  `OpExonerada` decimal(12,2) NOT NULL DEFAULT '0.00',
  `OpInafecta` decimal(12,2) NOT NULL DEFAULT '0.00',
  `TotalIgv` decimal(12,2) NOT NULL DEFAULT '0.00',
  `ImporteTotal` decimal(12,2) NOT NULL DEFAULT '0.00',
  `IdComprobanteReferencia` int DEFAULT NULL,
  `IdMotivoNota` int DEFAULT NULL,
  `SustentoNota` varchar(250) DEFAULT NULL,
  `EstadoSunat` varchar(20) NOT NULL DEFAULT 'ACEPTADO',
  `CodigoRespuestaSunat` varchar(10) DEFAULT '0',
  `MensajeRespuestaSunat` varchar(255) DEFAULT NULL,
  `HashCpe` varchar(100) DEFAULT NULL,
  `FechaRespuestaSunat` datetime DEFAULT NULL,
  PRIMARY KEY (`IdComprobante`),
  UNIQUE KEY `uq_numero_completo` (`NumeroCompleto`),
  CONSTRAINT `fk_comp_venta` FOREIGN KEY (`IdVenta`) REFERENCES `venta` (`IdVenta`),
  CONSTRAINT `fk_comp_empresa` FOREIGN KEY (`IdEmpresa`) REFERENCES `empresa_emisora` (`IdEmpresa`),
  CONSTRAINT `fk_comp_cliente` FOREIGN KEY (`IdCliente`) REFERENCES `cliente` (`IdCliente`),
  CONSTRAINT `fk_comp_tipo` FOREIGN KEY (`CodigoTipoComprobante`) REFERENCES `sunat_tipo_comprobante` (`Codigo`),
  CONSTRAINT `fk_comp_ref` FOREIGN KEY (`IdComprobanteReferencia`) REFERENCES `comprobante_electronico` (`IdComprobante`),
  CONSTRAINT `fk_comp_motivo` FOREIGN KEY (`IdMotivoNota`) REFERENCES `sunat_motivo_nota` (`IdMotivo`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `comprobante_detalle` (
  `IdComprobanteDetalle` int NOT NULL AUTO_INCREMENT,
  `IdComprobante` int NOT NULL,
  `IdTexto` int DEFAULT NULL,
  `Orden` int NOT NULL,
  `UnidadMedida` varchar(5) NOT NULL DEFAULT 'NIU',
  `Cantidad` decimal(12,4) NOT NULL,
  `CodigoProducto` varchar(30) DEFAULT NULL,
  `Descripcion` varchar(500) NOT NULL,
  `ValorUnitario` decimal(12,6) NOT NULL,
  `PrecioUnitario` decimal(12,6) NOT NULL,
  `TipoAfectacionIgv` char(2) NOT NULL,
  `IgvItem` decimal(12,2) NOT NULL DEFAULT '0.00',
  `ValorVentaItem` decimal(12,2) NOT NULL,
  `TotalItem` decimal(12,2) NOT NULL,
  PRIMARY KEY (`IdComprobanteDetalle`),
  CONSTRAINT `fk_compdet_comp` FOREIGN KEY (`IdComprobante`) REFERENCES `comprobante_electronico` (`IdComprobante`),
  CONSTRAINT `fk_compdet_texto` FOREIGN KEY (`IdTexto`) REFERENCES `texto_escolar` (`IdTexto`),
  CONSTRAINT `fk_compdet_unidad` FOREIGN KEY (`UnidadMedida`) REFERENCES `sunat_unidad_medida` (`Codigo`),
  CONSTRAINT `fk_compdet_afectacion` FOREIGN KEY (`TipoAfectacionIgv`) REFERENCES `sunat_tipo_afectacion_igv` (`Codigo`)
) ENGINE=InnoDB;