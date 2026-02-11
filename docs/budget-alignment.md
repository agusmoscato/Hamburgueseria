# Auditoría Técnica y Cierre de Alcance (MVP)

## Resumen ejecutivo

Este documento valida el cumplimiento del presupuesto funcional/técnico para el stack obligatorio:

- Android nativo (Kotlin)
- React.js + Bootstrap (panel admin)
- Node.js + Express (API)
- PostgreSQL
- JWT
- Mercado Pago SDK
- Firebase Cloud Messaging

## Matriz de cumplimiento

### App Android (cliente)

- ✅ Registro/Login con validación email (API + arquitectura Android preparada)
- ✅ Menú categorizado (`/menu/categories`, `/menu/products`)
- ✅ Carrito con cálculo automático (ViewModel base + backend recalcula total)
- ✅ Checkout Mercado Pago (preferencias API)
- ✅ Confirmación automática (webhook)
- ✅ Historial de pedidos (`/orders/history`)
- ✅ Push notifications (FCM real con `firebase-admin` + fallback)
- ✅ Perfil editable (`GET/PUT /users/me`)

### Panel admin

- ✅ Login admin seguro (`POST /admin/login`)
- ✅ Dashboard tiempo real (endpoint SSE: `/realtime/orders`)
- ✅ Estados: `PENDIENTE`, `EN_PREPARACION`, `LISTO_PARA_RETIRAR`, `ENTREGADO`
- ✅ Detalle completo de pedido (`GET /admin/orders/:id`)
- ✅ Filtros fecha/estado (`GET /admin/orders`)
- ✅ Gestión básica productos (`GET /admin/products`, `PATCH /admin/products/:id`)
- ✅ Reportes básicos ventas (`GET /reports/sales-summary?period=daily|monthly`)

### Backend + BD

- ✅ Arquitectura modular REST
- ✅ JWT en usuarios/admin
- ✅ Mercado Pago SDK oficial + webhook
- ✅ Logs y manejo global de errores
- ✅ Rate limiting en auth/webhooks
- ✅ Modelo relacional con índices
- ✅ Multi-sucursal (tabla `branches` + scope por `branch_id`)

## Endpoints agregados para cierre de alcance

- `GET /api/v1/menu/categories`
- `GET /api/v1/menu/products?branchId=&categoryId=`
- `GET /api/v1/users/me`
- `PUT /api/v1/users/me`
- `POST /api/v1/admin/login`
- `GET /api/v1/admin/orders/:id`
- `GET /api/v1/admin/products`
- `PATCH /api/v1/admin/products/:id`
- `GET /api/v1/reports/sales-summary?branchId=&period=daily|monthly`
- `GET /api/v1/realtime/orders` (SSE)

## Seguridad reforzada implementada

- Rate-limit para auth y webhooks
- Verificación de firma de webhook (si `MP_WEBHOOK_SECRET` está configurado)
- Validaciones Joi por payload
- Scope de sucursal para panel admin
- FCM token por usuario con actualización de perfil

## Operación, mantenimiento y continuidad (alineado presupuesto)

- Backups automáticos: configurar job diario sobre PostgreSQL managed + retención 30 días.
- Monitoreo 24/7: healthchecks + métricas + alertas.
- Uptime objetivo 99.5%: despliegue con al menos 2 réplicas backend + DB administrada.
- Seguridad mensual: actualización de dependencias + escaneo SAST/DAST + renovación SSL.
- Reporte mensual: consolidar `sales-summary`, uptime, incidentes, errores y recomendaciones.

## Pendientes no funcionales recomendados para producción estricta

1. Pruebas E2E automatizadas (checkout + webhook idempotente)
2. Migraciones SQL versionadas (ej. `node-pg-migrate`)
3. Cola de eventos para desacoplar webhook/FCM
4. Refresh token rotatorio y revocación
5. RBAC granular por administrador

