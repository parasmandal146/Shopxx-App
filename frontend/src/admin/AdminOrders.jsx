import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const API = "http://localhost:3000";

const STATUS_OPTS = ["processing","shipped","delivered","cancelled"];
const STATUS_CLR  = { pending:"yellow", completed:"emerald", failed:"red", processing:"blue", shipped:"violet", delivered:"green", cancelled:"gray" };

export default function AdminOrders() {
  const { token } = useAuth();
  const [orders,   setOrders]   = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("all");
  const [updating, setUpdating] = useState(null);
  const [selected, setSelected] = useState(null);

  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

  function load() {
    setLoading(true);
    fetch(`${API}/api/orders/v1/all`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(d => setOrders(d.orders ?? []))
      .catch(() => {}).finally(() => setLoading(false));
  }

  useEffect(load, [token]);

  async function updateStatus(id, orderStatus) {
    setUpdating(id);
    try {
      await fetch(`${API}/api/orders/v1/status/${id}`, { method: "PUT", headers, body: JSON.stringify({ orderStatus }) });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, orderStatus } : o));
      if (selected?._id === id) setSelected(o => ({ ...o, orderStatus }));
    } catch {}
    finally { setUpdating(null); }
  }

  async function deleteOrder(id) {
    if (!window.confirm("Delete this order?")) return;
    try {
      await fetch(`${API}/api/orders/v1/delete/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      setOrders(prev => prev.filter(o => o._id !== id));
      if (selected?._id === id) setSelected(null);
    } catch {}
  }

  const filtered = orders.filter(o => {
    const matchFilter = filter === "all" || o.orderStatus === filter || o.paymentStatus === filter;
    const matchSearch = !search || o._id?.includes(search) || o.user?.username?.toLowerCase().includes(search.toLowerCase()) || o.user?.email?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const pill = (status) => (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black bg-${STATUS_CLR[status]??"gray"}-500/15 text-${STATUS_CLR[status]??"gray"}-400 border border-${STATUS_CLR[status]??"gray"}-500/20`}>
      {status}
    </span>
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <h2 className="text-white text-2xl font-black">Orders</h2>
          <p className="text-gray-400 text-sm">{orders.length} total orders</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search order / user…"
            className="px-3 py-2 text-sm bg-gray-900 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-600 w-44" />
          <select value={filter} onChange={e => setFilter(e.target.value)}
            className="px-3 py-2 text-sm bg-gray-900 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="all">All</option>
            {["processing","shipped","delivered","cancelled","pending","completed","failed"].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-gray-500 text-sm animate-pulse">Loading orders…</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-500 text-sm">No orders found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  {["Order","Customer","Amount","Payment","Status","Date","Actions"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(o => (
                  <tr key={o._id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-gray-400">#{o._id?.slice(-8)}</td>
                    <td className="px-5 py-3">
                      <p className="text-white text-xs font-semibold">{o.user?.username ?? o.shippingAddress?.fullName ?? "—"}</p>
                      <p className="text-gray-500 text-[10px]">{o.user?.email ?? o.shippingAddress?.email}</p>
                    </td>
                    <td className="px-5 py-3 text-white font-bold">₹{o.totalAmount?.toLocaleString("en-IN")}</td>
                    <td className="px-5 py-3">{pill(o.paymentStatus)}</td>
                    <td className="px-5 py-3">
                      <select value={o.orderStatus} disabled={updating === o._id}
                        onChange={e => updateStatus(o._id, e.target.value)}
                        className="text-xs bg-gray-800 border border-gray-700 text-white rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50">
                        {STATUS_OPTS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="px-5 py-3 text-gray-400 text-xs">{new Date(o.createdAt).toLocaleDateString("en-IN")}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setSelected(o)} className="px-3 py-1.5 text-xs font-bold bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 rounded-lg transition-colors">View</button>
                        <button onClick={() => deleteOrder(o._id)} className="px-3 py-1.5 text-xs font-bold bg-red-500/15 text-red-400 hover:bg-red-500/25 rounded-lg transition-colors">Del</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order detail drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="w-full max-w-md bg-gray-900 border-l border-gray-700 h-full overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 sticky top-0 bg-gray-900">
              <h3 className="text-white font-black">Order #{selected._id?.slice(-8)}</h3>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-white">✕</button>
            </div>
            <div className="p-6 flex flex-col gap-6">
              {/* Status badges */}
              <div className="flex gap-2">{pill(selected.paymentStatus)}{pill(selected.orderStatus)}</div>

              {/* Items */}
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">Items ({selected.items?.length})</p>
                <div className="flex flex-col gap-2">
                  {selected.items?.map((item, i) => (
                    <div key={i} className="flex items-center justify-between bg-gray-800 rounded-xl px-4 py-3">
                      <div>
                        <p className="text-white text-sm font-semibold">{item.name}</p>
                        <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-white font-bold text-sm">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="bg-gray-800 rounded-xl p-4 flex justify-between items-center">
                <span className="text-gray-300 font-semibold">Total Amount</span>
                <span className="text-indigo-400 font-black text-lg">₹{selected.totalAmount?.toLocaleString("en-IN")}</span>
              </div>

              {/* Shipping */}
              {selected.shippingAddress && (
                <div>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Shipping Address</p>
                  <div className="bg-gray-800 rounded-xl p-4 text-sm text-gray-300 space-y-1">
                    <p className="font-semibold text-white">{selected.shippingAddress.fullName}</p>
                    <p>{selected.shippingAddress.address}</p>
                    <p>{selected.shippingAddress.city}, {selected.shippingAddress.zip}</p>
                    <p>{selected.shippingAddress.country}</p>
                    <p className="text-gray-400 text-xs">{selected.shippingAddress.email}</p>
                  </div>
                </div>
              )}

              {/* Update status */}
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Update Order Status</p>
                <div className="grid grid-cols-2 gap-2">
                  {STATUS_OPTS.map(s => (
                    <button key={s} onClick={() => updateStatus(selected._id, s)} disabled={updating === selected._id || selected.orderStatus === s}
                      className={`py-2.5 rounded-xl text-xs font-bold transition-all ${selected.orderStatus === s ? "bg-indigo-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"} disabled:opacity-50`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
