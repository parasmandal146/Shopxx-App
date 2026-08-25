import { useRef, useState, useEffect } from "react";

export default function OffersCarousel({ products, onProductClick }) {
  const ref = useRef(null);
  const [canLeft,  setCanLeft]  = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  // Top 12 deals — highest discount
  const deals = [...products]
    .filter((p) => p.discountPercentage > 8)
    .sort((a, b) => b.discountPercentage - a.discountPercentage)
    .slice(0, 12);

  function checkScroll() {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 10);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, [deals.length]);

  function scroll(dir) {
    ref.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  }

  if (dismissed || deals.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-rose-600 via-indigo-600 to-indigo-600 dark:from-rose-800 dark:via-indigo-800 dark:to-indigo-800 relative overflow-hidden">
      {/* animated shimmer */}
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent)", backgroundSize: "200% 100%", animation: "shimmer 3s infinite" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
        {/* label */}
        <div className="flex-shrink-0 hidden sm:flex flex-col">
          <span className="text-white text-[10px] font-black uppercase tracking-widest">⚡ Hot Deals</span>
          <span className="text-indigo-200 text-[9px]">Swipe to explore</span>
        </div>
        <div className="w-px h-8 bg-white/20 hidden sm:block flex-shrink-0" />

        {/* left arrow */}
        <button onClick={() => scroll(-1)} disabled={!canLeft}
          className="flex-shrink-0 w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 disabled:opacity-30 text-white flex items-center justify-center transition-all">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
        </button>

        {/* scrollable strip */}
        <div ref={ref} className="flex-1 flex gap-3 overflow-x-auto scrollbar-hide snap-x" style={{ scrollSnapType: "x mandatory" }}>
          {deals.map((p) => {
            const fp = (p.price * (1 - p.discountPercentage / 100)).toFixed(0);
            return (
              <button key={p.id} onClick={() => onProductClick(p)}
                className="snap-start flex-shrink-0 flex items-center gap-2.5 bg-white/15 hover:bg-white/25 border border-white/20 rounded-2xl px-3 py-2 transition-all hover:scale-[1.02] active:scale-95 text-left">
                <img src={p.thumbnail} alt={p.title} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-white text-[11px] font-bold line-clamp-1 max-w-[140px]">{p.title}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-yellow-300 text-xs font-black">₹{fp}</span>
                    <span className="text-indigo-200 text-[10px] line-through">₹{p.price.toFixed(0)}</span>
                    <span className="bg-red-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">-{Math.round(p.discountPercentage)}%</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* right arrow */}
        <button onClick={() => scroll(1)} disabled={!canRight}
          className="flex-shrink-0 w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 disabled:opacity-30 text-white flex items-center justify-center transition-all">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
        </button>

        {/* dismiss */}
        <button onClick={() => setDismissed(true)}
          className="flex-shrink-0 w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm flex items-center justify-center transition-all" aria-label="Close offers bar">
          ✕
        </button>
      </div>

      <style>{`@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}`}</style>
    </div>
  );
}
