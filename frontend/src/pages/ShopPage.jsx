import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { useSearch } from "../context/SearchContext.jsx";

function sortProducts(products, sort) {
  const list = [...products];
  if (sort === "price-asc")  return list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return list.sort((a, b) => b.price - a.price);
  if (sort === "rating")     return list.sort((a, b) => b.rating - a.rating);
  if (sort === "discount")   return list.sort((a, b) => b.discountPercentage - a.discountPercentage);
  return list;
}

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {Array.from({ length: 15 }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
          <div className="aspect-[4/3] bg-gray-100" />
          <div className="p-4 flex flex-col gap-3">
            <div className="h-2.5 bg-gray-100 rounded w-1/2" />
            <div className="h-3 bg-gray-100 rounded w-full" />
            <div className="h-8 bg-gray-100 rounded-xl mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ShopPage({ products, loading, error }) {
  const { query, filterProducts, clearQuery } = useSearch();
  const [activeCategory, setActiveCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const categories = [...new Set(products.map((p) => p.category))].sort();
  const afterSearch   = filterProducts(products);
  const afterCategory = activeCategory === "all" ? afterSearch : afterSearch.filter((p) => p.category === activeCategory);
  const filtered      = sortProducts(afterCategory, sort);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Hero banner ───────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-600 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">All Products</h1>
          <p className="text-indigo-200 text-sm">{products.length} products across {categories.length} categories</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col lg:flex-row gap-8">

        {/* ── Sidebar filters ───────────────────────────────────── */}
        <aside className="lg:w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
            <h2 className="text-sm font-bold text-gray-900 mb-4">Categories</h2>
            <ul className="flex flex-col gap-1">
              <li>
                <button
                  onClick={() => setActiveCategory("all")}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg font-semibold transition-colors capitalize ${
                    activeCategory === "all" ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  All Categories
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left text-xs px-3 py-2 rounded-lg font-semibold transition-colors capitalize ${
                      activeCategory === cat ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
                    }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ── Main grid ─────────────────────────────────────────── */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6 gap-3">
            <p className="text-sm text-gray-500">
              <span className="font-bold text-gray-900">{filtered.length}</span> products
              {activeCategory !== "all" && <span className="text-indigo-600 font-semibold"> in {activeCategory}</span>}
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

          {loading && <SkeletonGrid />}
          {error && <p className="text-red-400 text-center py-20">{error}</p>}

          {!loading && !error && filtered.length === 0 && (
            <div className="flex flex-col items-center py-24 gap-3 text-gray-400">
              <p className="font-semibold text-gray-500">No products found</p>
              {(query || activeCategory !== "all") && (
                <div className="flex gap-3">
                  {query && <button onClick={clearQuery} className="text-xs text-indigo-500 hover:underline">Clear search</button>}
                  {activeCategory !== "all" && <button onClick={() => setActiveCategory("all")} className="text-xs text-indigo-500 hover:underline">All categories</button>}
                </div>
              )}
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
