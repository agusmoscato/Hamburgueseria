import { Link, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div className="d-flex min-vh-100">
      <aside className="bg-dark text-white p-3" style={{ width: 260 }}>
        <h5 className="mb-4">Panel Admin</h5>
        <nav className="nav flex-column gap-2">
          <Link className="nav-link text-white" to="/">Dashboard</Link>
          <Link className="nav-link text-white" to="/orders">Pedidos</Link>
          <Link className="nav-link text-white" to="/products">Productos</Link>
          <Link className="nav-link text-white" to="/reports">Reportes</Link>
        </nav>
      </aside>
      <main className="flex-grow-1">
        <header className="border-bottom p-3 bg-light d-flex justify-content-between">
          <strong>Hamburguesería Admin</strong>
          <span className="text-muted">Tiempo real + filtros por estado/fecha</span>
        </header>
        <section className="p-4">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
