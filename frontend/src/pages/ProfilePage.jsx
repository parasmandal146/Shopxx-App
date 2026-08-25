import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProfilePage() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState("profile");
  const [name, setName]   = useState(user?.username ?? user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [avatar, setAvatar] = useState(user?.avatar ?? null);
  const [saved, setSaved] = useState(false);
  const [pwForm, setPwForm] = useState({ current: "", next: "", confirm: "" });
  const [pwMsg, setPwMsg] = useState("");

  function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatar(ev.target.result);
    reader.readAsDataURL(file);
  }

  function handleSave(e) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function handlePwSave(e) {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) { setPwMsg("Passwords do not match"); return; }
    if (pwForm.next.length < 6) { setPwMsg("Minimum 6 characters"); return; }
    setPwMsg("✓ Password updated successfully!");
    setPwForm({ current: "", next: "", confirm: "" });
    setTimeout(() => setPwMsg(""), 3000);
  }

  const initials = (name || email || "U").charAt(0).toUpperCase();

  const TABS = [
    { id: "profile",  label: "👤 Profile"  },
    { id: "security", label: "🔒 Security" },
    { id: "orders",   label: "📦 Orders"   },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-indigo-600 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          </button>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">My Account</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-6">

          {/* Sidebar */}
          <aside className="md:w-56 flex-shrink-0">
            {/* Avatar card */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 flex flex-col items-center gap-3 mb-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-3xl font-black text-white overflow-hidden ring-4 ring-indigo-200 dark:ring-indigo-900">
                  {avatar ? <img src={avatar} alt="avatar" className="w-full h-full object-cover" /> : initials}
                </div>
                <label className="absolute -bottom-1 -right-1 w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-indigo-700 transition-colors shadow-lg">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                  <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                </label>
              </div>
              <div className="text-center">
                <p className="font-black text-gray-900 dark:text-white text-sm">{name || "User"}</p>
                <p className="text-xs text-gray-400 truncate max-w-[140px]">{email}</p>
              </div>
            </div>

            {/* Tab list */}
            <nav className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
              {TABS.map((t) => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`w-full text-left px-4 py-3 text-sm font-semibold transition-colors border-b border-gray-100 dark:border-gray-800 last:border-0 ${
                    tab === t.id ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400" : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}>{t.label}</button>
              ))}
              <button onClick={() => { logout(); navigate("/"); }}
                className="w-full text-left px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                🚪 Logout
              </button>
            </nav>
          </aside>

          {/* Main content */}
          <div className="flex-1 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">

            {/* ── PROFILE TAB ── */}
            {tab === "profile" && (
              <form onSubmit={handleSave} className="flex flex-col gap-5">
                <h2 className="font-black text-gray-900 dark:text-white text-lg">Edit Profile</h2>

                {saved && (
                  <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 text-green-700 dark:text-green-400 text-sm px-4 py-3 rounded-xl">
                    ✓ Profile saved successfully!
                  </div>
                )}

                {[
                  { label: "Full Name",     id: "name",  value: name,  setter: setName,  type: "text",  ph: "Your name"       },
                  { label: "Email Address", id: "email", value: email, setter: setEmail, type: "email", ph: "you@example.com" },
                  { label: "Phone Number",  id: "phone", value: phone, setter: setPhone, type: "tel",   ph: "+91 98765 43210" },
                ].map(({ label, id, value, setter, type, ph }) => (
                  <div key={id}>
                    <label htmlFor={id} className="text-xs font-bold text-gray-600 dark:text-gray-400 block mb-1.5">{label}</label>
                    <input id={id} type={type} value={value} placeholder={ph}
                      onChange={(e) => setter(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition placeholder-gray-400"
                    />
                  </div>
                ))}

                <button type="submit"
                  className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-600 hover:from-indigo-500 hover:to-indigo-500 text-white font-black text-sm rounded-xl transition-all active:scale-95 shadow-lg">
                  Save Changes
                </button>
              </form>
            )}

            {/* ── SECURITY TAB ── */}
            {tab === "security" && (
              <form onSubmit={handlePwSave} className="flex flex-col gap-5">
                <h2 className="font-black text-gray-900 dark:text-white text-lg">Change Password</h2>

                {pwMsg && (
                  <div className={`text-sm px-4 py-3 rounded-xl border ${pwMsg.startsWith("✓") ? "bg-green-50 dark:bg-green-900/30 border-green-200 text-green-700 dark:text-green-400" : "bg-red-50 dark:bg-red-900/30 border-red-200 text-red-600"}`}>
                    {pwMsg}
                  </div>
                )}

                {[
                  { label: "Current Password", key: "current" },
                  { label: "New Password",      key: "next"    },
                  { label: "Confirm Password",  key: "confirm" },
                ].map(({ label, key }) => (
                  <div key={key}>
                    <label className="text-xs font-bold text-gray-600 dark:text-gray-400 block mb-1.5">{label}</label>
                    <input type="password" value={pwForm[key]} placeholder="••••••••"
                      onChange={(e) => setPwForm((p) => ({ ...p, [key]: e.target.value }))}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                    />
                  </div>
                ))}

                <button type="submit"
                  className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-600 hover:from-indigo-500 hover:to-indigo-500 text-white font-black text-sm rounded-xl transition-all active:scale-95 shadow-lg">
                  Update Password
                </button>
              </form>
            )}

            {/* ── ORDERS TAB ── */}
            {tab === "orders" && (
              <div className="flex flex-col gap-4">
                <h2 className="font-black text-gray-900 dark:text-white text-lg">My Orders</h2>
                <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
                  <span className="text-5xl">📦</span>
                  <p className="font-semibold text-gray-500 dark:text-gray-400">No orders yet</p>
                  <p className="text-xs text-gray-400">Your order history will appear here</p>
                  <button onClick={() => navigate("/shop")}
                    className="mt-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-colors">
                    Start Shopping
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
