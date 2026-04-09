"use client";

import { ChevronRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Fruits",
    emoji: "🍎",
    bg: "from-red-50 to-orange-50",
    border: "border-red-100",
    count: "45 produits",
  },
  {
    id: 2,
    name: "Légumes",
    emoji: "🥦",
    bg: "from-green-50 to-emerald-50",
    border: "border-green-100",
    count: "38 produits",
  },
  {
    id: 3,
    name: "Boulangerie",
    emoji: "🍞",
    bg: "from-yellow-50 to-amber-50",
    border: "border-yellow-100",
    count: "20 produits",
  },
  {
    id: 4,
    name: "Lait & Produits laitiers",
    emoji: "🥛",
    bg: "from-blue-50 to-sky-50",
    border: "border-blue-100",
    count: "30 produits",
  },
  {
    id: 5,
    name: "Viande",
    emoji: "🥩",
    bg: "from-red-50 to-rose-50",
    border: "border-red-100",
    count: "25 produits",
  },
  {
    id: 6,
    name: "Pâtes & Céréales",
    emoji: "🍝",
    bg: "from-yellow-50 to-orange-50",
    border: "border-yellow-100",
    count: "40 produits",
  },
  {
    id: 7,
    name: "Boissons",
    emoji: "🧃",
    bg: "from-purple-50 to-violet-50",
    border: "border-purple-100",
    count: "55 produits",
  },
  {
    id: 8,
    name: "Épicerie",
    emoji: "🛒",
    bg: "from-teal-50 to-cyan-50",
    border: "border-teal-100",
    count: "80 produits",
  },
];

export default function CategoriesSection() {
  return (
    <section id="produits" className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="section-title text-2xl">PRODUITS / CATÉGORIES</h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`card border ${cat.border} bg-gradient-to-br ${cat.bg} p-5 flex flex-col items-center gap-3 group cursor-pointer text-center`}
            >
              <span className="text-4xl group-hover:scale-110 transition-transform">
                {cat.emoji}
              </span>
              <div>
                <p className="font-bold text-gray-800 text-sm">{cat.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{cat.count}</p>
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-[#1a5c38] bg-white px-3 py-1 rounded-full shadow-sm group-hover:shadow-md transition-shadow">
                Voir le rayon
                <ChevronRight size={12} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
