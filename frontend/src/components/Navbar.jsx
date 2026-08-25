import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../store/cartSlice";
import { useTheme } from "../context/ThemeContxt.jsx";
import { useAuth }  from "../context/AuthContext.jsx";

/* ── Festive nav links — defined BEFORE Navbar ───────────────────────────── */
const FESTIVE_LINKS = [
  { label: "Home",  to: "/",      emoji: null,  hot: false },
  { label: "Shop",  to: "/shop",  emoji: "🛍️", hot: false },
  { label: "Deals", to: "/deals", emoji: "⚡",  hot: true  },
  { label: "About", to: "/about", emoji: null,  hot: false },
];

/* ── Popular cities ──────────────────────────────────────────────────────── */
const POPULAR_CITIES = [
  { city: "New Delhi",  state: "Delhi",          pin: "110001" },
  { city: "Mumbai",     state: "Maharashtra",    pin: "400001" },
  { city: "Bengaluru",  state: "Karnataka",      pin: "560001" },
  { city: "Chennai",    state: "Tamil Nadu",     pin: "600001" },
  { city: "Hyderabad",  state: "Telangana",      pin: "500001" },
  { city: "Kolkata",    state: "West Bengal",    pin: "700001" },
  { city: "Pune",       state: "Maharashtra",    pin: "411001" },
  { city: "Ahmedabad",  state: "Gujarat",        pin: "380001" },
  { city: "Jaipur",     state: "Rajasthan",      pin: "302001" },
  { city: "Lucknow",    state: "Uttar Pradesh",  pin: "226001" },
  { city: "Surat",      state: "Gujarat",        pin: "395001" },
  { city: "Kochi",      state: "Kerala",         pin: "682001" },
];

/* ── Ticker messages ─────────────────────────────────────────────────────── */
const TICKER_MSGS = [
  "🎉 GRAND FESTIVE SALE — Up to 70% OFF on Electronics!",
  "🪔 Diwali Special: Extra 15% OFF on Orders Above ₹999 · Use Code: DIWALI15",
  "🎁 Free Gift Wrapping on all orders this festive season!",
  "🚀 Same-day delivery in Delhi, Mumbai, Bangalore & Chennai!",
  "💳 No Cost EMI on orders above ₹3000 — All major banks!",
  "🔥 Flash Sale LIVE: Shoes from ₹199 · Kitchen Essentials from ₹99!",
  "⭐ New Arrivals: Nike, Adidas, Puma — Shop the latest collection!",
  "🎊 Refer a friend & earn ₹200 ShopXX credits — Share now!",
];

/* ── SVG icon map ────────────────────────────────────────────────────────── */
const I = {
  Search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
    </svg>
  ),
  Cart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  ),
  Moon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  ),
  Sun: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
    </svg>
  ),
  Menu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  User: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  Pin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Logout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  ),
};

/** Wrap an SVG node in a sized span */
const ic = (icon, cls = "w-5 h-5") => <span className={`block ${cls}`}>{icon}</span>;

/* ── FestiveTicker ───────────────────────────────────────────────────────── */
function FestiveTicker({ onDismiss }) {
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % TICKER_MSGS.length);
        setFade(true);
      }, 300);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative bg-gradient-to-r from-indigo-500 via-red-500 to-indigo-500 dark:from-indigo-700 dark:via-red-700 dark:to-indigo-700 overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        style={{ animation: "shimmer 3s ease-in-out infinite", backgroundSize: "200% 100%" }}
      />
      <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-3 relative z-10">
        <span className="text-base hidden sm:block select-none flex-shrink-0">🪔</span>
        <div
          className="flex-1 text-center text-xs font-bold text-white transition-opacity duration-300 truncate"
          style={{ opacity: fade ? 1 : 0 }}
        >
          {TICKER_MSGS[idx]}
        </div>
        <span className="text-base hidden sm:block select-none flex-shrink-0">🎁</span>
        <button
          onClick={onDismiss}
          aria-label="Close offer banner"
          className="flex-shrink-0 w-5 h-5 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-xs font-bold transition-colors"
        >
          ✕
        </button>
      </div>
      <style>{`@keyframes shimmer{0%,100%{background-position:200% 0}50%{background-position:-200% 0}}`}</style>
    </div>
  );
}

/* ── LocationModal ───────────────────────────────────────────────────────── */
function LocationModal({ current, onSelect, onClose }) {
  const [tab, setTab]           = useState("city");
  const [pinInput, setPinInput] = useState("");
  const [pinErr, setPinErr]     = useState("");
  const [detecting, setDetecting] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  function selectCity(item) { onSelect(item); onClose(); }

  function handlePinSubmit(e) {
    e.preventDefault();
    const p = pinInput.trim();
    if (!/^\d{6}$/.test(p)) { setPinErr("Enter a valid 6-digit pincode"); return; }
    onSelect({ city: "", state: "", pin: p, label: `PIN ${p}` });
    onClose();
  }

  function detectGPS() {
    if (!navigator.geolocation) { setPinErr("Geolocation not supported by your browser"); return; }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude: lat, longitude: lng } = pos.coords;
          const res  = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
          );
          const data = await res.json();
          const city  = data.address?.city || data.address?.town || data.address?.village || "Your Location";
          const state = data.address?.state || "";
          const pin   = data.address?.postcode || "";
          onSelect({ city, state, pin });
          onClose();
        } catch {
          setPinErr("Could not fetch location details. Try entering manually.");
        } finally { setDetecting(false); }
      },
      () => {
        setPinErr("Location access denied. Please allow location or enter manually.");
        setDetecting(false);
      }
    );
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <div>
            <h3 className="font-black text-gray-900 dark:text-white text-base">Choose Delivery Location</h3>
            <p className="text-xs text-gray-400 mt-0.5">Select a location to see prices &amp; delivery times</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors font-bold"
          >✕</button>
        </div>

        {/* GPS detect */}
        <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800">
          <button
            onClick={detectGPS}
            disabled={detecting}
            className="w-full flex items-center gap-3 py-3 px-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-colors disabled:opacity-60"
          >
            {detecting
              ? <span className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
              : <span className="text-xl flex-shrink-0">📍</span>
            }
            <div className="text-left">
              <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                {detecting ? "Detecting location…" : "Use my current location"}
              </p>
              <p className="text-xs text-gray-400">Detect via GPS automatically</p>
            </div>
          </button>
          {pinErr && <p className="text-xs text-red-500 mt-2 px-1">{pinErr}</p>}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 dark:border-gray-800">
          {[["city", "🏙️ Popular Cities"], ["pincode", "📮 Enter Pincode"]].map(([t, label]) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-3 text-xs font-bold transition-colors ${
                tab === t
                  ? "text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-500"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-4 max-h-72 overflow-y-auto">
          {tab === "city" && (
            <div className="grid grid-cols-2 gap-2">
              {POPULAR_CITIES.map((item) => {
                const isActive = current.city === item.city;
                return (
                  <button
                    key={item.city}
                    onClick={() => selectCity(item)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all hover:-translate-y-0.5 ${
                      isActive
                        ? "bg-indigo-50 dark:bg-indigo-900/30 border-indigo-300 dark:border-indigo-700"
                        : "bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-800"
                    }`}
                  >
                    <span className="text-lg flex-shrink-0">🏙️</span>
                    <div className="min-w-0">
                      <p className={`text-xs font-bold truncate ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-800 dark:text-gray-200"}`}>
                        {item.city}
                      </p>
                      <p className="text-[10px] text-gray-400 truncate">{item.state}</p>
                    </div>
                    {isActive && <span className="ml-auto text-indigo-500 text-xs flex-shrink-0">✓</span>}
                  </button>
                );
              })}
            </div>
          )}

          {tab === "pincode" && (
            <form onSubmit={handlePinSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-bold text-gray-600 dark:text-gray-400 block mb-2">
                  Enter your 6-digit PIN code
                </label>
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => { setPinInput(e.target.value.replace(/\D/g, "")); setPinErr(""); }}
                  placeholder="e.g. 110001"
                  className="w-full px-4 py-3 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition placeholder-gray-400 tracking-widest font-mono text-base"
                />
                {pinErr && <p className="text-xs text-red-500 mt-1">{pinErr}</p>}
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-red-500 hover:from-indigo-400 hover:to-red-400 text-white font-black text-sm rounded-xl transition-all active:scale-95 shadow-md"
              >
                Apply Pincode →
              </button>
            </form>
          )}
        </div>

        {/* Current selection footer */}
        {(current.city || current.pin) && (
          <div className="px-5 py-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex items-center gap-2">
            <span className="text-sm">📍</span>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Current:{" "}
              <span className="font-bold text-gray-800 dark:text-gray-200">
                {current.city || `PIN ${current.pin}`}
                {current.state ? `, ${current.state}` : ""}
                {current.pin && current.city ? ` — ${current.pin}` : ""}
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── ProfileDropdown ─────────────────────────────────────────────────────── */
function ProfileDropdown({ user, logout, onClose }) {
  const navigate = useNavigate();
  const initials = (user?.username ?? user?.email ?? "U").charAt(0).toUpperCase();

  function go(path) { navigate(path); onClose(); }

  const menuItems = [
    { icon: I.User,  label: "My Profile",     path: "/profile" },
    { icon: "📦",    label: "My Orders",      path: "/profile"  },
    { icon: "🛒",    label: "My Cart",        path: "/cart"     },
    { icon: "⚡",    label: "View Deals",     path: "/deals"    },
    { icon: "🎁",    label: "Festive Offers", path: "/deals"    },
  ];

  return (
    <div
      className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-2xl z-[60] overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      {/* User header */}
      <div className="px-4 py-4 bg-gradient-to-r from-indigo-50 to-red-50 dark:from-indigo-900/30 dark:to-red-900/30 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-red-500 flex items-center justify-center font-black text-white text-sm shadow-md">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="font-black text-gray-900 dark:text-white text-sm truncate">
              {user?.username ?? user?.name ?? "User"}
            </p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold px-2.5 py-1 rounded-full w-fit">
          🪔 Festive Offers Active!
        </div>
      </div>

      {/* Menu items */}
      <div className="py-1">
        {menuItems.map(({ icon, label, path }) => (
          <button
            key={label}
            onClick={() => go(path)}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left"
          >
            <span className="w-4 h-4 flex-shrink-0 text-base leading-none">
              {typeof icon === "string" ? icon : ic(icon, "w-4 h-4")}
            </span>
            {label}
          </button>
        ))}
      </div>

      {/* Logout */}
      <div className="border-t border-gray-100 dark:border-gray-800 py-1">
        <button
          onClick={() => { logout(); onClose(); }}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          {ic(I.Logout, "w-4 h-4")} Sign out
        </button>
      </div>
    </div>
  );
}

/* ── WishlistHeart ───────────────────────────────────────────────────────── */
function WishlistHeart() {
  const [liked, setLiked] = useState(
    () => JSON.parse(localStorage.getItem("shopxx-liked") ?? "false")
  );

  function toggle() {
    const next = !liked;
    setLiked(next);
    localStorage.setItem("shopxx-liked", JSON.stringify(next));
  }

  return (
    <button
      onClick={toggle}
      aria-label="Wishlist"
      className="hidden sm:flex p-2 rounded-xl transition-colors hover:bg-rose-50 dark:hover:bg-rose-900/20"
    >
      <svg
        className={`w-5 h-5 transition-all ${
          liked ? "text-rose-500 fill-rose-500 scale-110" : "text-gray-500 dark:text-gray-400 fill-none"
        }`}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    </button>
  );
}

/* ── Main Navbar ─────────────────────────────────────────────────────────── */
export default function Navbar({ query, onQueryChange, resultCount, totalCount }) {
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [profileOpen,  setProfileOpen]  = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [tickerOn,     setTickerOn]     = useState(true);

  const [location, setLocation] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem("shopxx-location") ?? "null") ||
        { city: "New Delhi", state: "Delhi", pin: "110001" }
      );
    } catch {
      return { city: "New Delhi", state: "Delhi", pin: "110001" };
    }
  });

  const profileRef = useRef(null);
  const cartCount  = useSelector(selectCartCount);
  const { isDark, toggleTheme } = useTheme();
  const { isAuth, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLocationSelect(loc) {
    setLocation(loc);
    localStorage.setItem("shopxx-location", JSON.stringify(loc));
  }

  const locationLabel = location.city
    ? `${location.city}${location.pin ? ` ${location.pin}` : ""}`
    : location.pin
    ? `PIN ${location.pin}`
    : "Set Location";

  // Close profile dropdown on outside click
  useEffect(() => {
    function handler(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const navCls = ({ isActive }) =>
    `relative flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
      isActive
        ? "bg-gradient-to-r from-indigo-100 to-red-100 dark:from-indigo-900/40 dark:to-red-900/40 text-indigo-600 dark:text-indigo-400"
        : "text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
    }`;

  return (
    <>
      {/* Location Modal */}
      {locationOpen && (
        <LocationModal
          current={location}
          onSelect={handleLocationSelect}
          onClose={() => setLocationOpen(false)}
        />
      )}

      <div className="sticky top-0 z-50 transition-colors">
        {/* Festive ticker */}
        {tickerOn && <FestiveTicker onDismiss={() => setTickerOn(false)} />}

        <header className="bg-white dark:bg-gray-900 border-b border-indigo-100 dark:border-gray-800 shadow-sm">

          {/* ── Top bar ── */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">

            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center gap-1.5 mr-1">
              <span className="hidden sm:inline text-base select-none">🛍️</span>
              <span className="text-2xl font-black tracking-tight">
                <span className="text-gray-900 dark:text-white">Shop</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-red-500">XX</span>
              </span>
            </Link>

            {/* Location button — opens LocationModal */}
            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              aria-label="Change delivery location"
              className="hidden md:flex flex-col items-start text-left hover:bg-indigo-50 dark:hover:bg-indigo-900/20 border border-indigo-100 dark:border-gray-700 rounded-xl px-3 py-1.5 transition-colors flex-shrink-0 min-w-[120px] max-w-[160px] group"
            >
              <span className="text-[9px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide">Deliver to</span>
              <div className="flex items-center gap-1 mt-0.5">
                {ic(I.Pin, "w-3 h-3 text-indigo-500 flex-shrink-0")}
                <span className="text-xs font-black text-gray-800 dark:text-gray-200 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {locationLabel}
                </span>
                <svg className="w-3 h-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </div>
            </button>

            {/* Search bar */}
            <div className="flex-1 relative">
              <label htmlFor="product-search" className="sr-only">Search products</label>
              {ic(I.Search, "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none")}
              <input
                id="product-search"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="🔍 Search products, brands, categories…"
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-indigo-50/50 dark:bg-gray-800 border border-indigo-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent placeholder-gray-400 transition"
              />
              {query && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded-full">
                  {resultCount}/{totalCount}
                </span>
              )}
            </div>

            {/* Action icons */}
            <div className="flex items-center gap-0.5 flex-shrink-0">

              {/* Dark/light toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="hidden sm:flex p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"
              >
                {isDark ? ic(I.Sun) : ic(I.Moon)}
              </button>

              {/* Wishlist heart */}
              <WishlistHeart />

              {/* Cart with badge */}
              <Link
                to="/cart"
                aria-label={`Cart ${cartCount} items`}
                className="relative p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"
              >
                {ic(I.Cart)}
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center bg-gradient-to-r from-indigo-500 to-red-500 text-white text-[10px] font-bold rounded-full px-1 leading-none shadow-sm">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>

              {/* Profile dropdown or Sign In */}
              {isAuth ? (
                <div className="relative hidden sm:block" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen((o) => !o)}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-red-500 flex items-center justify-center text-white text-xs font-black shadow ring-2 ring-indigo-200 dark:ring-indigo-900/50">
                      {(user?.username ?? user?.email ?? "U").charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 max-w-[70px] truncate hidden md:block">
                      {user?.username ?? user?.name ?? "Me"}
                    </span>
                    <svg
                      className={`w-3 h-3 text-gray-400 transition-transform ${profileOpen ? "rotate-180" : ""}`}
                      fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
                    >
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  </button>
                  {profileOpen && (
                    <ProfileDropdown user={user} logout={logout} onClose={() => setProfileOpen(false)} />
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  aria-label="Sign in"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-red-500 hover:from-indigo-400 hover:to-red-400 rounded-xl transition-all shadow-sm"
                >
                  {ic(I.User, "w-4 h-4")} Sign In
                </Link>
              )}

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen((o) => !o)}
                aria-label="Menu"
                className="md:hidden p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {mobileOpen ? ic(I.X) : ic(I.Menu)}
              </button>
            </div>
          </div>

          {/* ── Desktop nav links ── */}
          <nav className="hidden md:block border-t border-indigo-50 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-6 flex items-center gap-1 h-10">
              {FESTIVE_LINKS.map(({ label, to, emoji, hot }) => (
                <NavLink key={label} to={to} end={to === "/"} className={navCls}>
                  {emoji && <span className="text-sm">{emoji}</span>}
                  {label}
                  {hot && (
                    <span className="ml-1 bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full leading-none animate-pulse">
                      HOT
                    </span>
                  )}
                </NavLink>
              ))}

              {/* Festive sale pill */}
              <Link
                to="/deals"
                className="ml-3 hidden lg:flex items-center gap-1.5 bg-gradient-to-r from-indigo-500 to-red-500 hover:from-indigo-400 hover:to-red-400 text-white text-[10px] font-black px-3 py-1.5 rounded-full transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                🪔 Festive Sale — Up to 70% OFF
              </Link>

              {totalCount > 0 && (
                <span className="ml-auto text-xs text-gray-400 dark:text-gray-600">
                  {resultCount} of {totalCount} products
                </span>
              )}
            </div>
          </nav>

          {/* ── Mobile drawer ── */}
          {mobileOpen && (
            <div className="md:hidden border-t border-indigo-100 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-3 flex flex-col gap-2">

              {/* Mobile search */}
              <div className="relative">
                {ic(I.Search, "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none")}
                <input
                  type="search"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="Search products…"
                  className="w-full pl-9 pr-4 py-2 text-sm bg-indigo-50 dark:bg-gray-800 border border-indigo-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              {/* Mobile location button */}
              <button
                onClick={() => { setLocationOpen(true); setMobileOpen(false); }}
                className="flex items-center gap-2 px-3 py-2.5 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-xl text-left hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-colors"
              >
                {ic(I.Pin, "w-4 h-4 text-indigo-500")}
                <div>
                  <p className="text-[10px] text-gray-400 leading-none">Deliver to</p>
                  <p className="text-xs font-bold text-gray-800 dark:text-gray-200">{locationLabel}</p>
                </div>
                <svg className="w-3 h-3 text-gray-400 ml-auto" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </button>

              {/* Festive CTA */}
              <Link
                to="/deals"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-red-500 text-white text-xs font-black py-2.5 rounded-xl"
              >
                🪔 Festive Sale — Up to 70% OFF! →
              </Link>

              {/* Nav links */}
              {FESTIVE_LINKS.map(({ label, to, emoji, hot }) => (
                <NavLink
                  key={label}
                  to={to}
                  end={to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 text-sm font-semibold py-2 border-b border-gray-50 dark:border-gray-800 last:border-0 ${
                      isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-600 dark:text-gray-400"
                    }`
                  }
                >
                  {emoji && <span>{emoji}</span>}
                  {label}
                  {hot && (
                    <span className="bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full">HOT</span>
                  )}
                </NavLink>
              ))}

              {/* Bottom row — theme + profile */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                >
                  {isDark ? ic(I.Sun, "w-4 h-4") : ic(I.Moon, "w-4 h-4")}
                  {isDark ? "Light mode" : "Dark mode"}
                </button>
                {isAuth
                  ? (
                    <button
                      onClick={() => { navigate("/profile"); setMobileOpen(false); }}
                      className="text-xs font-bold text-indigo-600"
                    >
                      Profile →
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="text-xs font-bold text-indigo-600"
                    >
                      Sign In →
                    </Link>
                  )
                }
              </div>
            </div>
          )}
        </header>
      </div>
    </>
  );
}
