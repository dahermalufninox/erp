# Prueba de Endpoints - ERP API

Base URL: `http://localhost:3000`

## 1. Register (Registro de Usuario)

**Endpoint:** `POST /auth/register`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "nombre": "Ana",
  "apellido": "Martinez",
  "email": "ana.martinez@example.com",
  "password": "SecurePass123!"
}
```

**Respuesta esperada (201):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "usuarioId": 7,
    "nombre": "Ana",
    "apellido": "Martinez",
    "email": "ana.martinez@example.com"
  }
}
```

---

## 2. Login

**Endpoint:** `POST /auth/login`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "email": "ana.martinez@example.com",
  "password": "SecurePass123!"
}
```

**Respuesta esperada (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "usuarioId": 7,
    "nombre": "Ana",
    "apellido": "Martinez",
    "email": "ana.martinez@example.com"
  }
}
```

---

## 3. Crear Provincia (requiere JWT)

**Endpoint:** `POST /provincias`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "Buenos Aires"
}
```

**Respuesta esperada (201):**
```json
{
  "nombre": "Buenos Aires",
  "provinciaId": 1
}
```

---

## 4. Listar Provincias (requiere JWT)

**Endpoint:** `GET /provincias`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
[
  {
    "provinciaId": 1,
    "nombre": "Buenos Aires"
  }
]
```

---

## 5. Crear Localidad (requiere JWT)

**Endpoint:** `POST /localidades`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "La Plata",
  "provinciaId": 1
}
```

**Respuesta esperada (201):**
```json
{
  "nombre": "La Plata",
  "provinciaId": 1,
  "localidadId": 1
}
```

---

## 6. Listar Localidades (requiere JWT)

**Endpoint:** `GET /localidades`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
[
  {
    "localidadId": 1,
    "nombre": "La Plata",
    "provinciaId": 1,
    "provincia": {
      "provinciaId": 1,
      "nombre": "Buenos Aires"
    }
  }
]
```

---

## 7. Obtener Localidad por ID (requiere JWT)

**Endpoint:** `GET /localidades/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
{
  "localidadId": 1,
  "nombre": "La Plata",
  "provinciaId": 1,
  "provincia": {
    "provinciaId": 1,
    "nombre": "Buenos Aires"
  }
}
```

---

## 8. Listar Localidades por Provincia (requiere JWT)

**Endpoint:** `GET /localidades/provincia/:provinciaId`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
[
  {
    "localidadId": 1,
    "nombre": "La Plata",
    "provinciaId": 1,
    "provincia": {
      "provinciaId": 1,
      "nombre": "Buenos Aires"
    }
  }
]
```

---

## 9. Actualizar Localidad (requiere JWT)

**Endpoint:** `PATCH /localidades/:id`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "La Plata - Actualizada",
  "provinciaId": 1
}
```

**Respuesta esperada (200):**
```json
{
  "localidadId": 1,
  "nombre": "La Plata - Actualizada",
  "provinciaId": 1,
  "provincia": {
    "provinciaId": 1,
    "nombre": "Buenos Aires"
  }
}
```

---

## 10. Eliminar Localidad (requiere JWT)

**Endpoint:** `DELETE /localidades/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```
Localidad eliminada exitosamente
```

---

## 11. Crear Cliente (requiere JWT)

**Endpoint:** `POST /clientes`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan.perez@example.com",
  "provinciaId": 1,
  "localidadId": 1
}
```

**Respuesta esperada (201):**
```json
{
  "clienteId": 1,
  "nombre": "Juan Pérez",
  "email": "juan.perez@example.com",
  "provinciaId": 1,
  "localidadId": 1,
  "fechaAlta": "2025-11-08T10:30:00.000Z"
}
```

---

## 12. Listar Clientes (requiere JWT)

**Endpoint:** `GET /clientes`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
[
  {
    "clienteId": 1,
    "nombre": "Juan Pérez",
    "email": "juan.perez@example.com",
    "fechaAlta": "2025-11-08T10:30:00.000Z",
    "provinciaId": 1,
    "localidadId": 1,
    "provincia": {
      "provinciaId": 1,
      "nombre": "Buenos Aires"
    },
    "localidad": {
      "localidadId": 1,
      "nombre": "La Plata",
      "provinciaId": 1
    }
  }
]
```

---

## 13. Obtener Cliente por ID (requiere JWT)

**Endpoint:** `GET /clientes/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
{
  "clienteId": 1,
  "nombre": "Juan Pérez",
  "email": "juan.perez@example.com",
  "fechaAlta": "2025-11-08T10:30:00.000Z",
  "provinciaId": 1,
  "localidadId": 1,
  "provincia": {
    "provinciaId": 1,
    "nombre": "Buenos Aires"
  },
  "localidad": {
    "localidadId": 1,
    "nombre": "La Plata",
    "provinciaId": 1
  }
}
```

---

## 14. Actualizar Cliente (requiere JWT)

**Endpoint:** `PATCH /clientes/:id`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "Juan Pérez Actualizado",
  "email": "juan.updated@example.com"
}
```

**Respuesta esperada (200):**
```json
{
  "clienteId": 1,
  "nombre": "Juan Pérez Actualizado",
  "email": "juan.updated@example.com",
  "fechaAlta": "2025-11-08T10:30:00.000Z",
  "provinciaId": 1,
  "localidadId": 1,
  "provincia": {
    "provinciaId": 1,
    "nombre": "Buenos Aires"
  },
  "localidad": {
    "localidadId": 1,
    "nombre": "La Plata",
    "provinciaId": 1
  }
}
```

---

## 15. Eliminar Cliente (requiere JWT)

**Endpoint:** `DELETE /clientes/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```
Cliente eliminado exitosamente
```

---

## 16. Actualizar Provincia (requiere JWT)

**Endpoint:** `PATCH /provincias/:id`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "Buenos Aires - Actualizada"
}
```

**Respuesta esperada (200):**
```json
{
  "provinciaId": 1,
  "nombre": "Buenos Aires - Actualizada"
}
```

---

## 17. Eliminar Provincia (requiere JWT)

**Endpoint:** `DELETE /provincias/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```
Provincia eliminada exitosamente
```

---

## 18. Obtener Provincia por ID (requiere JWT)

**Endpoint:** `GET /provincias/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
{
  "provinciaId": 1,
  "nombre": "Buenos Aires",
  "localidades": [
    {
      "localidadId": 1,
      "nombre": "La Plata",
      "provinciaId": 1
    }
  ]
}
```

---

## 19. Crear Rol (requiere JWT)

**Endpoint:** `POST /roles`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "Administrador",
  "descripcion": "Rol de administrador del sistema"
}
```

**Respuesta esperada (201):**
```json
{
  "rolId": 1,
  "nombre": "Administrador",
  "descripcion": "Rol de administrador del sistema"
}
```

---

## 20. Listar Roles (requiere JWT)

**Endpoint:** `GET /roles`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
[
  {
    "rolId": 1,
    "nombre": "Administrador",
    "descripcion": "Rol de administrador del sistema",
    "usuarioRoles": []
  }
]
```

---

## 21. Obtener Rol por ID (requiere JWT)

**Endpoint:** `GET /roles/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
{
  "rolId": 1,
  "nombre": "Administrador",
  "descripcion": "Rol de administrador del sistema",
  "usuarioRoles": []
}
```

---

## 22. Actualizar Rol (requiere JWT)

**Endpoint:** `PATCH /roles/:id`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "Super Admin",
  "descripcion": "Rol de super administrador"
}
```

**Respuesta esperada (200):**
```json
{
  "rolId": 1,
  "nombre": "Super Admin",
  "descripcion": "Rol de super administrador"
}
```

---

## 23. Eliminar Rol (requiere JWT)

**Endpoint:** `DELETE /roles/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```
Rol eliminado exitosamente
```

---

## 24. Crear Usuario (requiere JWT)

**Endpoint:** `POST /usuarios`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "Carlos",
  "apellido": "Gomez",
  "email": "carlos.gomez@example.com",
  "password": "SecurePass456!",
  "activo": true
}
```

**Respuesta esperada (201):**
```json
{
  "usuarioId": 8,
  "nombre": "Carlos",
  "apellido": "Gomez",
  "email": "carlos.gomez@example.com",
  "activo": true
}
```

---

## 25. Listar Usuarios (requiere JWT)

**Endpoint:** `GET /usuarios`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
[
  {
    "usuarioId": 7,
    "nombre": "Ana",
    "apellido": "Martinez",
    "email": "ana.martinez@example.com",
    "activo": true,
    "usuarioRoles": []
  },
  {
    "usuarioId": 8,
    "nombre": "Carlos",
    "apellido": "Gomez",
    "email": "carlos.gomez@example.com",
    "activo": true,
    "usuarioRoles": []
  }
]
```

---

## 26. Obtener Usuario por ID (requiere JWT)

**Endpoint:** `GET /usuarios/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```json
{
  "usuarioId": 8,
  "nombre": "Carlos",
  "apellido": "Gomez",
  "email": "carlos.gomez@example.com",
  "activo": true,
  "usuarioRoles": []
}
```

---

## 27. Actualizar Usuario (requiere JWT)

**Endpoint:** `PATCH /usuarios/:id`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {tu_access_token}
```

**Body:**
```json
{
  "nombre": "Carlos Alberto",
  "activo": false
}
```

**Respuesta esperada (200):**
```json
{
  "usuarioId": 8,
  "nombre": "Carlos Alberto",
  "apellido": "Gomez",
  "email": "carlos.gomez@example.com",
  "activo": false
}
```

---

## 28. Eliminar Usuario (requiere JWT)

**Endpoint:** `DELETE /usuarios/:id`

**Headers:**
```
Authorization: Bearer {tu_access_token}
```

**Respuesta esperada (200):**
```
Usuario eliminado exitosamente
```

---

## Notas:

1. El servidor está corriendo en `http://localhost:3000`
2. Primero registra un usuario con `/auth/register`
3. Copia el `access_token` de la respuesta
4. Usa ese token en el header `Authorization: Bearer {token}` para los endpoints protegidos
5. Si Hoppscotch da error "failed running request on extension", intenta:
   - Usar Postman en su lugar
   - Verificar que el servidor esté corriendo
   - Desactivar cualquier extensión de proxy/VPN
   - Cambiar a "No Proxy" en configuración de Hoppscotch
