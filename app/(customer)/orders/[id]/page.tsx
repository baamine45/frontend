"use client";

import { use } from "react";
import Link from "next/link";
import {
  ChevronLeft, Package, Clock, Truck, CheckCircle,
  MapPin, Phone, MessageCircle, Star, RotateCcw,
} from "lucide-react";

const mockOrder = {
  id: "ord-1", orderNumber: "SAM-28471",
  storeName: "Supérette Samba Ba", storeArea: "Keur Massar (pont, pharmacie)",
  storePhone: "+221 77 XXX XX XX",
  date: "7 avril 2024", time: "14:32",
  items: [
    { name: "Riz Brisé 25kg", qty: 1, price: 11000, unit: "sac" },
    { name: "Huile Végétale 5L", qty: 2, price: 5500, unit: "bidon" },
  ],
  subtotal: 22000, deliveryFee: 500, discount: 0, total: 22500,
  paymentMethod: "Orange Money", paymentStatus: "completed",
  deliveryAddress: "Keur Massar, devant la mosquée, villa bleue",
  deliveryPhone: "+221 77 XXX XX XX",
  status: "out_for_delivery",
  eta: "20 min",
  timeline: [
    { status: "Commande reçue",    time: "14:32", done: true,   active: false },
    { status: "Confirmée",         time: "14:34", done: true,   active: false },
    { status: "En préparation",    time: "14:38", done: true,   active: false },
    { status: "En livraison",      time: "14:55", done: true,   active: true  },
    { status: "Livrée",            time: "—",     done: false,  active: false },
  ],
};

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const order = mockOrder; // En prod : fetch par id

  const progressSteps = [
    { icon: Package,      label: "Reçue",         done: true,  active: false },
    { icon: Clock,        label: "Préparation",   done: true,  active: false },
    { icon: Truck,        label: "En livraison",  done: true,  active: true  },
    { icon: CheckCircle,  label: "Livrée",        done: false, active: false },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/orders" className="flex items-center gap-1 hover:text-[#1a5c38] transition-colors">
          <ChevronLeft size={14} /> Mes commandes
        </Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">#{order.orderNumber}</span>
      </div>

      {/* Carte de suivi principale */}
      <div className="bg-gradient-to-br from-[#1a5c38] to-[#2d7a4f] rounded-2xl p-6 text-white mb-6 shadow-lg">
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-white/70 text-sm">Commande #{order.orderNumber}</p>
            <h1 className="text-xl font-black mt-0.5">{order.storeName}</h1>
            <p className="text-white/60 text-sm">{order.storeArea}</p>
          </div>
          <div className="text-right">
            <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              En livraison
            </span>
            <div className="mt-2 text-right">
              <p className="text-white/60 text-xs">Arrivée estimée</p>
              <p className="text-2xl font-black text-[#f5a623]">{order.eta}</p>
            </div>
          </div>
        </div>

        {/* Barre de progression */}
        <div className="flex items-center justify-between">
          {progressSteps.map((step, i) => (
            <div key={step.label} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  step.active ? "bg-[#f97316] ring-4 ring-orange-300/40" :
                  step.done ? "bg-white/30" : "bg-white/10"
                }`}>
                  <step.icon size={18} className={step.done || step.active ? "text-white" : "text-white/40"} />
                </div>
                <span className={`text-[10px] font-medium ${step.active ? "text-[#f5a623]" : step.done ? "text-white/80" : "text-white/40"}`}>
                  {step.label}
                </span>
              </div>
              {i < progressSteps.length - 1 && (
                <div className={`h-0.5 w-12 mx-1 mb-4 ${step.done ? "bg-white/50" : "bg-white/15"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Timeline */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4">Historique</h2>
          <div className="space-y-0">
            {order.timeline.map((event, i) => (
              <div key={event.status} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full shrink-0 mt-0.5 ${
                    event.active ? "bg-[#f97316]" : event.done ? "bg-[#1a5c38]" : "bg-gray-200"
                  }`} />
                  {i < order.timeline.length - 1 && (
                    <div className={`w-0.5 h-8 ${event.done ? "bg-[#1a5c38]/30" : "bg-gray-100"}`} />
                  )}
                </div>
                <div className="pb-4">
                  <p className={`text-sm font-semibold ${event.active ? "text-[#f97316]" : event.done ? "text-gray-800" : "text-gray-300"}`}>
                    {event.status}
                  </p>
                  <p className={`text-xs ${event.done ? "text-gray-400" : "text-gray-200"}`}>{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Infos livraison + contact */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-3 text-sm">Adresse de livraison</h2>
            <div className="flex items-start gap-2 text-sm text-gray-600">
              <MapPin size={15} className="text-[#1a5c38] mt-0.5 shrink-0" />
              <p>{order.deliveryAddress}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
              <Phone size={15} className="text-[#1a5c38] shrink-0" />
              <p>{order.deliveryPhone}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-3 text-sm">Contacter la boutique</h2>
            <div className="flex gap-2">
              <a href={`tel:${order.storePhone}`}
                className="flex-1 flex items-center justify-center gap-1.5 bg-[#1a5c38] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#144a2d] transition-colors">
                <Phone size={13} /> Appeler
              </a>
              <a href="https://wa.me/221000000000" target="_blank"
                className="flex-1 flex items-center justify-center gap-1.5 bg-green-500 text-white text-xs font-bold py-2.5 rounded-xl hover:bg-green-600 transition-colors">
                <MessageCircle size={13} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Articles commandés */}
      <div className="mt-5 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <h2 className="font-bold text-gray-900 mb-4">Articles commandés</h2>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div key={item.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">🛒</div>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-400">{item.price.toLocaleString()} FCFA / {item.unit}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">×{item.qty}</p>
                <p className="font-bold text-[#1a5c38] text-sm">{(item.price * item.qty).toLocaleString()} FCFA</p>
              </div>
            </div>
          ))}
        </div>

        {/* Totaux */}
        <div className="mt-4 space-y-1.5 text-sm">
          <div className="flex justify-between text-gray-500">
            <span>Sous-total</span><span>{order.subtotal.toLocaleString()} FCFA</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>Livraison</span><span>{order.deliveryFee.toLocaleString()} FCFA</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Réduction</span><span>-{order.discount.toLocaleString()} FCFA</span>
            </div>
          )}
          <div className="h-px bg-gray-100 my-1" />
          <div className="flex justify-between font-black text-gray-900">
            <span>Total payé</span>
            <span className="text-[#1a5c38]">{order.total.toLocaleString()} FCFA</span>
          </div>
          <p className="text-xs text-gray-400">Paiement : {order.paymentMethod}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-600 font-semibold py-3 rounded-xl hover:border-[#1a5c38] hover:text-[#1a5c38] transition-all text-sm">
          <Star size={15} /> Laisser un avis
        </button>
        <button className="flex items-center justify-center gap-2 border-2 border-[#1a5c38] text-[#1a5c38] font-semibold py-3 rounded-xl hover:bg-[#1a5c38] hover:text-white transition-all text-sm">
          <RotateCcw size={15} /> Recommander
        </button>
      </div>
    </div>
  );
}
