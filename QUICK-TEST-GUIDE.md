# 🚀 Guía Completa de Pruebas del Sistema ERP

## ✅ Estado Actual
- ✅ **Aplicación compilada**: Sin errores de TypeScript
- ✅ **Dependencias instaladas**: Todas las librerías necesarias
- ✅ **Configuración SQL**: Detectando SQL Server Express
- ⚠️ **Conexión BD**: Problema de autenticación con Windows Auth

## 🔧 Solución Inmediata: Probar sin Base de Datos

Para que puedas probar la API inmediatamente, vamos a crear una versión temporal sin base de datos.

### 1. Deshabilitar temporalmente TypeORM

Edita el archivo `src/app.module.ts` y comenta la configuración de TypeORM:

```typescript
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, jwtConfig],
    }),
    // TypeOrmModule.forRootAsync({
    //   // ... toda la configuración comentada
    // }),
    AuthModule,
    ProvinciasModule,
    LocalidadesModule,
  ],
  // ...
})
```

### 2. Probar la API sin Base de Datos

Con esto podrás probar:
- ✅ **Endpoints de autenticación** (aunque no persista datos)
- ✅ **Validaciones de DTOs**
- ✅ **Guards JWT**
- ✅ **Estructura general**

## 🧪 Pruebas Paso a Paso

### PASO 1: Verificar que el servidor está corriendo

```bash
curl http://localhost:3000
```

**Respuesta esperada:**
```
Hello World!
```

### PASO 2: Probar registro (simulado)

```bash
curl -X POST http://localhost:3000/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez",
    "email": "juan@test.com", 
    "password": "password123"
  }'
```

### PASO 3: Probar login (simulado)

```bash
curl -X POST http://localhost:3000/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "juan@test.com",
    "password": "password123"
  }'
```

### PASO 4: Probar endpoint protegido

```bash
curl -X GET http://localhost:3000/provincias \\
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

## 📋 Colección Postman

### Variables de Entorno
- `baseUrl`: `http://localhost:3000`
- `token`: `{{access_token}}`

### Requests

#### 1. Health Check
- **GET** `{{baseUrl}}/`

#### 2. Registro
- **POST** `{{baseUrl}}/auth/register`
- **Body (JSON):**
```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan@test.com",
  "password": "password123"
}
```

#### 3. Login
- **POST** `{{baseUrl}}/auth/login`
- **Body (JSON):**
```json
{
  "email": "juan@test.com", 
  "password": "password123"
}
```
- **Tests (para guardar token):**
```javascript
if (responseCode.code === 200) {
    const response = JSON.parse(responseBody);
    pm.environment.set("access_token", response.access_token);
}
```

#### 4. Listar Provincias
- **GET** `{{baseUrl}}/provincias`
- **Headers:** `Authorization: Bearer {{token}}`

#### 5. Crear Provincia
- **POST** `{{baseUrl}}/provincias`
- **Headers:** `Authorization: Bearer {{token}}`
- **Body (JSON):**
```json
{
  "nombre": "Buenos Aires"
}
```

## 🔍 Validar Funcionamiento

### ✅ Lo que DEBE funcionar sin BD:
1. **Servidor inicia** correctamente
2. **Endpoint raíz** responde "Hello World!"
3. **Validaciones de DTOs** funcionan
4. **JWT** se genera correctamente
5. **Guards** protegen rutas
6. **Errores 401** al acceder sin token
7. **Errores 400** con datos inválidos

### ⚠️ Lo que NO funcionará sin BD:
1. **Persistencia de usuarios** (no se guardan)
2. **Login real** (no verifica contraseñas)
3. **CRUD de entidades** (no hay datos)

## 🎯 Próximo Paso: Configurar SQL Server

Una vez que verifiques que todo funciona, podemos:

1. **Verificar TCP/IP habilitado** en SQL Server
2. **Configurar puerto específico** (ej: 1433)  
3. **Habilitar autenticación mixta** si es necesario
4. **Crear usuario SQL** específico para la app

## 🚀 Comandos Rápidos

```bash
# Detener servidor actual
Ctrl + C

# Comentar TypeORM en app.module.ts (manual)

# Reiniciar
npm run start:dev

# Probar servidor
curl http://localhost:3000

# Probar con Postman/Thunder Client
# Importar colección desde arriba
```

---

**💡 Tip:** Una vez que funcione sin BD, será mucho más fácil debuggear la conexión SQL Server por separado.