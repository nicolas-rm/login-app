import { Link, Outlet } from 'react-router-dom';

export function DashboardLayout() {
    return (
        <main className="min-h-screen bg-base-200">
            <div className="navbar bg-base-100 shadow-sm">
                <div className="flex-1">
                    <Link to="/dashboard" className="btn btn-ghost text-xl">
                        Dashboard
                    </Link>
                </div>

                <div className="flex-none gap-2">
                    <Link to="/dashboard/users" className="btn btn-ghost">
                        Usuarios
                    </Link>

                    <Link to="/dashboard/settings" className="btn btn-ghost">
                        Configuración
                    </Link>
                </div>
            </div>

            <Outlet />
        </main>
    );
}
