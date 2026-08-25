import { useEffect, useRef, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar            from "./components/Navbar";
import ProductCard       from "./components/ProductCard";
import OffersCarousel    from "./components/OffersCarousel.jsx";
import ProtectedRoute    from "./components/ProtectedRoute.jsx";
import CartPage          from "./pages/CartPage";
import CheckoutPage      from "./pages/CheckoutPage";
import OrderSuccessPage  from "./pages/OrderSuccessPage";
import LoginPage         from "./pages/LoginPage.jsx";
import RegisterPage      from "./pages/RegisterPage.jsx";
import ResetPasswordPage from "./pages/ResetPasswordPage.jsx";
import ShopPage          from "./pages/ShopPage.jsx";
import DealsPage         from "./pages/DealsPage.jsx";
import AboutPage         from "./pages/AboutPage.jsx";
import ProfilePage       from "./pages/ProfilePage.jsx";
import AdminLayout       from "./admin/AdminLayout.jsx";
import AdminDashboard    from "./admin/AdminDashboard.jsx";
import AdminProducts     from "./admin/AdminProducts.jsx";
import AdminOrders       from "./admin/AdminOrders.jsx";
import AdminUsers        from "./admin/AdminUsers.jsx";
import AdminSettings     from "./admin/AdminSettings.jsx";
import { useSearch }     from "./context/SearchContext.jsx";
import { useAuth }       from "./context/AuthContext.jsx";
import ProductDetailModal from "./components/ProductDetailModal.jsx";
import { MOCK_PRODUCTS }  from "./data/mockProducts.js";

// Primary API — fetch all DummyJSON products
const API_URL     = "https://dummyjson.com/products?limit=0";
// Backup CORS proxy in case direct fetch is blocked
const API_BACKUP  = "https://api.allorigins.win/get?url=" + encodeURIComponent("https://dummyjson.com/products?limit=0");

// Fetch with a timeout so it doesn't hang forever
function fetchWithTimeout(url, ms = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

// ── Guest guard ───────────────────────────────────────────────────────────────
function GuestRoute({ children }) {
  const { isAuth } = useAuth();
  return isAuth ? <Navigate to="/" replace /> : children;
}

// ── Admin guard — redirects non-admins away from /admin/* ─────────────────────
function AdminRoute({ children }) {
  const { isAuth, isAdmin } = useAuth();
  if (!isAuth)  return <Navigate to="/login"  replace />;
  if (!isAdmin) return <Navigate to="/"       replace />;
  return children;
}

// ── 3-D animated background canvas ──────────────────────────────────────────
function Background3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");
    let raf;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Floating 3-D boxes
    const NUM   = 22;
    const boxes = Array.from({ length: NUM }, (_, i) => ({
      x:    Math.random() * canvas.width,
      y:    Math.random() * canvas.height,
      z:    Math.random() * 400 + 50,          // depth
      size: Math.random() * 38 + 14,
      vx:   (Math.random() - 0.5) * 0.55,
      vy:   (Math.random() - 0.5) * 0.55,
      vz:   (Math.random() - 0.5) * 0.4,
      rotX: Math.random() * Math.PI * 2,
      rotY: Math.random() * Math.PI * 2,
      rSpd: (Math.random() - 0.5) * 0.012,
      hue:  250 + Math.floor(Math.random() * 60), // indigo-indigo range
    }));

    // Draw an isometric box face
    function drawFace(cx, cy, pts, fillColor, strokeColor) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0] + cx, pts[0][1] + cy);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] + cx, pts[i][1] + cy);
      ctx.closePath();
      ctx.fillStyle   = fillColor;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth   = 0.8;
      ctx.fill();
      ctx.stroke();
    }

    function drawBox(b) {
      const scale = 600 / (600 + b.z);      // perspective
      const s     = b.size * scale;
      const cx    = b.x;
      const cy    = b.y;
      const alpha = Math.max(0.06, 0.55 - b.z / 700);

      // Isometric offsets
      const h  = s * 0.55;
      const hw = s * 0.5;

      // Top face
      drawFace(cx, cy, [
        [0, -h], [hw, -h / 2], [0, 0], [-hw, -h / 2],
      ], `hsla(${b.hue},70%,70%,${alpha})`, `hsla(${b.hue},60%,80%,${alpha * 0.6})`);

      // Left face
      drawFace(cx, cy, [
        [-hw, -h / 2], [0, 0], [0, h * 0.7], [-hw, h * 0.2],
      ], `hsla(${b.hue},50%,50%,${alpha * 0.75})`, `hsla(${b.hue},60%,60%,${alpha * 0.4})`);

      // Right face
      drawFace(cx, cy, [
        [hw, -h / 2], [0, 0], [0, h * 0.7], [hw, h * 0.2],
      ], `hsla(${b.hue},55%,45%,${alpha * 0.65})`, `hsla(${b.hue},60%,55%,${alpha * 0.4})`);
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // soft gradient bg
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0,   "hsl(260,60%,6%)");
      grad.addColorStop(0.5, "hsl(240,55%,8%)");
      grad.addColorStop(1,   "hsl(280,50%,6%)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // sort back-to-front
      boxes.sort((a, b) => b.z - a.z);

      boxes.forEach((b) => {
        drawBox(b);

        b.x += b.vx;
        b.y += b.vy;
        b.z += b.vz;
        b.rotX += b.rSpd;
        b.rotY += b.rSpd * 0.7;

        if (b.x < -80)           b.x = canvas.width + 80;
        if (b.x > canvas.width + 80) b.x = -80;
        if (b.y < -80)           b.y = canvas.height + 80;
        if (b.y > canvas.height + 80) b.y = -80;
        if (b.z < 20)            b.z = 500;
        if (b.z > 520)           b.z = 20;
      });

      raf = requestAnimationFrame(tick);
    }

    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}

// ── Hero section (homepage only) ──────────────────────────────────────────────
function HeroSection({ totalProducts }) {
  return (
    <div className="relative h-72 md:h-80 overflow-hidden">
      <Background3D />
      {/* overlay text */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-xl leading-tight">
          Shop Smart.<br />
          <span className="text-indigo-300">Save More.</span>
        </h1>
        <p className="text-indigo-200 text-sm md:text-base max-w-md">
          {totalProducts}+ products · Best prices · Delivered across India
        </p>
      </div>
    </div>
  );
}

// ── Sort utility ──────────────────────────────────────────────────────────────
function sortProducts(products, sort) {
  const list = [...products];
  if (sort === "price-asc")  return list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return list.sort((a, b) => b.price - a.price);
  if (sort === "rating")     return list.sort((a, b) => b.rating - a.rating);
  if (sort === "discount")   return list.sort((a, b) => b.discountPercentage - a.discountPercentage);
  return list;
}

// ── Category pill bar ─────────────────────────────────────────────────────────
function CategoryBar({ categories, active, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {["all", ...categories].map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border capitalize transition-colors ${
            active === cat
              ? "bg-indigo-600 border-indigo-600 text-white"
              : "bg-white border-gray-200 text-gray-500 hover:border-indigo-300 hover:text-indigo-600"
          }`}
        >
          {cat === "all" ? "All" : cat}
        </button>
      ))}
    </div>
  );
}

// ── Skeleton grid ─────────────────────────────────────────────────────────────
function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
          <div className="aspect-[4/3] bg-gray-100" />
          <div className="p-4 flex flex-col gap-3">
            <div className="h-2.5 bg-gray-100 rounded w-1/2" />
            <div className="h-3 bg-gray-100 rounded w-full" />
            <div className="h-3 bg-gray-100 rounded w-3/4" />
            <div className="h-8 bg-gray-100 rounded-xl mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Home page ─────────────────────────────────────────────────────────────────
function HomePage({ products, loading, error }) {
  const { query, setQuery, clearQuery, filterProducts } = useSearch();
  const [activeCategory, setActiveCategory] = useState("all");
  const [sort, setSort]                     = useState("default");
  const [detailProduct, setDetailProduct]   = useState(null);

  const categories = [...new Set(products.map((p) => p.category))].sort();

  const afterSearch   = filterProducts(products);
  const afterCategory = activeCategory === "all"
    ? afterSearch
    : afterSearch.filter((p) => p.category === activeCategory);
  const filtered = sortProducts(afterCategory, sort);

  const handleQueryChange = (val) => {
    setQuery(val);
    if (val) setActiveCategory("all");
  };

  return (
    <>
      <Navbar
        query={query}
        onQueryChange={handleQueryChange}
        resultCount={filtered.length}
        totalCount={products.length}
      />

      {/* Offers carousel — below navbar */}
      {!loading && products.length > 0 && (
        <OffersCarousel products={products} onProductClick={setDetailProduct} />
      )}

      {/* 3-D hero */}
      <HeroSection totalProducts={products.length} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {loading && <SkeletonGrid />}

        {error && (
          <div className="mb-4 flex items-center gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 text-xs font-semibold px-4 py-3 rounded-xl">
            <span className="text-base">⚠️</span>
            <span>Showing cached products — live data temporarily unavailable.</span>
          </div>
        )}

        {!loading && (
          <>
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <p className="text-sm text-gray-500">
                Showing <span className="font-bold text-gray-900">{filtered.length}</span> of{" "}
                <span className="font-bold text-gray-900">{products.length}</span> products
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>

            {/* Category pills */}
            <div className="mb-6">
              <CategoryBar categories={categories} active={activeCategory} onSelect={setActiveCategory} />
            </div>

            {/* Empty */}
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3 text-gray-400">
                <p className="font-semibold text-gray-500">
                  No products match
                  {query && <span className="text-indigo-500"> "{query}"</span>}
                  {activeCategory !== "all" && <span className="text-indigo-500"> in {activeCategory}</span>}
                </p>
                <div className="flex gap-2">
                  {query && <button onClick={clearQuery} className="text-xs text-indigo-500 hover:underline">Clear search</button>}
                  {activeCategory !== "all" && <button onClick={() => setActiveCategory("all")} className="text-xs text-indigo-500 hover:underline">Show all</button>}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="mt-16 border-t border-gray-100 dark:border-gray-800 py-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} ShopXX · Made with ❤️ in India ·{" "}
        <a href="https://dummyjson.com" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">
          DummyJSON
        </a>
      </footer>
      {detailProduct && <ProductDetailModal product={detailProduct} onClose={() => setDetailProduct(null)} />}
    </>
  );
}

// ── App shell ─────────────────────────────────────────────────────────────────
export default function App() {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);
  const location = useLocation();

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError(null);

      // Try 1: direct DummyJSON
      try {
        const res  = await fetchWithTimeout(API_URL, 8000);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const api  = Array.isArray(data.products) ? data.products : [];
        // Merge DummyJSON products with our local mock products (no duplicates by id)
        const apiIds = new Set(api.map((p) => p.id));
        const extra  = MOCK_PRODUCTS.filter((p) => !apiIds.has(p.id));
        setProducts([...api, ...extra]);
        return;
      } catch (e1) {
        console.warn("DummyJSON direct fetch failed:", e1.message);
      }

      // Try 2: CORS proxy fallback
      try {
        const res  = await fetchWithTimeout(API_BACKUP, 10000);
        if (!res.ok) throw new Error(`Proxy HTTP ${res.status}`);
        const wrapper = await res.json();
        const data    = JSON.parse(wrapper.contents);
        const api     = Array.isArray(data.products) ? data.products : [];
        const apiIds  = new Set(api.map((p) => p.id));
        const extra   = MOCK_PRODUCTS.filter((p) => !apiIds.has(p.id));
        setProducts([...api, ...extra]);
        return;
      } catch (e2) {
        console.warn("Proxy fetch also failed:", e2.message);
      }

      // Fallback 3: use only our local mock products — never show an empty screen
      console.info("Using local mock products as fallback.");
      setProducts(MOCK_PRODUCTS);
      setError(null); // clear error so grid shows
    }

    loadProducts().finally(() => setLoading(false));
  }, []);

  // Pages that need the Navbar rendered outside the page component
  const isShopPage  = location.pathname === "/shop";
  const isDealsPage = location.pathname === "/deals";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans transition-colors">
      {(isShopPage || isDealsPage) && (
        <Navbar query="" onQueryChange={() => {}} resultCount={0} totalCount={products.length} />
      )}

      <Routes>
        <Route path="/"       element={<HomePage  products={products} loading={loading} error={error} />} />
        <Route path="/shop"   element={<ShopPage  products={products} loading={loading} error={error} />} />
        <Route path="/deals"  element={<DealsPage products={products} loading={loading} />} />
        <Route path="/about"  element={<AboutPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        <Route path="/login"    element={<GuestRoute><LoginPage /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />

        <Route path="/cart"          element={<CartPage />} />
        <Route path="/checkout"      element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
        <Route path="/order-success" element={<ProtectedRoute><OrderSuccessPage /></ProtectedRoute>} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

        {/* ── Admin panel ── */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index             element={<AdminDashboard />} />
          <Route path="products"   element={<AdminProducts />}  />
          <Route path="orders"     element={<AdminOrders />}    />
          <Route path="users"      element={<AdminUsers />}     />
          <Route path="settings"   element={<AdminSettings />}  />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
