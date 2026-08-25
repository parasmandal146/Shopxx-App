import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const API = "http://localhost:3000";

function StatCard({ icon, label, value, color, to }) {
  const card = (
    <div className={`bg-gray-900 border border-gray-800 rounded-2xl p-6 flex items-center gap-4 hover:border-${color}-500/50 transition-all hover:-translate-y-0.5 group`}>
      <div className={`w-12 h-12 rounded-2xl bg-${color}-500/15 flex items-center justify-center text-2xl flex-shrink-0`}>{icon}</div>
      <div>
        <p className="text-gray-400 text-xs font-semibold">{label}</p>
        <p className="text-white text-2xl font-black mt-0.5 tabular-nums">{value ?? "—"}</p>
      </div>
    </div>
  );
  return to ? <Link to={to}>{card}</Link> : card;
}

export default function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ users: null, orders: null, products: null, revenue: null });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` };
    Promise.all([
      fetch(`${API}/api/users/v1/allusers`,   { headers }).then(r => r.json()).catch(() => ({ users: [] })),
      fetch(`${API}/api/orders/v1/all`,        { headers }).then(r => r.json()).catch(() => ({ orders: [] })),
      fetch(`${API}/api/products/v1`,          {}).then(r => r.json()).catch(() => ({ products: [] })),
    ]).then(([usersData, ordersData, productsData]) => {
      const orders   = ordersData?.orders   ?? [];
      const users    = usersData?.users     ?? [];
      const products = productsData?.products ?? [];
      const revenue  = orders.filter(o => o.paymentStatus === "completed").reduce((s, o) => s + (o.totalAmount || 0), 0);
      setStats({
        users:    users.length,
        orders:   orders.length,
        products: products.length,
        revenue:  `₹${(revenue).toLocaleString("en-IN")}`,
      });
      setRecentOrders(orders.slice(0, 5));
    }).finally(() => setLoading(false));
  }, [token]);

  const CARDS = [
    { icon: "👥", label: "Total Users",    value: stats.users,    color: "violet", to: "/admin/users"    },
    { icon: "🛒", label: "Total Orders",   value: stats.orders,   color: "orange", to: "/admin/orders"   },
    { icon: "📦", label: "Products",       value: stats.products, color: "emerald",to: "/admin/products" },
    { icon: "💰", label: "Revenue (paid)", value: stats.revenue,  color: "yellow"                        },
  ];

  const STATUS_COLOR = { pending: "yellow", completed: "emerald", failed: "red", processing: "blue", shipped: "violet", delivered: "green", cancelled: "gray" };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-white text-2xl font-black">Dashboard</h2>
        <p className="text-gray-400 text-sm mt-1">Overview of your ShopXX store</p>
      </div>

      {/* Stat cards */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 animate-pulse h-24" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CARDS.map(c => <StatCard key={c.label} {...c} />)}
        </div>
      )}

      {/* Quick actions */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { to: "/admin/products", icon: "➕", label: "Add Product",    desc: "Create a new product listing",  color: "violet" },
          { to: "/admin/orders",   icon: "📋", label: "View Orders",    desc: "Manage customer orders",         color: "orange" },
          { to: "/admin/users",    icon: "👤", label: "Manage Users",   desc: "View & manage user accounts",    color: "blue"   },
        ].map(({ to, icon, label, desc, color }) => (
          <Link key={to} to={to}
            className="bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-2xl p-5 flex items-center gap-4 transition-all hover:-translate-y-0.5 group">
            <div className={`w-10 h-10 rounded-xl bg-${color}-500/15 flex items-center justify-center text-xl flex-shrink-0`}>{icon}</div>
            <div>
              <p className="text-white text-sm font-bold">{label}</p>
              <p className="text-gray-500 text-xs">{desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
          <h3 className="text-white font-bold">Recent Orders</h3>
          <Link to="/admin/orders" className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold">View all →</Link>
        </div>
        {recentOrders.length === 0 ? (
          <div className="py-12 text-center text-gray-500 text-sm">No orders yet</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  {["Order ID","User","Amount","Payment","Status","Date"].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(o => (
                  <tr key={o._id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-6 py-3 text-gray-300 font-mono text-xs">{o._id?.slice(-8)}</td>
                    <td className="px-6 py-3 text-gray-300">{o.user?.username ?? o.user?.email ?? "—"}</td>
                    <td className="px-6 py-3 text-white font-bold">₹{o.totalAmount?.toLocaleString("en-IN")}</td>
                    <td className="px-6 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold bg-${STATUS_COLOR[o.paymentStatus] ?? "gray"}-500/15 text-${STATUS_COLOR[o.paymentStatus] ?? "gray"}-400 border border-${STATUS_COLOR[o.paymentStatus] ?? "gray"}-500/20`}>
                        {o.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold bg-${STATUS_COLOR[o.orderStatus] ?? "gray"}-500/15 text-${STATUS_COLOR[o.orderStatus] ?? "gray"}-400`}>
                        {o.orderStatus}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-gray-400 text-xs">{new Date(o.createdAt).toLocaleDateString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
