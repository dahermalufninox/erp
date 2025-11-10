-- Script para crear usuario de SQL Server Authentication
-- Ejecutar este script en SQL Server Management Studio o sqlcmd

USE [master];
GO

-- Crear login
CREATE LOGIN erp_user WITH PASSWORD = 'ERP@2025!Secure';
GO

-- Cambiar a la base de datos erp_practica
USE [erp_practica];
GO

-- Crear usuario en la base de datos
CREATE USER erp_user FOR LOGIN erp_user;
GO

-- Asignar permisos
ALTER ROLE db_datareader ADD MEMBER erp_user;
ALTER ROLE db_datawriter ADD MEMBER erp_user;
ALTER ROLE db_ddladmin ADD MEMBER erp_user;
GO

PRINT 'Usuario erp_user creado exitosamente';
PRINT 'Password: ERP@2025!Secure';
GO
