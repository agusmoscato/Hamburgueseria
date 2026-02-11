# Hamburguesería Platform Base Architecture

Base estructural lista para producción para:

- **Android nativo (Kotlin + Material Design)**
- **Panel Admin Web (React.js + Bootstrap)**
- **Backend (Node.js + Express.js, JWT, Mercado Pago, FCM)**
- **PostgreSQL relacional optimizada**

Incluye diseño preparado para escalar a múltiples sucursales mediante `branches` + `branch_id` en entidades operativas.

## Documentación

- Arquitectura y flujo end-to-end: `docs/architecture.md`
- Modelo de base de datos: `docs/database-model.md`
- SQL base con índices: `backend/sql/schema.sql`
- Auditoría de cumplimiento vs presupuesto: `docs/budget-alignment.md`

## Funcionalidades cubiertas en la base

- Auth cliente (`register/login`) + auth admin (`admin/login`) con JWT
- Menú categorizado por sucursal (`/menu/categories`, `/menu/products`)
- Carrito/pedido con recálculo backend (`/orders`)
- Checkout Mercado Pago (`/payments/preferences`)
- Webhook Mercado Pago con validación de firma y actualización automática de pedido/pago
- Notificaciones push con FCM (real + fallback degradado)
- Perfil editable (`GET/PUT /users/me`)
- Panel admin: pedidos, detalle, filtros, cambio de estado
- Gestión básica de productos y reportes de ventas diarios/mensuales
- Streaming de pedidos en tiempo real (SSE)

## Estado objetivo

Esta base cubre el alcance MVP del presupuesto y deja listos los puntos de endurecimiento final para producción estricta (tests E2E, migraciones versionadas, colas, observabilidad avanzada).

