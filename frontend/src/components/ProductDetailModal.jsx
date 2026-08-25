import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, increaseQty, decreaseQty, selectItemInCart } from "../store/cartSlice";

/* ── Share sheet ────────────────────────────────────────────────────────────── */
function ShareSheet({ product, onClose }) {
  const url  = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(`Check out ${product.title} — ₹${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)} on ShopXX!`);
  const img  = encodeURIComponent(product.thumbnail);

  const APPS = [
    { label: "WhatsApp",  color: "bg-green-500",  icon: "💬", href: `https://wa.me/?text=${text}%20${url}` },
    { label: "Telegram",  color: "bg-sky-500",    icon: "✈️", href: `https://t.me/share/url?url=${url}&text=${text}` },
    { label: "Instagram", color: "bg-gradient-to-br from-indigo-500 to-indigo-400", icon: "📸", href: `https://www.instagram.com/` },
    { label: "Twitter/X", color: "bg-black",      icon: "🐦", href: `https://twitter.com/intent/tweet?text=${text}&url=${url}` },
    { label: "Facebook",  color: "bg-blue-600",   icon: "👥", href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { label: "LinkedIn",  color: "bg-blue-700",   icon: "💼", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { label: "Pinterest", color: "bg-red-500",    icon: "📌", href: `https://pinterest.com/pin/create/button/?url=${url}&media=${img}&description=${text}` },
    { label: "Email",     color: "bg-gray-600",   icon: "📧", href: `mailto:?subject=${encodeURIComponent(product.title)}&body=${text}%20${url}` },
  ];

  function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => alert("Link copied!"));
  }

  async function nativeShare() {
    if (navigator.share) {
      await navigator.share({ title: product.title, text: `Check out ${product.title}`, url: window.location.href });
    }
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full sm:max-w-sm bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-black text-gray-900 dark:text-white">Share this product</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700">✕</button>
        </div>

        {/* App grid */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {APPS.map(({ label, color, icon, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5">
              <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-2xl shadow-md hover:scale-110 transition-transform`}>
                {icon}
              </div>
              <span className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold">{label}</span>
            </a>
          ))}
        </div>

        {/* Copy link */}
        <div className="flex gap-2">
          <input readOnly value={window.location.href}
            className="flex-1 text-xs bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-gray-600 dark:text-gray-400 truncate" />
          <button onClick={copyLink}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors">
            Copy
          </button>
        </div>

        {navigator.share && (
          <button onClick={nativeShare}
            className="w-full mt-3 py-3 bg-gradient-to-r from-indigo-600 to-indigo-600 text-white font-bold text-sm rounded-xl hover:opacity-90 transition-opacity">
            Share via Device…
          </button>
        )}
      </div>
    </div>
  );
}

/* ── 360 viewer ─────────────────────────────────────────────────────────────── */
function View360({ images, thumbnail }) {
  const imgs = images?.length > 1 ? images : null;
  const [idx, setIdx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [auto, setAuto]   = useState(true);
  const startX = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!imgs || !auto) return;
    timerRef.current = setInterval(() => setIdx((i) => (i + 1) % imgs.length), 120);
    return () => clearInterval(timerRef.current);
  }, [imgs, auto]);

  if (!imgs) {
    return (
      <div className="relative aspect-square bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden flex items-center justify-center">
        <img src={thumbnail} alt="product" className="w-full h-full object-contain p-4" />
        <span className="absolute bottom-3 right-3 text-[10px] bg-black/50 text-white px-2 py-1 rounded-full">Single image</span>
      </div>
    );
  }

  function onMouseDown(e) { setDragging(true); setAuto(false); startX.current = e.clientX || e.touches?.[0]?.clientX; }
  function onMouseMove(e) {
    if (!dragging) return;
    const x = e.clientX || e.touches?.[0]?.clientX;
    const diff = x - startX.current;
    if (Math.abs(diff) > 12) {
      setIdx((i) => (i + (diff > 0 ? -1 : 1) + imgs.length) % imgs.length);
      startX.current = x;
    }
  }
  function onMouseUp() { setDragging(false); }

  return (
    <div className="flex flex-col gap-3">
      <div
        className="relative aspect-square bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
        onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp}
        onTouchStart={onMouseDown} onTouchMove={onMouseMove} onTouchEnd={onMouseUp}
      >
        <img src={imgs[idx]} alt={`360 view ${idx + 1}`} className="w-full h-full object-contain p-4 pointer-events-none" draggable={false} />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 text-white text-[10px] px-3 py-1.5 rounded-full backdrop-blur-sm">
          <span>🔄 360°</span>
          <span className="opacity-60">Drag to rotate</span>
          <span>{idx + 1}/{imgs.length}</span>
        </div>
        <button onClick={() => setAuto((a) => !a)}
          className="absolute top-3 right-3 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full">
          {auto ? "⏸ Auto" : "▶ Auto"}
        </button>
      </div>
      {/* Thumbnail strip */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {imgs.map((img, i) => (
          <button key={i} onClick={() => { setIdx(i); setAuto(false); }}
            className={`flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-colors ${i === idx ? "border-indigo-500" : "border-transparent"}`}>
            <img src={img} alt={i} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Main modal ─────────────────────────────────────────────────────────────── */
export default function ProductDetailModal({ product, onClose }) {
  const dispatch  = useDispatch();
  const cartItem  = useSelector(selectItemInCart(product.id));
  const inCart    = Boolean(cartItem);
  const [showShare, setShowShare] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const {
    title, description, category, price, discountPercentage, rating,
    stock, brand, images, thumbnail, availabilityStatus, shippingInformation,
    returnPolicy, warrantyInformation, minimumOrderQuantity, tags, sku,
    weight, dimensions, reviews,
  } = product;

  const finalPrice = +(price * (1 - discountPercentage / 100)).toFixed(2);
  const savings    = +(price - finalPrice).toFixed(2);
  const inStock    = availabilityStatus === "In Stock";

  // Close on Escape
  useEffect(() => {
    const fn = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const TABS = ["overview", "specs", "reviews"];

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4" onClick={onClose}>
        <div
          className="w-full sm:max-w-4xl max-h-[95vh] bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 px-2.5 py-1 rounded-full capitalize">{category}</span>
              {brand && <span className="text-[10px] text-gray-400">{brand}</span>}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowShare(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 text-gray-600 dark:text-gray-300 hover:text-indigo-600 text-xs font-semibold rounded-xl transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>
                Share
              </button>
              <button onClick={onClose}
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 font-bold transition-colors">✕</button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto">
            <div className="flex flex-col md:flex-row">

              {/* LEFT — 360 viewer */}
              <div className="md:w-[45%] p-5 flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800">
                <View360 images={images} thumbnail={thumbnail} />
              </div>

              {/* RIGHT — info */}
              <div className="flex-1 p-5 flex flex-col gap-4">
                <h2 className="text-xl font-black text-gray-900 dark:text-white leading-snug">{title}</h2>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  {Array.from({ length: 5 }, (_, i) => (
                    <svg key={i} className={`w-4 h-4 ${i < Math.round(rating) ? "text-amber-400" : "text-gray-200 dark:text-gray-700"}`} viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{rating.toFixed(1)}</span>
                  {reviews?.length > 0 && <span className="text-xs text-gray-400">({reviews.length} reviews)</span>}
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-gray-900 dark:text-white">₹{finalPrice}</span>
                  {savings > 0 && <>
                    <span className="text-sm text-gray-400 line-through">₹{price.toFixed(2)}</span>
                    <span className="text-sm font-bold text-green-600 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full">Save ₹{savings}</span>
                  </>}
                </div>

                {/* Stock */}
                <p className={`text-sm font-bold ${inStock ? "text-green-600" : "text-red-500"}`}>
                  {inStock ? `✓ In Stock (${stock} units)` : "✗ Out of Stock"}
                </p>

                {/* Tags */}
                {tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((t) => <span key={t} className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2.5 py-0.5 rounded-full">#{t}</span>)}
                  </div>
                )}

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  {shippingInformation && <span className="text-[10px] bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800 px-2.5 py-1 rounded-full">🚚 {shippingInformation}</span>}
                  {returnPolicy && <span className="text-[10px] bg-gray-50 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-gray-800 px-2.5 py-1 rounded-full">↩ {returnPolicy}</span>}
                  {warrantyInformation && <span className="text-[10px] bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800 px-2.5 py-1 rounded-full">🛡 {warrantyInformation}</span>}
                </div>

                {/* Cart action */}
                {!inCart ? (
                  <button onClick={() => dispatch(addToCart(product))}
                    disabled={!inStock}
                    className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-600 hover:from-indigo-500 hover:to-indigo-500 disabled:opacity-50 text-white font-black rounded-2xl transition-all active:scale-95 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30 flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                    Add to Cart
                  </button>
                ) : (
                  <div className="flex items-center justify-between bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700 rounded-2xl p-2">
                    <button onClick={() => dispatch(decreaseQty(product.id))} className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 border border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 font-black text-xl hover:bg-indigo-600 hover:text-white transition-all">−</button>
                    <span className="font-black text-indigo-700 dark:text-indigo-300 text-lg tabular-nums">{cartItem.quantity} in cart</span>
                    <button onClick={() => dispatch(increaseQty(product.id))} className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-black text-xl hover:bg-indigo-700 transition-all">+</button>
                  </div>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="border-t border-gray-100 dark:border-gray-800">
              <div className="flex gap-1 px-5 pt-4">
                {TABS.map((t) => (
                  <button key={t} onClick={() => setActiveTab(t)}
                    className={`px-4 py-2 text-xs font-bold rounded-lg capitalize transition-colors ${activeTab === t ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400" : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"}`}>
                    {t}
                  </button>
                ))}
              </div>

              <div className="p-5">
                {activeTab === "overview" && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
                )}
                {activeTab === "specs" && (
                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    {[
                      ["SKU", sku], ["Brand", brand], ["Category", category],
                      ["Weight", weight && `${weight}kg`],
                      ["Dimensions", dimensions && `${dimensions.width}×${dimensions.height}×${dimensions.depth} cm`],
                      ["Min Order Qty", minimumOrderQuantity],
                      ["Stock", stock], ["Availability", availabilityStatus],
                    ].filter(([, v]) => v).map(([k, v]) => (
                      <div key={k} className="flex justify-between bg-gray-50 dark:bg-gray-800 px-3 py-2 rounded-xl">
                        <span className="text-gray-500 dark:text-gray-400 font-semibold">{k}</span>
                        <span className="text-gray-900 dark:text-white font-bold capitalize">{v}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === "reviews" && (
                  <div className="flex flex-col gap-4">
                    {reviews?.length > 0 ? reviews.map((r, i) => (
                      <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-sm text-gray-900 dark:text-white">{r.reviewerName}</span>
                          <div className="flex gap-0.5">{Array.from({length:5},(_,j)=><span key={j} className={`text-xs ${j<r.rating?"text-amber-400":"text-gray-300"}`}>★</span>)}</div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{r.comment}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{new Date(r.date).toLocaleDateString("en-IN")}</p>
                      </div>
                    )) : <p className="text-sm text-gray-400 text-center py-8">No reviews yet</p>}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showShare && <ShareSheet product={product} onClose={() => setShowShare(false)} />}
    </>
  );
}
