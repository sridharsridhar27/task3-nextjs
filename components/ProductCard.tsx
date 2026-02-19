import { useRef, useState } from "react";
import { Product } from "../types/product";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = setTimeout(() => {
      setAdded(false);
    }, 900);
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
      <div className="flex h-44 items-center justify-center rounded-xl bg-slate-50 p-4">
        <img
          src={product.image}
          alt={product.title}
          className="mx-auto h-28 object-contain sm:h-36"
        />
      </div>

      <p className="mt-4 inline-flex rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-700 sm:text-xs">
        {product.category}
      </p>
      <h3 className="mt-3 line-clamp-2 text-sm font-semibold text-slate-900 sm:text-base">{product.title}</h3>
      <p className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">${product.price}</p>

      <button
        onClick={handleAddToCart}
        className={`mt-4 w-full rounded-xl px-3 py-2.5 text-sm font-semibold text-white transition active:scale-[0.99] sm:text-base ${
          added ? "bg-emerald-600" : "bg-slate-900 hover:bg-slate-800"
        }`}
      >
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
}
