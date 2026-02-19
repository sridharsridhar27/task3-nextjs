import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartBadge() {
  const { cart } = useCart();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <Link href="/cart">
      <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50" aria-label="Open cart">
        <span className="text-base">🛒</span>
        <span>Cart</span>
        <span className="rounded-full bg-slate-900 px-2 py-0.5 text-xs text-white">{totalItems}</span>
      </div>
    </Link>
  );
}
