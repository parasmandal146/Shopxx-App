import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const MENU = [
  { to: "/admin",          label: "Dashboard",  icon: "📊", end: true  },
  { to: "/admin/products", label: "Products",   icon: "📦"              },
  { to: "/admin/orders",   label: "Orders",     icon: "🛒"              },
  { to: "/admin/users",    label: "Users",      icon: "👥"              },
  { to: "/admin/settings", label: "Settings",   icon: "⚙️"              },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sideOpen, setSideOpen] = useState(true);

  function handleLogout() { logout(); navigate("/login"); }

  return (
    <div className="min-h-screen bg-gray-950 flex font-sans">

      {/* ── Sidebar ── */}
      <aside className={`flex-shrink-0 transition-all duration-300 ${sideOpen ? "w-56" : "w-16"} bg-gray-900 border-r border-gray-800 flex flex-col`}>

        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-4 border-b border-gray-800">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-600 flex items-center justify-center text-white font-black text-sm flex-shrink-0">S</div>
          {sideOpen && <span className="text-white font-black text-lg">Shop<span className="text-indigo-400">XX</span></span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 flex flex-col gap-1">
          {MENU.map(({ to, label, icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/40"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              <span className="text-base flex-shrink-0">{icon}</span>
              {sideOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User + logout */}
        <div className="p-3 border-t border-gray-800">
          {sideOpen ? (
            <div className="flex items-center gap-3 mb-2 px-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white text-xs font-black flex-shrink-0">
                {(user?.username ?? "A").charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-white text-xs font-bold truncate">{user?.username ?? "Admin"}</p>
                <p className="text-gray-500 text-[10px] truncate">{user?.email}</p>
              </div>
            </div>
          ) : null}
          <button onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-colors ${!sideOpen ? "justify-center" : ""}`}>
            <span className="text-base">🚪</span>
            {sideOpen && "Logout"}
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar */}
        <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center px-6 gap-4 flex-shrink-0">
          <button onClick={() => setSideOpen(o => !o)}
            className="p-2 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <h1 className="text-white font-black text-lg flex-1">Admin Panel</h1>
          <span className="text-xs bg-indigo-600/20 border border-indigo-600/30 text-indigo-400 px-3 py-1 rounded-full font-bold">
            👑 Administrator
          </span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
