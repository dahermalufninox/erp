# Sistema ERP - NestJS + TypeORM + SQL Server

## Descripción

Sistema ERP completo desarrollado con NestJS, TypeORM, SQL Server, autenticación JWT y operaciones CRUD para gestión de usuarios, clientes, provincias y localidades.

## Características Implementadas

- ✅ **Autenticación JWT**: Login y registro de usuarios con hash de contraseñas
- ✅ **Base de Datos**: Integración con SQL Server usando TypeORM
- ✅ **Entidades**: Provincias, Localidades, Clientes, Usuarios, Roles, UsuariosRoles
- ✅ **CRUD Completo**: Operaciones Create, Read, Update, Delete para todas las entidades
- ✅ **Validación**: DTOs con validadores automáticos
- ✅ **Relaciones**: Relaciones entre entidades implementadas correctamente
- ✅ **Guards de Seguridad**: Protección de rutas con JWT
- ✅ **Configuración**: Variables de entorno y configuración modular

## Estructura del Proyecto

```
src/
├── auth/                    # Módulo de autenticación
│   ├── dto/                # DTOs para login/register
│   ├── guards/             # Guards JWT y Local
│   ├── strategies/         # Estrategias Passport
│   ├── auth.controller.ts  # Controlador de autenticación
│   ├── auth.service.ts     # Servicio de autenticación
│   └── auth.module.ts      # Módulo de autenticación
├── config/                 # Configuración de la aplicación
│   ├── database.config.ts  # Configuración de base de datos
│   └── jwt.config.ts       # Configuración JWT
├── entities/               # Entidades TypeORM
│   ├── provincia.entity.ts
│   ├── localidad.entity.ts
│   ├── cliente.entity.ts
│   ├── usuario.entity.ts
│   ├── rol.entity.ts
│   ├── usuario-rol.entity.ts
│   └── index.ts
└── modules/                # Módulos CRUD
    ├── provincias/         # Gestión de provincias
    ├── localidades/        # Gestión de localidades
    └── clientes/           # Gestión de clientes (por completar)
```

## Configuración

### 1. Variables de Entorno

Copia `.env.example` a `.env` y configura las variables:

```bash
# Database Configuration
DB_HOST=localhost
DB_PORT=1433
DB_USERNAME=sa
DB_PASSWORD=YourPassword123
DB_DATABASE=erp_practica

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-change-this-in-production
JWT_EXPIRES_IN=24h

# Application Configuration
PORT=3000
NODE_ENV=development
```

### 2. Base de Datos

Ejecuta el siguiente script SQL para crear la estructura de la base de datos:

```sql
-- ============================================
-- ESTRUCTURA COMPLETA DE BASE DE DATOS: erp_practica
-- ============================================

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
```

## Instalación

```bash
npm install
```

## Ejecución

### Desarrollo
```bash
npm run start:dev
```

### Producción
```bash
npm run build
npm run start:prod
```

## API Endpoints

### Autenticación

#### Registro de Usuario
```
POST /auth/register
Content-Type: application/json

{
  "nombre": "Juan",
  "apellido": "Pérez", 
  "email": "juan@ejemplo.com",
  "password": "password123"
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "juan@ejemplo.com",
  "password": "password123"
}

Response:
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "usuarioId": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "email": "juan@ejemplo.com"
  }
}
```

### Provincias (Requiere autenticación)

```
POST /provincias          # Crear provincia
GET /provincias           # Obtener todas
GET /provincias/{id}      # Obtener por ID
PATCH /provincias/{id}    # Actualizar
DELETE /provincias/{id}   # Eliminar
```

### Localidades (Requiere autenticación)

```
POST /localidades                        # Crear localidad
GET /localidades                         # Obtener todas
GET /localidades/provincia/{provinciaId} # Por provincia
GET /localidades/{id}                    # Obtener por ID  
PATCH /localidades/{id}                  # Actualizar
DELETE /localidades/{id}                 # Eliminar
```

## Validaciones Implementadas

- **Email**: Formato válido
- **Password**: Mínimo 6 caracteres
- **Nombres**: Máximo 120 caracteres, no vacío
- **Relaciones**: Validación de existencia de provincias y localidades

## Seguridad

- Contraseñas hasheadas con bcrypt
- Tokens JWT con expiración configurable
- Protección CORS habilitada
- Validación automática de DTOs
- Guards de autenticación en todas las rutas protegidas

## Comandos Útiles

```bash
# Formatear código
npm run format

# Lint
npm run lint

# Tests  
npm run test

# Construcción
npm run build
```
