# Car Rental

Aplicación web de alquiler de vehículos pensada como producto genérico para cualquier negocio de renta. Tiene dos áreas:

1. **Área pública (clientes):** catálogo digital de vehículos disponibles para alquiler y formulario de reserva.
2. **Dashboard de administración:** acceso exclusivo para empleados del negocio. Permite gestionar vehículos (con todos sus detalles), reservas y estados.

## Propósito

Digitalizar la gestión de una flota de vehículos en alquiler: los clientes pueden consultar disponibilidad y reservar online, mientras el personal administra la flota, las reservas y los datos operativos desde un panel privado.

## Funcionalidades

### Área pública
- Landing / página principal (`/`)
- Registro e inicio de sesión (`/auth`)
- Catálogo de vehículos con filtros (`/catalogo`)
- Detalle de vehículo (`/vehiculo/:id/detalles`)
- Creación y consulta de reservas (`/reservas`)

### Dashboard de administración (`/dashboard`)
- Resumen principal (tarjetas de métricas)
- Gestión de vehículos: listado, creación, edición (imágenes, detalles legales, marca, transmisión, motorización)
- Gestión de reservas y sus estados
- Gestión de usuarios

### API (Express)
Recursos expuestos bajo `/api`: `car`, `brand`, `transmission`, `motorization`, `user`, `reservation`. Incluye autenticación por cookie httpOnly con JWT y roles (`CLIENTE`, `ADMIN`), subida de archivos (multer) y validación de DTOs.

## Stack tecnológico

### Frontend (`client/`)
- React 19 + TypeScript
- Vite 7
- React Router DOM 7
- Tailwind CSS 4
- Axios (con credenciales)
- Headless UI, @dnd-kit
- SweetAlert2, Zod

### Backend (`server/`)
- Node.js + Express 5 + TypeScript
- Sequelize 6 + sequelize-typescript
- MySQL (mysql2)
- Autenticación: JWT en cookie httpOnly, bcrypt
- multer (uploads), cors, cookie-parser
- class-validator / class-transformer, tsyringe

### Base de datos
- MySQL. El esquema se sincroniza automáticamente al arrancar (`sequelize.sync()`). No hay migraciones.

## Monorepo

Repositorio multipaquete con npm workspaces (`client`, `server`) y `concurrently` para desarrollo paralelo.

### Comandos (desde la raíz)
- `npm run dev` — levanta server y client en paralelo
- `npm run dev:server` — solo backend
- `npm run dev:client` — solo frontend
- `npm run build` — build del client
- `npm run lint` — lint del client

### Comandos por paquete
- Server dev: `cd server && npm run dev` (`npx tsx watch ./src/index.ts`)
- Server typecheck: `cd server && npx tsc --noEmit`
- Client dev: `cd client && npm run dev`
- Client build: `cd client && npm run build`
- Client lint: `cd client && npm run lint`

### Instalación de dependencias
- Dependencia de un paquete: `npm install <pkg> -w client` (o `-w server`)
- Dependencia compartida/tooling: instalar en la raíz

## Variables de entorno

### `server/.env`
`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_DIALECT` (default `mysql`), `FRONTEND_URL`, `SECRET_KEY`. (`DB_PORT` está definido pero no se lee.)

### `client/.env`
`VITE_API_URL` (default `http://localhost:3000`).

## Estructura

```
car-rental/
├── client/          # React + Vite
├── server/          # Express + Sequelize
├── package.json     # workspaces + scripts dev
└── README.md
```

## Notas
- MySQL debe estar corriendo localmente (BD `car_rental`).
- Uploads servidos en `/uploads` desde `server/uploads/`.
- CORS permite solo `FRONTEND_URL`.
- No existen tests en el client; el server tiene tests con Jest (ts-jest).
