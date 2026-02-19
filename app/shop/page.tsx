"use client";

import { useEffect, useState, useMemo } from "react";
import { Product } from "../../types/product";
import ProductCard from "../../components/ProductCard";
import FilterBar from "../../components/FilterBar";
import CartBadge from "../../components/CartBadge";

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    result.sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );

    return result;
  }, [products, category, sortOrder]);

  const categories = [
    "all",
    ...new Set(products.map((p) => p.category)),
  ];

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur sm:mb-8 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Mini Ecommerce</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">Discover your next favorite item</h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">Curated products, simple filters, and a fast cart flow.</p>
          </div>
          <CartBadge />
        </div>

        <FilterBar
          categories={categories}
          setCategory={setCategory}
          setSortOrder={setSortOrder}
        />

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
