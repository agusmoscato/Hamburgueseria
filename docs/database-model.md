# Modelo de Base de Datos (PostgreSQL)

## Diagrama lógico (texto)

```txt
branches (1) ──< users (N)
branches (1) ──< admins (N)
branches (1) ──< products (N)
branches (1) ──< orders (N)

categories (1) ──< products (N)
users (1) ──< orders (N)
orders (1) ──< order_items (N)
products (1) ──< order_items (N)
orders (1) ──< payments (N)
```

## Explicación de diseño

- `branches`: habilita multi-sucursal desde el inicio.
- `users`: cliente final con `email` único, password hash y token FCM.
- `admins`: usuarios del panel, scope por sucursal o global.
- `categories/products`: catálogo; precios por producto y disponibilidad por sucursal.
- `orders/order_items`: snapshot de compra (precio y nombre en item para historial inmutable).
- `payments`: tracking completo de transacciones Mercado Pago y reconciliación.

## Escalabilidad incluida

- `branch_id` indexado en pedidos/productos/admins/usuarios.
- Campos de auditoría: `created_at`, `updated_at`.
- Campos flexibles: `metadata JSONB` en pagos/pedidos.
- Estados tipados (`CHECK`) para consistencia.

Ver SQL completo en `backend/sql/schema.sql`.

