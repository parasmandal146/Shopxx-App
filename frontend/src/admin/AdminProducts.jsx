import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const API = "http://localhost:3000";

const EMPTY = { title: "", description: "", price: "", discountPercentage: "", stock: "", brand: "", category: "", image: null };

export default function AdminProducts() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [modal,    setModal]    = useState(null);   // null | "add" | "edit"
  const [editing,  setEditing]  = useState(null);   // product being edited
  const [form,     setForm]     = useState(EMPTY);
  const [saving,   setSaving]   = useState(false);
  const [error,    setError]    = useState("");
  const [deleting, setDeleting] = useState(null);

  const headers = { Authorization: `Bearer ${token}` };

  function load() {
    setLoading(true);
    fetch(`${API}/api/products/v1`).then(r => r.json())
      .then(d => setProducts(d.products ?? d ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  const filtered = products.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.toLowerCase().includes(search.toLowerCase()) ||
    p.brand?.toLowerCase().includes(search.toLowerCase())
  );

  function openAdd() {
    setForm(EMPTY); setEditing(null); setError(""); setModal("add");
  }

  function openEdit(p) {
    setForm({ title: p.title, description: p.description, price: p.price, discountPercentage: p.discountPercentage ?? 0, stock: p.stock, brand: p.brand ?? "", category: p.category, image: null });
    setEditing(p); setError(""); setModal("edit");
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true); setError("");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (k !== "image" && v !== "") fd.append(k, v); });
      if (form.image) fd.append("image", form.image);

      const url    = modal === "add" ? `${API}/api/products/v1` : `${API}/api/products/v1/${editing._id}`;
      const method = modal === "add" ? "POST" : "PUT";
      const res    = await fetch(url, { method, headers, body: fd });
      const data   = await res.json();
      if (!res.ok) throw new Error(data.message ?? "Failed");
      setModal(null); load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this product?")) return;
    setDeleting(id);
    try {
      await fetch(`${API}/api/products/v1/${id}`, { method: "DELETE", headers });
      load();
    } catch {}
    finally { setDeleting(null); }
  }

  const F = ({ label, name, type = "text", ...props }) => (
    <div>
      <label className="text-xs font-bold text-gray-400 block mb-1">{label}</label>
      <input type={type} value={form[name] ?? ""} onChange={e => setForm(f => ({ ...f, [name]: type === "file" ? e.target.files[0] : e.target.value }))}
        className="w-full px-3 py-2 text-sm bg-gray-800 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-600"
        {...props} />
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <h2 className="text-white text-2xl font-black">Products</h2>
          <p className="text-gray-400 text-sm">{products.length} total products</p>
        </div>
        <div className="flex gap-3">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
            className="px-3 py-2 text-sm bg-gray-900 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-600 w-48" />
          <button onClick={openAdd}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-xl transition-colors flex items-center gap-2">
            ➕ Add Product
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-gray-500 text-sm animate-pulse">Loading products…</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-500 text-sm">No products found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  {["Image","Title","Category","Price","Stock","Actions"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p._id ?? p.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-5 py-3">
                      <img src={p.thumbnail || p.image} alt={p.title} className="w-10 h-10 rounded-xl object-cover bg-gray-800" />
                    </td>
                    <td className="px-5 py-3">
                      <p className="text-white font-semibold line-clamp-1 max-w-[200px]">{p.title}</p>
                      <p className="text-gray-500 text-[11px]">{p.brand}</p>
                    </td>
                    <td className="px-5 py-3 text-gray-300 capitalize">{p.category}</td>
                    <td className="px-5 py-3 text-white font-bold">₹{p.price?.toLocaleString("en-IN")}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.stock > 10 ? "bg-green-500/15 text-green-400" : p.stock > 0 ? "bg-yellow-500/15 text-yellow-400" : "bg-red-500/15 text-red-400"}`}>
                        {p.stock > 0 ? p.stock : "Out of stock"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(p)} className="px-3 py-1.5 text-xs font-bold bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 rounded-lg transition-colors">Edit</button>
                        <button onClick={() => handleDelete(p._id ?? p.id)} disabled={deleting === (p._id ?? p.id)}
                          className="px-3 py-1.5 text-xs font-bold bg-red-500/15 text-red-400 hover:bg-red-500/25 rounded-lg transition-colors disabled:opacity-50">
                          {deleting === (p._id ?? p.id) ? "…" : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4" onClick={() => setModal(null)}>
          <div className="w-full max-w-lg bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
              <h3 className="text-white font-black">{modal === "add" ? "Add New Product" : "Edit Product"}</h3>
              <button onClick={() => setModal(null)} className="text-gray-400 hover:text-white w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center">✕</button>
            </div>
            <form onSubmit={handleSave} className="p-6 flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
              {error && <div className="bg-red-500/15 border border-red-500/30 text-red-400 text-xs px-4 py-3 rounded-xl">{error}</div>}
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><F label="Title *"       name="title"              placeholder="Product title" required /></div>
                <div className="col-span-2"><F label="Description"   name="description"        placeholder="Short description" /></div>
                <F label="Price (₹) *"    name="price"              type="number" placeholder="0" required />
                <F label="Discount %"     name="discountPercentage" type="number" placeholder="0" />
                <F label="Stock *"        name="stock"              type="number" placeholder="0" required />
                <F label="Brand"          name="brand"              placeholder="Brand name" />
                <div className="col-span-2"><F label="Category *"    name="category"           placeholder="smartphones, toys…" required /></div>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-gray-400 block mb-1">Product Image</label>
                  <input type="file" accept="image/*" onChange={e => setForm(f => ({ ...f, image: e.target.files[0] }))}
                    className="w-full text-xs text-gray-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-indigo-600 file:text-white file:text-xs file:font-bold cursor-pointer" />
                </div>
              </div>
              <button type="submit" disabled={saving}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-black rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2">
                {saving ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>{modal === "add" ? "Adding…" : "Saving…"}</> : modal === "add" ? "Add Product" : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
