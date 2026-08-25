import { Link, useLocation } from "react-router-dom";

export default function OrderSuccessPage() {
  const { state } = useLocation();
  const orderId   = state?.orderId   ?? `ORD-${Math.random().toString(36).slice(2, 9).toUpperCase()}`;
  const paymentId = state?.paymentId ?? null;

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center">
          <Link to="/" className="text-xl font-black tracking-tight text-gray-900">
            Shop<span className="text-indigo-500">XX</span>
          </Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 max-w-md w-full text-center flex flex-col items-center gap-5">

          {/* Checkmark */}
          <div className="w-20 h-20 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center">
            <svg className="w-10 h-10 text-green-500" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>

          <div>
            <h1 className="text-2xl font-black text-gray-900 mb-1">Payment Successful!</h1>
            <p className="text-sm text-gray-500">
              Thank you for shopping with <span className="font-semibold text-indigo-600">ShopXX</span>.
              Your order has been confirmed and is being processed.
            </p>
          </div>

          {/* Order ID */}
          <div className="w-full bg-indigo-50 border border-indigo-100 rounded-xl px-5 py-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-0.5">Order ID</p>
            <p className="text-sm font-extrabold text-indigo-700 tracking-wide break-all">{orderId}</p>
          </div>

          {/* Payment ID */}
          {paymentId && (
            <div className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Payment ID</p>
              <p className="text-xs font-semibold text-gray-600 break-all">{paymentId}</p>
            </div>
          )}

          {/* Info rows */}
          <div className="w-full text-left flex flex-col gap-2.5">
            {[
              { icon: "📧", text: "Confirmation email sent to your inbox" },
              { icon: "🚚", text: "Estimated delivery in 5–7 business days" },
              { icon: "🔄", text: "Free returns within 30 days" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-gray-500">
                <span className="text-base">{icon}</span>
                <span className="text-xs">{text}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
            <Link to="/"
              className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl text-center transition-colors">
              Continue Shopping
            </Link>
            <button onClick={() => window.print()}
              className="flex-1 py-3 border border-gray-200 text-sm font-bold text-gray-600 rounded-xl hover:bg-gray-50 transition-colors">
              Print Receipt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
