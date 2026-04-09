"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Plus, Search, Edit2, Trash2, ToggleLeft, ToggleRight,
  Package, Tag, ChevronDown, Store, RefreshCw,
} from "lucide-react";
import { mockProducts, mockCategories, mockStores } from "@/lib/mock-data";
import { useAuthStore } from "@/lib/auth-store";
import { getProductImage } from "@/lib/product-images";
import type { Product } from "@/lib/types";

const UNITS = ["pièce","kg","litre","sac","bidon","boîte","paquet","bouteille","régime","pack","sachet","flacon","tube","canette","plaquette","pot"];

const emptyForm = {
  name: "", description: "", price: "", discountPrice: "",
  stock: "", unit: "pièce", categoryId: "",
};

export default function AdminProductsPage() {
  const { user } = useAuthStore();

  // Mode démo : sélecteur de boutique si pas de storeId
  const [selectedStoreId, setSelectedStoreId] = useState(user?.storeId ?? "store-1");
  const [showStorePicker, setShowStorePicker] = useState(false);

  const store = useMemo(() => mockStores.find((s) => s.id === selectedStoreId), [selectedStoreId]);
  const storeCategories = useMemo(
    () => mockCategories.filter((c) => c.storeId === selectedStoreId),
    [selectedStoreId]
  );
  const defaultCategoryId = storeCategories[0]?.id ?? "";

  // État local des produits (initialisé avec les produits de la boutique)
  const [products, setProducts] = useState<Product[]>(() =>
    mockProducts.filter((p) => p.storeId === selectedStoreId)
  );

  const handleStoreChange = (id: string) => {
    setSelectedStoreId(id);
    setShowStorePicker(false);
    setProducts(mockProducts.filter((p) => p.storeId === id));
    setSearch("");
    setCatFilter("all");
  };

  // Formulaire
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({ ...emptyForm, categoryId: defaultCategoryId });

  // Filtres
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  const filtered = useMemo(() => products.filter((p) => {
    const q = search.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.categoryName?.toLowerCase().includes(q);
    const matchCat = catFilter === "all" || p.categoryId === catFilter;
    return matchSearch && matchCat;
  }), [products, search, catFilter]);

  // CRUD
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cat = storeCategories.find((c) => c.id === form.categoryId);
    if (editing) {
      setProducts((prev) => prev.map((p) =>
        p.id === editing.id ? {
          ...p,
          name: form.name, description: form.description,
          price: Number(form.price),
          discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
          stock: Number(form.stock), unit: form.unit,
          categoryId: form.categoryId, categoryName: cat?.name,
        } : p
      ));
    } else {
      const newProduct: Product = {
        id: `${selectedStoreId}-new-${Date.now()}`,
        storeId: selectedStoreId,
        categoryId: form.categoryId,
        categoryName: cat?.name,
        name: form.name,
        description: form.description,
        price: Number(form.price),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
        stock: Number(form.stock),
        unit: form.unit,
        images: [],
        isActive: true,
        rating: 0,
        reviewCount: 0,
        createdAt: new Date().toISOString(),
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
    closeForm();
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({
      name: p.name, description: p.description ?? "",
      price: String(p.price), discountPrice: p.discountPrice ? String(p.discountPrice) : "",
      stock: String(p.stock), unit: p.unit, categoryId: p.categoryId,
    });
    setShowForm(true);
  };

  const openNew = () => {
    setEditing(null);
    setForm({ ...emptyForm, categoryId: storeCategories[0]?.id ?? "" });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  const toggleActive = (id: string) =>
    setProducts((prev) => prev.map((p) => p.id === id ? { ...p, isActive: !p.isActive } : p));

  const deleteProduct = (id: string) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));

  const isDemoMode = !user?.storeId;

  return (
    <div>
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Produits</h1>
          <p className="text-gray-500 text-sm">
            {products.length} produit{products.length > 1 ? "s" : ""} · {store?.name ?? "—"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Sélecteur boutique (mode démo) */}
          {isDemoMode && (
            <div className="relative">
              <button
                onClick={() => setShowStorePicker((v) => !v)}
                className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-600 hover:border-[#1a5c38] transition-colors shadow-sm"
              >
                <Store size={14} className="text-[#1a5c38]" />
                {store?.name.replace("Supérette ", "") ?? "Boutique"}
                <ChevronDown size={13} className="text-gray-400" />
              </button>
              {showStorePicker && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-xl z-20 overflow-hidden">
                  {mockStores.map((s) => (
                    <button key={s.id} onClick={() => handleStoreChange(s.id)}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${s.id === selectedStoreId ? "text-[#1a5c38] font-bold" : "text-gray-700"}`}>
                      {s.name.replace("Supérette ", "")}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          <button onClick={openNew} className="btn-primary py-2.5 px-5 whitespace-nowrap">
            <Plus size={16} /> Ajouter un produit
          </button>
        </div>
      </div>

      {/* Bannière démo */}
      {isDemoMode && (
        <div className="mb-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 flex items-center gap-2">
          <RefreshCw size={13} className="text-amber-600 shrink-0" />
          <p className="text-xs text-amber-700">
            <strong>Mode démo</strong> — Les produits ajoutés ne sont pas sauvegardés en base.
          </p>
        </div>
      )}

      {/* Modal formulaire */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 pt-6 pb-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900 text-lg">
                {editing ? "Modifier le produit" : "Nouveau produit"}
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">{store?.name}</p>
            </div>
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
              {/* Nom */}
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">Nom du produit *</label>
                <input
                  type="text" placeholder="Ex: Tomates fraîches" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">Description</label>
                <textarea
                  placeholder="Décrivez le produit..." value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] resize-none"
                />
              </div>

              {/* Prix + Prix promo */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">Prix (FCFA) *</label>
                  <input
                    type="number" placeholder="Ex: 1500" value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })} required min="0"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">
                    Prix promo <span className="text-gray-400 font-normal">(optionnel)</span>
                  </label>
                  <input
                    type="number" placeholder="Ex: 1200" value={form.discountPrice}
                    onChange={(e) => setForm({ ...form, discountPrice: e.target.value })} min="0"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
                  />
                </div>
              </div>

              {/* Stock + Unité */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">Stock initial *</label>
                  <input
                    type="number" placeholder="Ex: 50" value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })} required min="0"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">Unité *</label>
                  <select
                    value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] bg-white"
                  >
                    {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>

              {/* Catégorie */}
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">Catégorie *</label>
                <select
                  value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] bg-white"
                >
                  <option value="">— Choisir une catégorie —</option>
                  {storeCategories.map((c) => (
                    <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>
                  ))}
                </select>
              </div>

              {/* Boutons */}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={closeForm}
                  className="flex-1 border-2 border-gray-200 text-gray-600 font-semibold py-3 rounded-xl hover:border-gray-300 transition-colors text-sm">
                  Annuler
                </button>
                <button type="submit" className="flex-1 btn-primary justify-center py-3 font-bold">
                  {editing ? "Enregistrer" : "Ajouter le produit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filtres */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text" placeholder="Rechercher un produit..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button onClick={() => setCatFilter("all")}
            className={`shrink-0 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${catFilter === "all" ? "bg-[#1a5c38] text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-[#1a5c38]"}`}>
            <Tag size={11} className="inline mr-1" />Toutes
          </button>
          {storeCategories.map((c) => (
            <button key={c.id} onClick={() => setCatFilter(c.id)}
              className={`shrink-0 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${catFilter === c.id ? "bg-[#1a5c38] text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-[#1a5c38]"}`}>
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grille produits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((product) => (
          <div key={product.id}
            className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-opacity ${!product.isActive ? "opacity-50" : "border-gray-100"}`}>
            <div className="h-28 relative overflow-hidden bg-gray-100">
              <Image
                src={getProductImage(product.id, product.categoryName)}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              {product.stock === 0 && (
                <span className="absolute top-2 right-2 bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                  Épuisé
                </span>
              )}
              {product.stock > 0 && product.stock <= 5 && (
                <span className="absolute top-2 right-2 bg-orange-400 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                  {product.stock} restants
                </span>
              )}
              {product.discountPrice && (
                <span className="absolute top-2 left-2 bg-[#f97316] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                  Promo
                </span>
              )}
            </div>
            <div className="p-4">
              <p className="font-bold text-gray-900 text-sm line-clamp-1">{product.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">{product.categoryName}</p>
              <div className="flex items-center justify-between mt-2">
                <div>
                  {product.discountPrice ? (
                    <div className="flex items-center gap-1.5">
                      <span className="font-black text-[#f97316] text-sm">
                        {product.discountPrice.toLocaleString()} FCFA
                      </span>
                      <span className="text-xs text-gray-400 line-through">
                        {product.price.toLocaleString()}
                      </span>
                    </div>
                  ) : (
                    <span className="font-black text-[#1a5c38]">
                      {product.price.toLocaleString()} FCFA
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-400">
                  Stock: <strong className="text-gray-700">{product.stock}</strong> {product.unit}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-3">
                <button onClick={() => openEdit(product)}
                  className="flex-1 flex items-center justify-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold py-2 rounded-lg transition-colors">
                  <Edit2 size={11} /> Modifier
                </button>
                <button onClick={() => toggleActive(product.id)} title={product.isActive ? "Désactiver" : "Activer"}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${product.isActive ? "bg-green-100 text-green-600 hover:bg-green-200" : "bg-gray-100 text-gray-400 hover:bg-gray-200"}`}>
                  {product.isActive ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
                </button>
                <button onClick={() => deleteProduct(product.id)} title="Supprimer"
                  className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center transition-colors">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Carte "Ajouter" */}
        <button onClick={openNew}
          className="bg-white rounded-2xl border-2 border-dashed border-gray-200 hover:border-[#1a5c38] hover:bg-[#1a5c38]/5 transition-all flex flex-col items-center justify-center gap-2 min-h-[200px] group">
          <div className="w-12 h-12 rounded-xl bg-gray-100 group-hover:bg-[#1a5c38] flex items-center justify-center transition-colors">
            <Plus size={22} className="text-gray-400 group-hover:text-white transition-colors" />
          </div>
          <span className="text-sm font-semibold text-gray-400 group-hover:text-[#1a5c38] transition-colors">
            Ajouter un produit
          </span>
        </button>

        {filtered.length === 0 && products.length > 0 && (
          <div className="col-span-full text-center py-12 text-gray-400">
            <Package size={36} className="mx-auto mb-2 opacity-30" />
            <p className="font-semibold">Aucun produit trouvé</p>
          </div>
        )}
      </div>
    </div>
  );
}
