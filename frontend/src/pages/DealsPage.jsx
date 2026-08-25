import ProductCard from "../components/ProductCard";

function CountdownTimer() {
  // Static display — real countdown would need useEffect/setInterval
  return (
    <div className="flex items-center gap-2">
      {[
        { label: "Hrs",  val: "08" },
        { label: "Min",  val: "45" },
        { label: "Sec",  val: "32" },
      ].map(({ label, val }) => (
        <div key={label} className="flex flex-col items-center">
          <span className="bg-white/20 backdrop-blur text-white font-black text-2xl w-14 h-14 flex items-center justify-center rounded-xl tabular-nums">
            {val}
          </span>
          <span className="text-[10px] text-indigo-200 mt-1 font-semibold">{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function DealsPage({ products, loading }) {
  // Deals = products with discountPercentage > 10, sorted best discount first
  const deals = [...products]
    .filter((p) => p.discountPercentage > 10)
    .sort((a, b) => b.discountPercentage - a.discountPercentage);

  // Flash deals = top 8 highest discount
  const flashDeals = deals.slice(0, 8);

  // Category deals
  const categoryGroups = deals.reduce((acc, p) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Flash Sale Hero ──────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-rose-600 via-indigo-600 to-indigo-600 py-14 px-4 relative overflow-hidden">
        {/* animated blobs */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-white/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="inline-block bg-white/20 text-white text-xs font-black px-3 py-1 rounded-full mb-3 uppercase tracking-widest">
              ⚡ Flash Sale
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Up to <span className="text-yellow-300">{Math.round(deals[0]?.discountPercentage ?? 30)}% OFF</span>
            </h1>
            <p className="text-indigo-100 mt-2 text-sm">Limited time offers — grab them before they're gone!</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-xs text-indigo-200 font-semibold uppercase tracking-widest">Ends in</p>
            <CountdownTimer />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        {/* ── Flash Deals ──────────────────────────────────────── */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">⚡</span>
          <h2 className="text-xl font-black text-gray-900">Top Flash Deals</h2>
          <span className="text-xs font-bold bg-rose-100 text-rose-600 px-3 py-1 rounded-full">
            {flashDeals.length} deals
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-gray-100" />
                <div className="p-4 flex flex-col gap-3">
                  <div className="h-3 bg-gray-100 rounded w-3/4" />
                  <div className="h-8 bg-gray-100 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-14">
            {flashDeals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {/* ── Deals by Category ────────────────────────────────── */}
        {!loading && Object.entries(categoryGroups).map(([cat, items]) => (
          <div key={cat} className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="text-lg font-black text-gray-900 capitalize">{cat}</h2>
              <span className="text-xs font-bold bg-indigo-100 text-indigo-600 px-2.5 py-1 rounded-full">
                up to {Math.round(items[0].discountPercentage)}% off
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {items.slice(0, 5).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        ))}

        {!loading && deals.length === 0 && (
          <div className="text-center py-24 text-gray-400">
            <p className="text-lg font-semibold">No active deals right now</p>
            <p className="text-sm mt-1">Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
