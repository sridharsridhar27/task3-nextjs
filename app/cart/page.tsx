"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const { cart, totalPrice, addToCart, removeFromCart } = useCart();

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm sm:mb-8 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Cart</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">Review your items</h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">Adjust quantities or continue shopping anytime.</p>
          </div>
          <Link href="/shop" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            Back to Shop
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          {cart.length === 0 ? (
            <p className="text-sm text-slate-600 sm:text-base">No items in cart.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 border-b border-slate-100 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-14 w-14 rounded-lg border border-slate-200 bg-slate-50 p-1 object-contain sm:h-16 sm:w-16"
                    />
                    <div>
                      <span className="line-clamp-2 text-sm font-medium text-slate-900 sm:text-base">
                        {item.title}
                      </span>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="h-8 w-8 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm font-semibold text-slate-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => addToCart(item)}
                          className="h-8 w-8 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-slate-900 sm:text-base">${item.price * item.quantity}</span>
                </div>
              ))}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/shop"
                  className="inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Continue shopping
                </Link>
                <div className="text-lg font-bold text-slate-900 sm:text-xl">
                  Total: ${totalPrice.toFixed(2)}
                </div>
              </div>
            </>
          )}
      </div>
      </div>
    </div>
  );
}
