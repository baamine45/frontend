"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package, Clock, CheckCircle, XCircle, Truck,
  ChevronRight, Search, Filter, Loader2,
} from "lucide-react";
import { orders as ordersApi } from "@/lib/api";

type Status = "all" | "pending" | "confirmed" | "preparing" | "out_for_delivery" | "delivered" | "cancelled";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type OrderRow = Record<string, any>;

const statusConfig = {
  pending:           { label: "En attente",     icon: Clock,        color: "text-yellow-600 bg-yellow-50 border-yellow-200" },
  confirmed:         { label: "Confirmée",       icon: CheckCircle,  color: "text-blue-600 bg-blue-50 border-blue-200" },
  preparing:         { label: "En préparation",  icon: Package,      color: "text-purple-600 bg-purple-50 border-purple-200" },
  out_for_delivery:  { label: "En livraison",    icon: Truck,        color: "text-orange-600 bg-orange-50 border-orange-200" },
  delivered:         { label: "Livrée",          icon: CheckCircle,  color: "text-green-600 bg-green-50 border-green-200" },
  cancelled:         { label: "Annulée",         icon: XCircle,      color: "text-red-500 bg-red-50 border-red-200" },
};

export default function OrdersPage() {
  const [filter, setFilter] = useState<Status>("all");
  const [search, setSearch] = useState("");
  const [orderList, setOrderList] = useState<OrderRow[]>([]);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    ordersApi.list()
      .then((data) => setOrderList(data as OrderRow[]))
      .catch(() => setOrderList([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = orderList.filter((o) => {
    const matchStatus = filter === "all" || o.orderStatus === filter;
    const matchSearch =
      (o.orderNumber ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (o.storeId ?? "").toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900">Mes Commandes</h1>
        <p className="text-gray-500 text-sm mt-1">
          {loading ? "Chargement…" : `${orderList.length} commandes au total`}
        </p>
      </div>

      {/* Recherche + filtre */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text" placeholder="Numéro de commande, boutique..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter size={14} className="text-gray-400 shrink-0" />
          {(["all","pending","preparing","out_for_delivery","delivered","cancelled"] as Status[]).map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={`shrink-0 px-3 py-2 rounded-full text-xs font-semibold transition-all ${
                filter === s ? "bg-[#1a5c38] text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
              }`}>
              {s === "all" ? "Toutes" : statusConfig[s as keyof typeof statusConfig]?.label}
            </button>
          ))}
        </div>
      </div>

      {/* Liste */}
      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={32} className="animate-spin text-[#1a5c38]" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Package size={48} className="mx-auto mb-3 opacity-30" />
          <p className="font-semibold">Aucune commande trouvée</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => {
            const status = order.orderStatus as keyof typeof statusConfig ?? "pending";
            const cfg = statusConfig[status] ?? statusConfig.pending;
            const Icon = cfg.icon;
            const createdAt = order.createdAt ? new Date(order.createdAt) : null;
            const dateStr = createdAt ? createdAt.toLocaleDateString("fr-FR") : "";
            const timeStr = createdAt ? createdAt.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "";
            return (
              <Link key={order.id} href={`/orders/${order.id}`}
                className="block bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group overflow-hidden">
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-black text-gray-900 text-sm">#{order.orderNumber}</span>
                        <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border ${cfg.color}`}>
                          <Icon size={11} />
                          {cfg.label}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">{dateStr} à {timeStr}</p>
                      <p className="text-xs text-gray-500 mt-1.5 truncate">
                        {(order.orderItems ?? []).map((i: Record<string, unknown>) =>
                          `${i.name} ×${i.quantity}`
                        ).join(" · ")}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-black text-[#1a5c38] text-lg">
                        {(order.finalAmount ?? order.totalAmount ?? 0).toLocaleString()} FCFA
                      </p>
                      <p className="text-xs text-gray-400">{order.paymentMethod}</p>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-2.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span>Livraison : {(order.deliveryFee ?? 0).toLocaleString()} FCFA incluse</span>
                  <span className="flex items-center gap-1 text-[#1a5c38] font-semibold group-hover:gap-2 transition-all">
                    Voir le détail <ChevronRight size={13} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
