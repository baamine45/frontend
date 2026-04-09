"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import {
  MapPin, Clock, Star, Phone, ChevronLeft,
  ShoppingCart, Search, CheckCircle,
} from "lucide-react";
import { mockStores, mockCategories, mockProducts } from "@/lib/mock-data";
import ProductCard from "@/components/store/ProductCard";
import { useCartStore } from "@/lib/cart-store";
import { STORE_BRANDING } from "@/lib/product-images";

export default function StorePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const cartCount = useCartStore((s) => s.getStoreItemCount(id));
  const cartTotal = useCartStore((s) => s.getStoreTotal(id));

  const store      = useMemo(() => mockStores.find((s) => s.id === id) ?? null, [id]);
  const categories = useMemo(() => mockCategories.filter((c) => c.storeId === id), [id]);
  const products   = useMemo(() => {
    const q = search.toLowerCase();
    return mockProducts.filter((p) => {
      if (p.storeId !== id) return false;
      if (activeCategory !== "all" && p.categoryId !== activeCategory) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.categoryName?.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [id, activeCategory, search]);

  if (!store) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <p className="text-6xl mb-4">🏪</p>
        <h2 className="text-2xl font-bold text-gray-800">Boutique introuvable</h2>
        <Link href="/stores" className="mt-4 btn-primary">
          Voir toutes les boutiques
        </Link>
      </div>
    );
  }

  const branding = STORE_BRANDING[store.id] ?? { initials: "S", bg: "from-[#1a5c38] to-[#2d7a4f]", tagline: "" };

  const days: Record<string, string> = {
    monday: "Lundi", tuesday: "Mardi", wednesday: "Mercredi",
    thursday: "Jeudi", friday: "Vendredi", saturday: "Samedi", sunday: "Dimanche",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/stores" className="flex items-center gap-1 hover:text-[#1a5c38] transition-colors">
          <ChevronLeft size={14} /> Boutiques
        </Link>
        <span>/</span>
        <span className="text-gray-800 font-medium truncate">{store.name}</span>
      </div>

      {/* Header boutique */}
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm mb-6">
        {/* Bannière avec logo */}
        <div className={`h-44 bg-linear-to-br ${branding.bg} flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
          <div className="relative z-10 flex items-center gap-5 px-6">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl border border-white/30 shrink-0">
              <span className="text-white font-black text-3xl tracking-tight">{branding.initials}</span>
            </div>
            <div className="text-white">
              <h1 className="text-2xl font-black leading-tight">{store.name}</h1>
              <p className="text-white/70 text-sm mt-1">{store.address}</p>
              <p className="text-white/50 text-xs mt-0.5 uppercase tracking-widest">{branding.tagline}</p>
            </div>
          </div>
        </div>

        <div className="p-5 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-1.5 text-yellow-500 font-bold">
              <Star size={15} className="fill-yellow-400" />
              {store.rating} · <span className="text-gray-400 font-normal">{store.reviewCount} avis</span>
            </span>
            <span className="flex items-center gap-1.5 text-gray-600">
              <Clock size={14} className="text-[#1a5c38]" /> {store.deliveryTime}
            </span>
            <span className="flex items-center gap-1.5 text-gray-600">
              <MapPin size={14} className="text-[#1a5c38]" />
              Livraison {store.deliveryFee.toLocaleString()} FCFA
            </span>
            <span className="flex items-center gap-1.5 text-gray-600">
              <Phone size={14} className="text-[#1a5c38]" /> {store.phone}
            </span>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-bold ${store.isOpen ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
            {store.isOpen ? "Ouvert maintenant" : "Fermé"}
          </span>
        </div>

        {/* Horaires */}
        <div className="px-5 pb-4 grid grid-cols-2 sm:grid-cols-4 gap-2 border-t border-gray-100 pt-4">
          {Object.entries(store.operatingHours).map(([day, hours]) => (
            <div key={day} className="text-xs text-center">
              <span className="font-semibold text-gray-700 block">{days[day]}</span>
              <span className="text-gray-400">{hours.open} — {hours.close}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recherche */}
      <div className="relative mb-5">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
        />
      </div>

      {/* Filtres catégories */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        <button
          onClick={() => setActiveCategory("all")}
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
            activeCategory === "all"
              ? "bg-[#1a5c38] text-white"
              : "bg-white border border-gray-200 text-gray-600 hover:border-[#1a5c38]"
          }`}
        >
          Tout voir
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              activeCategory === cat.id
                ? "bg-[#1a5c38] text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:border-[#1a5c38]"
            }`}
          >
            {cat.emoji} {cat.name}
          </button>
        ))}
      </div>

      {/* Produits */}
      {products.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg font-semibold">Aucun produit trouvé</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} store={store} />
          ))}
        </div>
      )}

      {/* Barre panier flottante */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <Link
            href="/cart"
            className="flex items-center gap-3 bg-[#1a5c38] text-white px-6 py-3.5 rounded-2xl shadow-2xl hover:bg-[#144a2d] transition-all hover:-translate-y-0.5"
          >
            <div className="relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#f97316] rounded-full text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            </div>
            <div className="text-left">
              <p className="text-xs text-white/70 leading-none">Mon panier</p>
              <p className="font-bold text-sm leading-tight">{cartTotal.toLocaleString()} FCFA</p>
            </div>
            <div className="ml-2 bg-[#f97316] rounded-xl px-3 py-1.5 text-sm font-bold flex items-center gap-1">
              <CheckCircle size={14} /> Commander
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}
