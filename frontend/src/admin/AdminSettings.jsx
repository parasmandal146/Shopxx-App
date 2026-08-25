import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminSettings() {
  const { user, updateProfile, logout } = useAuth();
  const [name,    setName]    = useState(user?.username ?? "");
  const [email,   setEmail]   = useState(user?.email ?? "");
  const [saved,   setSaved]   = useState(false);
  const [storeName, setStoreName] = useState(localStorage.getItem("shopxx-store-name") ?? "ShopXX");
  const [storeTagline, setStoreTagline] = useState(localStorage.getItem("shopxx-store-tagline") ?? "Shop Smart. Save More.");

  function handleProfileSave(e) {
    e.preventDefault();
    updateProfile({ username: name, email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function handleStoreSave(e) {
    e.preventDefault();
    localStorage.setItem("shopxx-store-name", storeName);
    localStorage.setItem("shopxx-store-tagline", storeTagline);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const Section = ({ title, children }) => (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-800">
        <h3 className="text-white font-black">{title}</h3>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );

  const Field = ({ label, value, onChange, type = "text", placeholder }) => (
    <div>
      <label className="text-xs font-bold text-gray-400 block mb-1.5">{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-4 py-3 text-sm bg-gray-800 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-600 transition" />
    </div>
  );

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div>
        <h2 className="text-white text-2xl font-black">Settings</h2>
        <p className="text-gray-400 text-sm">Manage your admin profile and store settings</p>
      </div>

      {saved && (
        <div className="bg-green-500/15 border border-green-500/30 text-green-400 text-sm px-4 py-3 rounded-xl font-semibold">
          ✓ Changes saved successfully!
        </div>
      )}

      {/* Admin profile */}
      <Section title="Admin Profile">
        <form onSubmit={handleProfileSave} className="flex flex-col gap-4">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-black">
              {(name || "A").charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-white font-black">{name || "Admin"}</p>
              <p className="text-xs text-gray-400">{email}</p>
              <span className="inline-block mt-1 bg-yellow-500/15 text-yellow-400 text-[10px] font-black px-2 py-0.5 rounded-full">👑 Administrator</span>
            </div>
          </div>
          <Field label="Username" value={name}  onChange={setName}  placeholder="Admin username" />
          <Field label="Email"    value={email} onChange={setEmail} type="email" placeholder="admin@shopxx.com" />
          <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm rounded-xl transition-all active:scale-95">
            Save Profile
          </button>
        </form>
      </Section>

      {/* Store settings */}
      <Section title="Store Settings">
        <form onSubmit={handleStoreSave} className="flex flex-col gap-4">
          <Field label="Store Name"    value={storeName}    onChange={setStoreName}    placeholder="ShopXX" />
          <Field label="Store Tagline" value={storeTagline} onChange={setStoreTagline} placeholder="Shop Smart. Save More." />
          <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm rounded-xl transition-all active:scale-95">
            Save Store Settings
          </button>
        </form>
      </Section>

      {/* API Info */}
      <Section title="API Configuration">
        <div className="flex flex-col gap-3">
          {[
            { label: "Backend URL",    value: "http://localhost:3000" },
            { label: "Products API",   value: "/api/products/v1" },
            { label: "Orders API",     value: "/api/orders/v1" },
            { label: "Users API",      value: "/api/users/v1" },
            { label: "Auth API",       value: "/api/auth/v1" },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between bg-gray-800 rounded-xl px-4 py-3">
              <span className="text-gray-400 text-xs font-semibold">{label}</span>
              <code className="text-indigo-400 text-xs font-mono">{value}</code>
            </div>
          ))}
        </div>
      </Section>

      {/* Danger zone */}
      <Section title="⚠️ Danger Zone">
        <div className="flex flex-col gap-3">
          <p className="text-gray-400 text-sm">These actions are irreversible. Proceed with caution.</p>
          <button onClick={() => { if (window.confirm("Sign out of admin panel?")) logout(); }}
            className="w-full py-3 bg-red-500/15 border border-red-500/30 hover:bg-red-500/25 text-red-400 font-black text-sm rounded-xl transition-all">
            🚪 Sign Out
          </button>
        </div>
      </Section>
    </div>
  );
}
