import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const API = "http://localhost:3000";

export default function AdminUsers() {
  const { token } = useAuth();
  const [users,    setUsers]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [deleting, setDeleting] = useState(null);

  function load() {
    setLoading(true);
    fetch(`${API}/api/users/v1/allusers`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(d => setUsers(d.users ?? []))
      .catch(() => {}).finally(() => setLoading(false));
  }

  useEffect(load, [token]);

  async function handleDelete(id) {
    if (!window.confirm("Delete this user account? This cannot be undone.")) return;
    setDeleting(id);
    try {
      await fetch(`${API}/api/users/v1/deleteprofile`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ userId: id }),
      });
      setUsers(prev => prev.filter(u => u._id !== id));
    } catch {}
    finally { setDeleting(null); }
  }

  const filtered = users.filter(u =>
    u.username?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <h2 className="text-white text-2xl font-black">Users</h2>
          <p className="text-gray-400 text-sm">{users.length} registered accounts</p>
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email…"
          className="px-3 py-2 text-sm bg-gray-900 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-gray-600 w-56" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Users",  value: users.length,                                  color: "violet" },
          { label: "Admins",       value: users.filter(u => u.role === "admin").length,   color: "yellow" },
          { label: "Customers",    value: users.filter(u => u.role !== "admin").length,   color: "emerald"},
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 text-center">
            <p className={`text-2xl font-black text-${color}-400`}>{value}</p>
            <p className="text-gray-400 text-xs font-semibold mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-gray-500 text-sm animate-pulse">Loading users…</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-500 text-sm">No users found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  {["Avatar","Username","Email","Role","Joined","Actions"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u._id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-5 py-3">
                      {u.avatar
                        ? <img src={u.avatar} alt={u.username} className="w-9 h-9 rounded-full object-cover" />
                        : (
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white text-sm font-black">
                            {u.username?.charAt(0).toUpperCase()}
                          </div>
                        )
                      }
                    </td>
                    <td className="px-5 py-3 text-white font-semibold">{u.username}</td>
                    <td className="px-5 py-3 text-gray-400 text-xs">{u.email}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${u.role === "admin" ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20" : "bg-violet-500/15 text-violet-400 border border-violet-500/20"}`}>
                        {u.role === "admin" ? "👑 Admin" : "👤 User"}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-gray-400 text-xs">{new Date(u.createdAt).toLocaleDateString("en-IN")}</td>
                    <td className="px-5 py-3">
                      {u.role !== "admin" && (
                        <button onClick={() => handleDelete(u._id)} disabled={deleting === u._id}
                          className="px-3 py-1.5 text-xs font-bold bg-red-500/15 text-red-400 hover:bg-red-500/25 rounded-lg transition-colors disabled:opacity-50">
                          {deleting === u._id ? "…" : "Delete"}
                        </button>
                      )}
                    </td>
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
