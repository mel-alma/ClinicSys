# ClinicSys — Sistema de Gestion Clinica

Aplicacion full-stack para la gestion de una clinica: Dashboard, Pacientes, Doctores y Consultas.

- **Frontend:** React 18 + Vite + React Router + Recharts + Lucide Icons
- **Backend:** Node.js + Express + MySQL (mysql2) + JWT + bcrypt
- **Base de datos:** MySQL

## Estructura del proyecto

```
clinica-app/
├── backend/     -> API REST (Node.js + Express + MySQL)
└── frontend/    -> Interfaz web (React + Vite)
```

## 1. Requisitos previos

- Node.js 18 o superior
- MySQL 8 (o compatible) corriendo localmente

## 2. Configurar la base de datos

```bash
mysql -u root -p < backend/database/schema.sql
```

Esto crea la base `clinica_db` con las tablas: `usuarios`, `especialidades`, `doctores`, `pacientes`, `consultas`.

## 3. Levantar el backend

```bash
cd backend
cp .env.example .env
# Edita .env con tus credenciales de MySQL (DB_USER, DB_PASSWORD, etc.)

npm install
npm run seed     # crea el usuario admin y especialidades de ejemplo
npm run dev       # arranca en http://localhost:4000
```

Usuario administrador creado por el seed:
- **Email:** admin@clinica.com
- **Password:** Admin123!

## 4. Levantar el frontend

En otra terminal:

```bash
cd frontend
cp .env.example .env
# VITE_API_URL debe apuntar a tu backend, por defecto http://localhost:4000/api

npm install
npm run dev       # arranca en http://localhost:5173
```

Abre `http://localhost:5173` e inicia sesion con el usuario admin.

## 5. Modulos incluidos

- **Dashboard:** estadisticas generales (pacientes, doctores, consultas del dia y pendientes), grafica de consultas por mes, grafica de consultas por estado y tabla de proximas consultas.
- **Pacientes:** listado con busqueda, alta, edicion y baja. Incluye datos clinicos basicos (tipo de sangre, alergias, genero).
- **Doctores:** listado con busqueda, alta, edicion y baja. Incluye especialidad, horario de atencion y cedula profesional.
- **Consultas:** agenda de citas relacionando paciente + doctor, con estado (pendiente, en curso, completada, cancelada), diagnostico, tratamiento y notas.

## 6. Roles de usuario

El sistema soporta tres roles definidos en la tabla `usuarios`: `admin`, `doctor`, `recepcionista`.
- Solo `admin` puede crear/editar/eliminar doctores.
- `admin` y `recepcionista` pueden eliminar pacientes y consultas.
- Todos los roles autenticados pueden ver el dashboard y crear/editar pacientes y consultas.

Puedes ajustar estos permisos en `backend/src/routes/*.routes.js` (middleware `autorizar`).

## 7. Notas

- El JWT expira segun `JWT_EXPIRES_IN` en el `.env` del backend (por defecto 8h).
- Cambia `JWT_SECRET` antes de usar esto en produccion.
- El frontend guarda el token en `localStorage`.
