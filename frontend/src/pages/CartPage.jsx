import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  selectCartItems,
  selectCartTotal,
  increaseQty,
  decreaseQty,
  clearCart,
  removeFromCart,
} from "../store/cartSlice";

// ── Icons ─────────────────────────────────────────────────────────────────────
function TrashIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

function ArrowLeftIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M12 5l-7 7 7 7" />
    </svg>
  );
}

// ── Cart item row ─────────────────────────────────────────────────────────────
function CartItem({ item }) {
  const dispatch = useDispatch();
  const { id, title, brand, thumbnail, finalPrice, quantity, category } = item;
  const lineTotal = (finalPrice * quantity).toFixed(2);

  return (
    <div className="flex items-start sm:items-center gap-4 py-5 border-b border-gray-100 last:border-0">

      {/* Thumbnail */}
      <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 border border-gray-100">
        <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        {brand && (
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 mb-0.5 truncate">
            {brand}
          </p>
        )}
        {category && (
          <p className="text-[10px] text-gray-400 capitalize mb-0.5">{category}</p>
        )}
        <p className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2">{title}</p>
        <p className="text-xs text-gray-400 mt-1">₹{finalPrice.toFixed(2)} each</p>
      </div>

      {/* Stepper + remove */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        {/* Quantity stepper */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(decreaseQty(id))}
            aria-label="Decrease quantity"
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 font-bold text-lg transition-all active:scale-90"
          >−</button>
          <span className="w-7 text-center text-sm font-extrabold text-gray-900 tabular-nums">
            {quantity}
          </span>
          <button
            onClick={() => dispatch(increaseQty(id))}
            aria-label="Increase quantity"
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-indigo-600 border border-indigo-600 text-white hover:bg-indigo-700 font-bold text-lg transition-all active:scale-90"
          >+</button>
        </div>

        {/* Line total */}
        <p className="text-sm font-extrabold text-gray-900">₹{lineTotal}</p>

        {/* Remove */}
        <button
          onClick={() => dispatch(removeFromCart(id))}
          aria-label={`Remove ${title} from cart`}
          className="flex items-center gap-1 text-[10px] text-red-400 hover:text-red-600 transition-colors"
        >
          <TrashIcon className="w-3 h-3" /> Remove
        </button>
      </div>
    </div>
  );
}

// ── Cart page ─────────────────────────────────────────────────────────────────
export default function CartPage() {
  const dispatch = useDispatch();
  const items    = useSelector(selectCartItems);
  const total    = useSelector(selectCartTotal);
  const count    = items.reduce((s, i) => s + i.quantity, 0);
  const tax      = total * 0.1;
  const grandTotal = total + tax;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-black text-gray-900">
            Your Cart
            {count > 0 && (
              <span className="ml-2 text-base font-semibold text-indigo-500">
                ({count} {count === 1 ? "item" : "items"})
              </span>
            )}
          </h1>
          <Link to="/" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition-colors">
            <ArrowLeftIcon className="w-4 h-4" />
            Continue shopping
          </Link>
        </div>

        {/* ── Empty state ──────────────────────────────────────── */}
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4 text-gray-400">
            <svg className="w-20 h-20 text-gray-200" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <p className="text-lg font-semibold text-gray-500">Your cart is empty</p>
            <p className="text-sm text-gray-400">Add some products and come back!</p>
            <Link to="/" className="mt-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-colors">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">

            {/* ── Items list ────────────────────────────────────── */}
            <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm px-6">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}

              {/* Clear cart */}
              <div className="py-4 flex justify-end">
                <button
                  onClick={() => dispatch(clearCart())}
                  className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-600 transition-colors"
                >
                  <TrashIcon className="w-3.5 h-3.5" />
                  Clear entire cart
                </button>
              </div>
            </div>

            {/* ── Order summary ─────────────────────────────────── */}
            <div className="lg:w-72 flex-shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
                <h2 className="text-base font-bold text-gray-900 mb-4">Order Summary</h2>

                {/* Item list mini */}
                <ul className="mb-4 flex flex-col gap-2 max-h-48 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li key={item.id} className="flex justify-between text-xs text-gray-500">
                      <span className="line-clamp-1 flex-1 mr-2">{item.title} × {item.quantity}</span>
                      <span className="font-semibold text-gray-700 flex-shrink-0">
                        ₹{(item.finalPrice * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-2 text-sm text-gray-500 border-t border-gray-100 pt-4 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal ({count} items)</span>
                    <span className="font-semibold text-gray-800">₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (10%)</span>
                    <span className="font-semibold text-gray-800">₹{tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 flex justify-between items-center mb-5">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="text-xl font-extrabold text-indigo-600">₹{grandTotal.toFixed(2)}</span>
                </div>

                <Link
                  to="/checkout"
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-sm rounded-xl transition-all text-center block"
                >
                  Proceed to Checkout →
                </Link>

                <p className="text-center text-[10px] text-gray-400 mt-3">
                  🔒 Secure checkout · Free returns
                </p>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
