import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-10 border-b bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <h1 className="text-xl font-bold">💧 Hydration Buddy</h1>

          <nav className="flex gap-6 text-sm font-medium">
            <Link to="/">Dashboard</Link>
            <Link to="/settings">Settings</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;