# Arquitectura Escalable - Hamburguesería

## 1) Estructura de carpetas completa

```txt
.
├── android-app/
│   └── app/src/main/java/com/hamburgueseria/
│       ├── data/
│       │   ├── local/
│       │   ├── remote/
│       │   └── repository/
│       ├── domain/
│       │   ├── model/
│       │   └── usecase/
│       ├── presentation/
│       │   ├── auth/
│       │   ├── menu/
│       │   ├── cart/
│       │   ├── checkout/
│       │   ├── orders/
│       │   ├── profile/
│       │   └── common/
│       └── di/
├── backend/
│   ├── sql/
│   │   └── schema.sql
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       ├── validators/
│       ├── app.js
│       └── server.js
├── frontend-admin/
│   └── src/
│       ├── components/layout/
│       ├── pages/
│       ├── services/
│       ├── routes/
│       └── context/
└── docs/
```

## 2) Backend - Arquitectura modular

- **Routes**: definen contratos REST.
- **Controllers**: traducción HTTP ↔ negocio.
- **Services**: reglas de negocio e integraciones (MP, FCM, DB).
- **Middlewares**: JWT, validación, manejo global de errores.
- **Utils**: logging estructurado, helpers.
- **Config**: variables de entorno, inicialización de SDKs.

### Rutas API REST propuestas

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/admin/login`
- `GET /api/v1/menu/categories`
- `GET /api/v1/menu/products?branchId=&categoryId=`
- `POST /api/v1/orders`
- `GET /api/v1/users/me`
- `PUT /api/v1/users/me`
- `GET /api/v1/orders/history`
- `POST /api/v1/payments/preferences`
- `POST /api/v1/webhooks/mercadopago`
- `GET /api/v1/admin/orders`
- `GET /api/v1/admin/orders/:id`
- `PATCH /api/v1/admin/orders/:id/status`
- `GET /api/v1/admin/products`
- `PATCH /api/v1/admin/products/:id`
- `GET /api/v1/reports/sales-summary`
- `GET /api/v1/realtime/orders` (SSE)

## 3) Frontend Admin React base

- `AdminLayout` con sidebar + topbar + contenido.
- Router con páginas: login, dashboard, pedidos, productos, reportes.
- Servicio API central con token JWT y manejo de refresh futuro.

## 4) Android - Arquitectura recomendada

**MVVM + Clean Architecture (capas data/domain/presentation) + Repository Pattern**

- `domain`: modelos puros + casos de uso.
- `data`: API client, DTOs, Room/local cache (opcional), repositorios.
- `presentation`: Activities/Fragments/ViewModels por módulo.
- `di`: Hilt/Koin para inyección.

## 5) Flujo completo de pedido (end-to-end)

1. App autentica usuario (`/auth/login`) y recibe JWT.
2. Usuario arma carrito, app calcula subtotal y total local + validación backend.
3. App crea pedido `PENDIENTE` vía `/orders` con `branch_id`.
4. Backend crea preferencia Mercado Pago (`/payments/preferences`) con `external_reference=order_id`.
5. App redirige al checkout de Mercado Pago.
6. Mercado Pago envía webhook a `/webhooks/mercadopago` al aprobar/rechazar.
7. Backend valida evento con SDK/API, actualiza tabla `payments` y estado de `orders`.
8. Backend emite notificación FCM a usuario y canal admin (pedido aprobado/listo/etc.).
9. Panel Admin consume pedidos en tiempo real (polling/WebSocket) y cambia estado: `PENDIENTE → EN_PREPARACION → LISTO_PARA_RETIRAR → ENTREGADO`.
10. App consulta historial y detalle actualizado.

## 6) Buenas prácticas de seguridad

- JWT corto (15-30 min) + refresh token rotatorio.
- Hash de contraseñas con `bcrypt` (cost >= 12).
- Validación estricta de input (Joi/Zod/express-validator).
- CORS restringido por ambiente.
- Rate limiting en auth/webhook.
- Firma/validación de webhooks y reintentos idempotentes.
- Secretos en AWS Secrets Manager / DO App Platform env vars.
- Logs estructurados sin datos sensibles.
- Principio de mínimo privilegio para DB/servicios.
- Backup + PITR + auditoría para pagos y cambios de estado.

## 7) Deployment recomendado (AWS o DigitalOcean)

### AWS
- **Backend**: ECS Fargate o Elastic Beanstalk.
- **DB**: RDS PostgreSQL Multi-AZ.
- **Archivos/CDN**: S3 + CloudFront.
- **Secrets**: Secrets Manager.
- **Observabilidad**: CloudWatch + alarmas.
- **Colas futuras**: SQS para eventos de pago/notificaciones.

### DigitalOcean
- **Backend**: App Platform (autoscaling horizontal).
- **DB**: Managed PostgreSQL con replicas.
- **Cache/colas**: Managed Redis.
- **Observabilidad**: Logs + Metrics + Uptime checks.

### CI/CD
- GitHub Actions:
  - lint + tests + build por componente.
  - migraciones DB controladas.
  - deploy por ambiente (`dev/staging/prod`).

