"use client";

import { useState } from "react";
import {
  Clock, CheckCircle, Truck, XCircle, Package,
  Search, Eye, Check, X,
} from "lucide-react";

type OrderStatus = "pending"|"confirmed"|"preparing"|"out_for_delivery"|"delivered"|"cancelled";

const mockOrders = [
  { id:"SAM-28471", customer:"Khadim Diop",    phone:"+221 77 111 11 11", address:"Keur Massar, mosquée", items:3, total:22500, status:"out_for_delivery" as OrderStatus, payment:"Orange Money", time:"14:32" },
  { id:"SAM-28470", customer:"Aminata Sow",    phone:"+221 77 222 22 22", address:"Keur Massar, école",  items:2, total:8500,  status:"preparing"       as OrderStatus, payment:"Wave",         time:"14:20" },
  { id:"SAM-28469", customer:"Moussa Kane",    phone:"+221 77 333 33 33", address:"Keur Massar, marché", items:1, total:5200,  status:"confirmed"       as OrderStatus, payment:"COD",          time:"14:08" },
  { id:"SAM-28468", customer:"Fatou Ndiaye",   phone:"+221 77 444 44 44", address:"Keur Massar, av. 1",  items:4, total:14000, status:"delivered"       as OrderStatus, payment:"Orange Money", time:"13:55" },
  { id:"SAM-28467", customer:"Ibrahim Ly",     phone:"+221 77 555 55 55", address:"Keur Massar, villa",  items:2, total:3500,  status:"delivered"       as OrderStatus, payment:"Wave",         time:"13:30" },
  { id:"SAM-28466", customer:"Rokhaya Fall",   phone:"+221 77 666 66 66", address:"Keur Massar, rue 5",  items:1, total:6000,  status:"pending"         as OrderStatus, payment:"COD",          time:"13:10" },
  { id:"SAM-28465", customer:"Ousmane Diallo", phone:"+221 77 777 77 77", address:"Keur Massar, cité",   items:5, total:31000, status:"cancelled"       as OrderStatus, payment:"Orange Money", time:"12:50" },
];

const statusConfig: Record<OrderStatus, { label:string; color:string; bg:string; icon: typeof Clock }> = {
  pending:          { label:"En attente",    color:"text-yellow-700", bg:"bg-yellow-100",  icon:Clock        },
  confirmed:        { label:"Confirmée",     color:"text-blue-700",   bg:"bg-blue-100",    icon:CheckCircle  },
  preparing:        { label:"Préparation",   color:"text-purple-700", bg:"bg-purple-100",  icon:Package      },
  out_for_delivery: { label:"En livraison",  color:"text-orange-700", bg:"bg-orange-100",  icon:Truck        },
  delivered:        { label:"Livrée",        color:"text-green-700",  bg:"bg-green-100",   icon:CheckCircle  },
  cancelled:        { label:"Annulée",       color:"text-red-600",    bg:"bg-red-100",     icon:XCircle      },
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(mockOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<OrderStatus|"all">("all");
  const [selected, setSelected] = useState<string|null>(null);

  const filtered = orders.filter((o) => {
    const matchFilter = filter === "all" || o.status === filter;
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase())
      || o.customer.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
  };

  const nextStatus: Partial<Record<OrderStatus, OrderStatus>> = {
    pending: "confirmed", confirmed: "preparing",
    preparing: "out_for_delivery", out_for_delivery: "delivered",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Commandes</h1>
          <p className="text-gray-500 text-sm">{orders.length} commandes aujourd&apos;hui</p>
        </div>
        <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-xl px-3 py-2">
          <Clock size={14} className="text-orange-500" />
          <span className="text-sm font-bold text-orange-700">
            {orders.filter(o => o.status === "pending").length} en attente
          </span>
        </div>
      </div>

      {/* Filtres */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Rechercher commande ou client..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all" />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {(["all","pending","preparing","out_for_delivery","delivered","cancelled"] as (OrderStatus|"all")[]).map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={`shrink-0 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                filter === s ? "bg-[#1a5c38] text-white" : "bg-white border border-gray-200 text-gray-600"
              }`}>
              {s === "all" ? "Toutes" : statusConfig[s as OrderStatus].label}
            </button>
          ))}
        </div>
      </div>

      {/* Tableau */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["Commande","Client","Montant","Statut","Paiement","Heure","Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((order) => {
                const cfg = statusConfig[order.status];
                const Icon = cfg.icon;
                const next = nextStatus[order.status];
                return (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-gray-900">#{order.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-gray-800">{order.customer}</p>
                      <p className="text-xs text-gray-400">{order.items} article{order.items > 1 ? "s" : ""}</p>
                    </td>
                    <td className="px-4 py-3 font-bold text-[#1a5c38]">{order.total.toLocaleString()} FCFA</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                        <Icon size={10} /> {cfg.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{order.payment}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{order.time}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => setSelected(selected === order.id ? null : order.id)}
                          className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors">
                          <Eye size={13} />
                        </button>
                        {next && (
                          <button onClick={() => updateStatus(order.id, next)}
                            className="w-7 h-7 rounded-lg bg-[#1a5c38]/10 hover:bg-[#1a5c38]/20 flex items-center justify-center text-[#1a5c38] transition-colors">
                            <Check size={13} />
                          </button>
                        )}
                        {(order.status === "pending" || order.status === "confirmed") && (
                          <button onClick={() => updateStatus(order.id, "cancelled")}
                            className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-500 transition-colors">
                            <X size={13} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Package size={36} className="mx-auto mb-2 opacity-30" />
            <p className="font-semibold">Aucune commande</p>
          </div>
        )}
      </div>
    </div>
  );
}
