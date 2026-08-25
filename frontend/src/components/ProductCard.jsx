import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, increaseQty, decreaseQty, selectItemInCart } from "../store/cartSlice";
import ProductDetailModal from "./ProductDetailModal.jsx";

// ── Star rating ───────────────────────────────────────────────────────────────
function StarRating({ rating }) {
  const full    = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  return (
    <div className="flex items-center gap-1" aria-label={`Rating: ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < full;
        const half   = !filled && hasHalf && i === full;
        return (
          <svg key={i} className={`w-3.5 h-3.5 ${filled ? "text-amber-400" : half ? "text-amber-300" : "text-gray-200"}`}
            viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
      })}
      <span className="text-xs text-gray-400 ml-0.5 tabular-nums">{rating.toFixed(1)}</span>
    </div>
  );
}

// ── Image gallery mini-dots ───────────────────────────────────────────────────
function ImageGallery({ images, thumbnail, title }) {
  const [idx, setIdx] = useState(0);
  // Use images array if available, fall back to thumbnail only
  const imgs = images?.length > 0 ? images : [thumbnail];
  const current = imgs[idx] ?? thumbnail;

  return (
    <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
      <img
        src={current}
        alt={`${title} — image ${idx + 1}`}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        onError={(e) => { e.target.src = thumbnail; }}
      />
      {/* Dot navigation — only show when multiple images exist */}
      {imgs.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {imgs.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setIdx(i); }}
              aria-label={`View image ${i + 1}`}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${i === idx ? "bg-white" : "bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Cart button — add / stepper ───────────────────────────────────────────────
function CartButton({ product }) {
  const dispatch = useDispatch();
  const cartItem = useSelector(selectItemInCart(product.id));
  const inCart   = Boolean(cartItem);

  if (!inCart) {
    return (
      <button
        onClick={() => dispatch(addToCart(product))}
        className="w-full mt-auto flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-bold tracking-wide transition-all duration-150"
        aria-label={`Add ${product.title} to cart`}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        Add to Cart
      </button>
    );
  }

  return (
    <div className="w-full mt-auto flex items-center justify-between gap-2 py-1 px-1 rounded-xl bg-indigo-50 border border-indigo-200">
      <button
        onClick={() => dispatch(decreaseQty(product.id))}
        aria-label="Decrease quantity"
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 font-bold text-lg transition-all active:scale-90"
      >−</button>
      <span className="flex-1 text-center text-sm font-extrabold text-indigo-700 tabular-nums">
        {cartItem.quantity}
      </span>
      <button
        onClick={() => dispatch(increaseQty(product.id))}
        aria-label="Increase quantity"
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-indigo-600 border border-indigo-600 text-white hover:bg-indigo-700 font-bold text-lg transition-all active:scale-90"
      >+</button>
    </div>
  );
}

// ── Product card ──────────────────────────────────────────────────────────────
export default function ProductCard({ product }) {
  const [showDetail, setShowDetail] = useState(false);
  // Fully destructure every field the DummyJSON /products API returns
  const {
    title,
    description,
    category,
    price,
    discountPercentage,
    rating,
    stock,
    brand,
    thumbnail,
    images,
    availabilityStatus,
    shippingInformation,
    returnPolicy,
    warrantyInformation,
    minimumOrderQuantity,
    tags,
    sku,
    weight,
    dimensions,       // { width, height, depth }
    meta,             // { createdAt, updatedAt, barcode, qrCode }
    reviews,          // [{ rating, comment, date, reviewerName, reviewerEmail }]
  } = product;

  const finalPrice   = +(price * (1 - discountPercentage / 100)).toFixed(2);
  const savings      = +(price - finalPrice).toFixed(2);
  const inStock      = availabilityStatus === "In Stock";
  const lowStock     = stock > 0 && stock <= 10;

  // Show reviews count from actual reviews array if present
  const reviewCount  = reviews?.length ?? 0;

  return (
    <>
    <article
      onClick={() => setShowDetail(true)}
      className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group cursor-pointer"
    >

      {/* ── Image + badges ────────────────────────────────────── */}
      <div className="relative">
        <ImageGallery images={images} thumbnail={thumbnail} title={title} />

        {/* Category badge */}
        <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider bg-black/50 text-white backdrop-blur-sm px-2.5 py-1 rounded-full pointer-events-none">
          {category}
        </span>

        {/* Discount badge */}
        {discountPercentage > 0 && (
          <span className="absolute top-3 right-3 text-[10px] font-black bg-rose-500 text-white px-2.5 py-1 rounded-full pointer-events-none">
            -{Math.round(discountPercentage)}%
          </span>
        )}

        {/* Low stock warning */}
        {lowStock && (
          <span className="absolute bottom-8 left-3 text-[10px] font-bold bg-amber-500 text-white px-2.5 py-1 rounded-full pointer-events-none">
            Only {stock} left!
          </span>
        )}
      </div>

      {/* ── Body ──────────────────────────────────────────────── */}
      <div className="flex flex-col gap-2.5 p-4 flex-1">

        {/* Brand */}
        <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 truncate">
          {brand ?? "Unknown Brand"}
        </p>

        {/* Title */}
        <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 min-h-[2.5rem]">
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 border border-gray-200">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Rating + review count */}
        <div className="flex items-center gap-2">
          <StarRating rating={rating} />
          {reviewCount > 0 && (
            <span className="text-[10px] text-gray-400">({reviewCount})</span>
          )}
        </div>

        {/* Price row */}
        <div className="pt-2.5 border-t border-gray-100 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <p className="text-xl font-extrabold text-gray-900 tracking-tight">₹{finalPrice}</p>
              {savings > 0 && (
                <p className="text-xs text-gray-400 line-through">₹{price.toFixed(2)}</p>
              )}
            </div>
            {savings > 0 && (
              <p className="text-[10px] font-bold text-green-600">Save ₹{savings}</p>
            )}
          </div>
          <div className="text-right">
            <p className={`text-[11px] font-bold ${
              !inStock ? "text-red-500" : lowStock ? "text-amber-500" : "text-green-600"
            }`}>
              {!inStock ? "✗ Out of Stock" : lowStock ? `⚠ ${stock} left` : `✓ In Stock`}
            </p>
            {shippingInformation && (
              <p className="text-[10px] text-gray-400 mt-0.5 leading-tight max-w-[100px] text-right">
                {shippingInformation}
              </p>
            )}
          </div>
        </div>

        {/* Extra info row — warranty / return */}
        {(warrantyInformation || returnPolicy) && (
          <div className="flex flex-wrap gap-2">
            {warrantyInformation && (
              <span className="text-[10px] text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full truncate max-w-full">
                🛡 {warrantyInformation}
              </span>
            )}
            {returnPolicy && (
              <span className="text-[10px] text-gray-600 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full truncate max-w-full">
                ↩ {returnPolicy}
              </span>
            )}
          </div>
        )}

        {/* Min order / weight / SKU meta row */}
        <div className="flex items-center gap-3 text-[10px] text-gray-400">
          {minimumOrderQuantity > 1 && (
            <span>Min: {minimumOrderQuantity}</span>
          )}
          {weight && <span>{weight}kg</span>}
          {sku && <span className="font-mono truncate">SKU: {sku}</span>}
        </div>

        {/* ── Cart button ──────────────────────────────────────── */}
        <div onClick={(e) => e.stopPropagation()}>
          <CartButton product={product} />
        </div>

      </div>
    </article>
    {showDetail && <ProductDetailModal product={product} onClose={() => setShowDetail(false)} />}
    </>
  );
}
