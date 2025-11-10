# Guía Completa para Probar el Sistema ERP

## Paso 1: Preparar la Base de Datos

### Opción A: SQL Server Local
1. Abre SQL Server Management Studio
2. Ejecuta el script `database-setup.sql` que está en la raíz del proyecto
3. Verifica que la base de datos `erp_practica` se haya creado

### Opción B: SQL Server Express LocalDB
```bash
# Si usas LocalDB, cambia en .env:
DB_HOST=(localdb)\\MSSQLLocalDB
DB_PORT=1433
```

## Paso 2: Configurar Variables de Entorno

Edita el archivo `.env` con tus credenciales:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=1433
DB_USERNAME=sa
DB_PASSWORD=TuPassword123
DB_DATABASE=erp_practica

# JWT Configuration  
JWT_SECRET=mi-super-secreto-jwt-cambiar-en-produccion
JWT_EXPIRES_IN=24h

# Application Configuration
PORT=3000
NODE_ENV=development
```

## Paso 3: Iniciar la Aplicación

```bash
# Instalar dependencias (si no lo hiciste)
npm install

# Iniciar en modo desarrollo
npm run start:dev
```

La aplicación debería mostrar:
```
Aplicación corriendo en puerto 3000
```

## Paso 4: Probar con Postman, Thunder Client o cURL

### 1. Registrar un Usuario

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez", 
    "email": "juan@test.com",
    "password": "password123"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan@test.com",
    "password": "password123"
  }'
```

**Respuesta esperada:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "usuarioId": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "email": "juan@test.com"
  }
}
```

**⚠️ IMPORTANTE: Guarda el `access_token` para las siguientes pruebas**

### 3. Obtener Provincias (requiere autenticación)

```bash
curl -X GET http://localhost:3000/provincias \
  -H "Authorization: Bearer TU_ACCESS_TOKEN_AQUI"
```

### 4. Crear una Provincia

```bash
curl -X POST http://localhost:3000/provincias \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN_AQUI" \
  -d '{
    "nombre": "Nueva Provincia"
  }'
```

### 5. Obtener Localidades

```bash
curl -X GET http://localhost:3000/localidades \
  -H "Authorization: Bearer TU_ACCESS_TOKEN_AQUI"
```

### 6. Crear una Localidad

```bash
curl -X POST http://localhost:3000/localidades \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN_AQUI" \
  -d '{
    "nombre": "Nueva Localidad",
    "provinciaId": 1
  }'
```

## Paso 5: Probar con Postman (Recomendado)

### Importar Collection
Crea una collection en Postman con estas requests:

1. **POST** `/auth/register` - Registro
2. **POST** `/auth/login` - Login  
3. **GET** `/provincias` - Listar provincias
4. **POST** `/provincias` - Crear provincia
5. **GET** `/provincias/{id}` - Obtener provincia por ID
6. **PATCH** `/provincias/{id}` - Actualizar provincia
7. **DELETE** `/provincias/{id}` - Eliminar provincia
8. **GET** `/localidades` - Listar localidades
9. **GET** `/localidades/provincia/{provinciaId}` - Localidades por provincia
10. **POST** `/localidades` - Crear localidad

### Variables de Entorno en Postman
- `baseUrl`: `http://localhost:3000`
- `token`: `{{access_token}}` (se actualiza automáticamente después del login)

## Posibles Problemas y Soluciones

### Error de Conexión a Base de Datos
```
ConnectionError: Failed to connect to localhost:1433
```

**Soluciones:**
1. Verifica que SQL Server esté corriendo
2. Verifica credenciales en `.env`
3. Verifica que el puerto 1433 esté abierto
4. Intenta con `127.0.0.1` en lugar de `localhost`

### Error de Autenticación
```
401 Unauthorized
```

**Soluciones:**
1. Verifica que incluiste el header `Authorization: Bearer TOKEN`
2. Verifica que el token no haya expirado
3. Realiza login nuevamente para obtener un token fresco

### Error de Validación
```
400 Bad Request - Validation failed
```

**Soluciones:**
1. Verifica que todos los campos requeridos estén presentes
2. Verifica los tipos de datos (strings, numbers)
3. Verifica las longitudes máximas de los campos

## Endpoints Disponibles

### Autenticación (sin token)
- `POST /auth/register` - Registrar usuario
- `POST /auth/login` - Iniciar sesión

### Provincias (con token)
- `GET /provincias` - Listar todas
- `POST /provincias` - Crear nueva
- `GET /provincias/{id}` - Obtener por ID  
- `PATCH /provincias/{id}` - Actualizar
- `DELETE /provincias/{id}` - Eliminar

### Localidades (con token)
- `GET /localidades` - Listar todas
- `POST /localidades` - Crear nueva
- `GET /localidades/{id}` - Obtener por ID
- `GET /localidades/provincia/{provinciaId}` - Por provincia
- `PATCH /localidades/{id}` - Actualizar  
- `DELETE /localidades/{id}` - Eliminar

¡El sistema está listo para ser probado! 🚀