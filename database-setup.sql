-- ============================================
-- SCRIPT PARA CREAR LA BASE DE DATOS ERP
-- ============================================

-- Crear la base de datos
CREATE DATABASE erp_practica;
GO

-- Usar la base de datos
USE erp_practica;
GO

-- Tabla: Provincias
CREATE TABLE Provincias (
    ProvinciaId INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(120) NOT NULL
);

-- Tabla: Localidades
CREATE TABLE Localidades (
    LocalidadId INT IDENTITY(1,1) PRIMARY KEY,
    ProvinciaId INT NOT NULL,
    Nombre NVARCHAR(120) NOT NULL,
    FOREIGN KEY (ProvinciaId) REFERENCES Provincias(ProvinciaId)
);

-- Tabla: Clientes
CREATE TABLE Clientes (
    ClienteId INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(120) NOT NULL,
    Email NVARCHAR(320) NULL,
    FechaAlta DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    ProvinciaId INT NULL,
    LocalidadId INT NULL,
    FOREIGN KEY (ProvinciaId) REFERENCES Provincias(ProvinciaId),
    FOREIGN KEY (LocalidadId) REFERENCES Localidades(LocalidadId)
);

-- Tabla: Roles
CREATE TABLE Roles (
    RolId INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(100) NULL,
    Descripcion NVARCHAR(255) NULL
);

-- Tabla: Usuarios
CREATE TABLE Usuarios (
    UsuarioId INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(100) NULL,
    Apellido NVARCHAR(100) NULL,
    Email NVARCHAR(255) NULL,
    Password NVARCHAR(255) NOT NULL,
    Activo BIT NOT NULL DEFAULT 1
);

-- Tabla: UsuariosRoles (Relación Many-to-Many)
CREATE TABLE UsuariosRoles (
    UsuarioRolId INT IDENTITY(1,1) PRIMARY KEY,
    UsuarioId INT NOT NULL,
    RolId INT NOT NULL,
    FechaAsignacion DATETIME NOT NULL DEFAULT GETDATE(),
    Activo BIT NOT NULL DEFAULT 1,
    FOREIGN KEY (UsuarioId) REFERENCES Usuarios(UsuarioId),
    FOREIGN KEY (RolId) REFERENCES Roles(RolId)
);

-- Insertar datos de prueba
INSERT INTO Provincias (Nombre) VALUES 
('Buenos Aires'),
('Córdoba'),
('Santa Fe'),
('Mendoza');

INSERT INTO Localidades (ProvinciaId, Nombre) VALUES 
(1, 'La Plata'),
(1, 'Mar del Plata'),
(1, 'Bahía Blanca'),
(2, 'Córdoba Capital'),
(2, 'Villa Carlos Paz'),
(3, 'Rosario'),
(3, 'Santa Fe Capital'),
(4, 'Mendoza Capital');

GO

SELECT 'Base de datos creada exitosamente' AS Resultado;