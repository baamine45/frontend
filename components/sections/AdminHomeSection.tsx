"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  LayoutDashboard, Package, ShoppingBag, AlertTriangle,
  TrendingDown, ArrowRight, Store, Shield, Settings,
  Tag, BarChart3,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import { mockProducts, mockStores } from "@/lib/mock-data";

// ─── Dashboard Store Admin ────────────────────────────────────────────────────

function StoreAdminDashboard({ storeId }: { storeId: string }) {
  const store = useMemo(() => mockStores.find((s) => s.id === storeId), [storeId]);
  const products = useMemo(() => mockProducts.filter((p) => p.storeId === storeId), [storeId]);

  const totalProducts = products.length;
  const lowStock      = products.filter((p) => p.stock > 0 && p.stock <= 5);
  const outOfStock    = products.filter((p) => p.stock === 0);
  const activeProducts = products.filter((p) => p.isActive).length;

  const quickLinks = [
    { href: "/admin/dashboard",  icon: LayoutDashboard, label: "Dashboard",   color: "text-blue-600 bg-blue-50"   },
    { href: "/admin/orders",     icon: ShoppingBag,     label: "Commandes",   color: "text-purple-600 bg-purple-50" },
    { href: "/admin/products",   icon: Package,         label: "Produits",    color: "text-green-600 bg-green-50"  },
    { href: "/admin/inventory",  icon: BarChart3,       label: "Stock",       color: "text-orange-600 bg-orange-50" },
    { href: "/admin/categories", icon: Tag,             label: "Catégories",  color: "text-pink-600 bg-pink-50"    },
    { href: "/admin/settings",   icon: Settings,        label: "Paramètres",  color: "text-gray-600 bg-gray-100"   },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#1a5c38]/20 shadow-sm overflow-hidden">
      {/* En-tête */}
      <div className="bg-linear-to-r from-[#1a5c38] to-[#2d7a4f] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Store size={20} className="text-white" />
          </div>
          <div>
            <p className="text-white font-black text-sm leading-none">
              {store?.name ?? "Ma boutique"}
            </p>
            <p className="text-white/60 text-xs mt-0.5">{store?.address}</p>
          </div>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
          store?.isOpen ? "bg-green-400 text-green-900" : "bg-gray-400 text-gray-900"
        }`}>
          {store?.isOpen ? "Ouverte" : "Fermée"}
        </span>
      </div>

      <div className="p-5">
        {/* Alertes stock */}
        {(lowStock.length > 0 || outOfStock.length > 0) && (
          <div className="mb-4 space-y-2">
            {outOfStock.length > 0 && (
              <Link href="/admin/inventory"
                className="flex items-center justify-between bg-red-50 border border-red-100 rounded-xl px-4 py-2.5 hover:bg-red-100 transition-colors group">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={15} className="text-red-500" />
                  <span className="text-sm font-semibold text-red-700">
                    {outOfStock.length} produit{outOfStock.length > 1 ? "s" : ""} en rupture
                  </span>
                </div>
                <ArrowRight size={14} className="text-red-400 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}
            {lowStock.length > 0 && (
              <Link href="/admin/inventory"
                className="flex items-center justify-between bg-orange-50 border border-orange-100 rounded-xl px-4 py-2.5 hover:bg-orange-100 transition-colors group">
                <div className="flex items-center gap-2">
                  <TrendingDown size={15} className="text-orange-500" />
                  <span className="text-sm font-semibold text-orange-700">
                    {lowStock.length} produit{lowStock.length > 1 ? "s" : ""} à stock faible
                  </span>
                </div>
                <ArrowRight size={14} className="text-orange-400 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}
          </div>
        )}

        {/* Stats rapides */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: "Produits",  value: totalProducts,       sub: `${activeProducts} actifs`  },
            { label: "Ruptures",  value: outOfStock.length,   sub: "à réapprov."               },
            { label: "Stock bas", value: lowStock.length,     sub: "≤ 5 unités"                },
          ].map((s) => (
            <div key={s.label} className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xl font-black text-gray-900">{s.value}</p>
              <p className="text-xs font-semibold text-gray-700">{s.label}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Raccourcis */}
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Accès rapide</p>
        <div className="grid grid-cols-3 gap-2">
          {quickLinks.map(({ href, icon: Icon, label, color }) => (
            <Link key={href} href={href}
              className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
              <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center`}>
                <Icon size={16} />
              </div>
              <span className="text-xs font-semibold text-gray-700 group-hover:text-[#1a5c38] transition-colors">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Super Admin ────────────────────────────────────────────────────

function SuperAdminDashboard() {
  const totalProducts = mockProducts.length;
  const totalStores   = mockStores.length;
  const outOfStock    = mockProducts.filter((p) => p.stock === 0).length;
  const lowStock      = mockProducts.filter((p) => p.stock > 0 && p.stock <= 5).length;

  const storeStats = mockStores.map((s) => {
    const prods = mockProducts.filter((p) => p.storeId === s.id);
    return {
      store: s,
      total:      prods.length,
      outOfStock: prods.filter((p) => p.stock === 0).length,
      lowStock:   prods.filter((p) => p.stock > 0 && p.stock <= 5).length,
    };
  });

  return (
    <div className="bg-white rounded-2xl border border-orange-200 shadow-sm overflow-hidden">
      {/* En-tête */}
      <div className="bg-linear-to-r from-[#0f2d1a] to-[#1a5c38] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
            <Shield size={20} className="text-white" />
          </div>
          <div>
            <p className="text-white font-black text-sm leading-none">Super Admin</p>
            <p className="text-white/60 text-xs mt-0.5">Vue globale — Samba Market</p>
          </div>
        </div>
        <Link href="/superadmin/dashboard"
          className="flex items-center gap-1 text-xs font-semibold bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-full transition-colors">
          Dashboard <ArrowRight size={12} />
        </Link>
      </div>

      <div className="p-5">
        {/* Stats globales */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            { label: "Boutiques",  value: totalStores,   color: "text-blue-600"   },
            { label: "Produits",   value: totalProducts, color: "text-green-600"  },
            { label: "Ruptures",   value: outOfStock,    color: "text-red-600"    },
            { label: "Stock bas",  value: lowStock,      color: "text-orange-600" },
          ].map((s) => (
            <div key={s.label} className="bg-gray-50 rounded-xl p-3 text-center">
              <p className={`text-xl font-black ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Par boutique */}
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">État des boutiques</p>
        <div className="space-y-2">
          {storeStats.map(({ store, total, outOfStock: out, lowStock: low }) => (
            <Link key={store.id} href={`/superadmin/stores`}
              className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-2.5 hover:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-2 min-w-0">
                <div className={`w-2 h-2 rounded-full shrink-0 ${store.isOpen ? "bg-green-500" : "bg-gray-400"}`} />
                <span className="text-sm font-semibold text-gray-800 truncate">
                  {store.name.replace("Supérette ", "")}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0 text-xs">
                <span className="text-gray-500">{total} produits</span>
                {out > 0 && (
                  <span className="text-red-600 font-bold">{out} rupture{out > 1 ? "s" : ""}</span>
                )}
                {low > 0 && out === 0 && (
                  <span className="text-orange-600 font-bold">{low} bas</span>
                )}
                {out === 0 && low === 0 && (
                  <span className="text-green-600 font-bold">OK</span>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* Raccourcis super admin */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[
            { href: "/superadmin/stores",   label: "Boutiques",  icon: Store         },
            { href: "/superadmin/users",    label: "Utilisateurs", icon: Shield       },
            { href: "/superadmin/reports",  label: "Rapports",   icon: BarChart3      },
          ].map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className="flex items-center gap-2 bg-gray-50 hover:bg-orange-50 rounded-xl px-3 py-2.5 transition-colors group">
              <Icon size={15} className="text-orange-500 shrink-0" />
              <span className="text-xs font-semibold text-gray-700 group-hover:text-orange-600 transition-colors">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Export principal ─────────────────────────────────────────────────────────

export default function AdminHomeSection() {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated || !user) return null;
  if (user.role !== "store_admin" && user.role !== "super_admin") return null;

  return (
    <section className="py-10 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Titre */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-black text-gray-900">
              Bonjour, {user.firstName} 👋
            </h2>
            <p className="text-gray-500 text-sm mt-0.5">
              {user.role === "super_admin"
                ? "Vue d'ensemble de toutes vos boutiques"
                : "Tableau de bord de votre boutique"}
            </p>
          </div>
          <Link
            href={user.role === "super_admin" ? "/superadmin/dashboard" : "/admin/dashboard"}
            className="hidden sm:flex items-center gap-2 bg-[#1a5c38] hover:bg-[#144a2d] text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            <LayoutDashboard size={15} />
            Dashboard complet
          </Link>
        </div>

        {/* Dashboard selon le rôle */}
        <div className="max-w-3xl">
          {user.role === "super_admin" ? (
            <SuperAdminDashboard />
          ) : (
            <StoreAdminDashboard storeId={user.storeId ?? "store-1"} />
          )}
        </div>
      </div>
    </section>
  );
}
