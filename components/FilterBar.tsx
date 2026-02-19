"use client";

interface Props {
  categories: string[];
  setCategory: (category: string) => void;
  setSortOrder: (order: string) => void;
}

export default function FilterBar({
  categories,
  setCategory,
  setSortOrder,
}: Props) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm sm:p-5 md:flex-row md:items-end md:justify-between">
      <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center md:w-auto">
        <label className="text-sm font-semibold text-slate-700 sm:whitespace-nowrap">
          Category:
        </label>
        <select
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition focus:ring-2 focus:ring-indigo-400 md:w-56"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center md:w-auto">
        <label className="text-sm font-semibold text-slate-700 sm:whitespace-nowrap">
          Sort by Price:
        </label>
        <select
          onChange={(e) => setSortOrder(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition focus:ring-2 focus:ring-indigo-400 md:w-44"
        >
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
      </div>
    </div>
  );
}
