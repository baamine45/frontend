"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin, ChevronLeft, Smartphone, Banknote, Loader2,
  CheckCircle, Copy, Phone,
} from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { orders as ordersApi } from "@/lib/api";
import type { PaymentMethod } from "@/lib/types";

const paymentMethods = [
  {
    id: "orange_money" as PaymentMethod,
    label: "Orange Money",
    emoji: "🟠",
    description: "Paiement mobile via Orange Money",
    color: "border-orange-300 bg-orange-50",
    active: "border-orange-500 bg-orange-50 ring-2 ring-orange-300",
  },
  {
    id: "wave" as PaymentMethod,
    label: "Wave",
    emoji: "🔵",
    description: "Transfert rapide via Wave",
    color: "border-blue-300 bg-blue-50",
    active: "border-blue-500 bg-blue-50 ring-2 ring-blue-300",
  },
  {
    id: "cod" as PaymentMethod,
    label: "Paiement à la livraison",
    emoji: "💵",
    description: "Payez en cash à la réception",
    color: "border-green-300 bg-green-50",
    active: "border-green-500 bg-green-50 ring-2 ring-green-300",
  },
];

type Step = "address" | "payment" | "confirm" | "success";

export default function CheckoutPage() {
  const [step, setStep] = useState<Step>("address");
  const [payment, setPayment] = useState<PaymentMethod>("orange_money");
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    quartier: "", adresse: "", complement: "", phone: "",
  });

  const { cart, getTotalAmount, clearAll } = useCartStore();
  const total = getTotalAmount();
  const storeEntries = Object.entries(cart);

  const [orderError, setOrderError] = useState("");

  const handleOrder = async () => {
    setLoading(true);
    setOrderError("");
    try {
      const deliveryAddress = `${address.adresse}, ${address.quartier}${address.complement ? ` — ${address.complement}` : ""} · ${address.phone}`;
      // Créer une commande par boutique
      for (const [storeId, storeData] of storeEntries) {
        await ordersApi.create({
          storeId,
          items: storeData.items.map((i) => ({
            productId: i.productId,
            quantity:  i.quantity,
          })),
          paymentMethod: payment,
          deliveryAddress,
        });
      }
      clearAll();
      setStep("success");
    } catch (err: unknown) {
      setOrderError(err instanceof Error ? err.message : "Erreur lors de la commande.");
    } finally {
      setLoading(false);
    }
  };

  if (step === "success") {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-2xl shadow-xl p-10">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">
            Commande confirmée !
          </h2>
          <p className="text-gray-500 text-sm mb-2">
            Numéro de commande : <span className="font-bold text-[#1a5c38]">#SAM-{Date.now().toString().slice(-5)}</span>
          </p>
          <p className="text-gray-500 text-sm mb-6">
            Vous serez livré dans 15-30 minutes. Suivez votre commande en temps réel.
          </p>
          <div className="space-y-3">
            <Link href="/orders" className="w-full btn-primary justify-center py-3 block">
              Suivre ma commande
            </Link>
            <Link href="/stores" className="w-full btn-secondary justify-center py-3 block text-center">
              Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* En-tête + étapes */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => step === "address" ? null : setStep("address")}
          className="text-gray-500 hover:text-[#1a5c38] transition-colors">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-2xl font-black text-gray-900">Finaliser la commande</h1>
      </div>

      {/* Barre de progression */}
      <div className="flex items-center gap-2 mb-8">
        {(["address", "payment", "confirm"] as Step[]).map((s, i) => {
          const labels = ["Adresse", "Paiement", "Confirmer"];
          const current = ["address", "payment", "confirm"].indexOf(step);
          return (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                i < current ? "bg-[#1a5c38] text-white" :
                i === current ? "bg-[#f97316] text-white" :
                "bg-gray-200 text-gray-500"
              }`}>
                {i < current ? "✓" : i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${i === current ? "text-[#f97316]" : i < current ? "text-[#1a5c38]" : "text-gray-400"}`}>
                {labels[i]}
              </span>
              {i < 2 && <div className={`flex-1 h-0.5 ${i < current ? "bg-[#1a5c38]" : "bg-gray-200"}`} />}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {/* Contenu principal */}
        <div className="lg:col-span-2">

          {/* Étape 1 — Adresse */}
          {step === "address" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2">
                <MapPin size={18} className="text-[#1a5c38]" />
                Adresse de livraison
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Quartier *</label>
                  <input
                    type="text" placeholder="ex: Keur Massar, Almadies..."
                    value={address.quartier}
                    onChange={(e) => setAddress({ ...address, quartier: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Adresse précise *</label>
                  <input
                    type="text" placeholder="Rue, numéro, point de repère..."
                    value={address.adresse}
                    onChange={(e) => setAddress({ ...address, adresse: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Complément (optionnel)</label>
                  <input
                    type="text" placeholder="Appartement, étage, code..."
                    value={address.complement}
                    onChange={(e) => setAddress({ ...address, complement: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    <Phone size={14} className="inline mr-1" />
                    Téléphone de contact *
                  </label>
                  <input
                    type="tel" placeholder="+221 77 XXX XX XX"
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
                  />
                </div>
                <button
                  onClick={() => setStep("payment")}
                  disabled={!address.quartier || !address.adresse || !address.phone}
                  className="w-full btn-primary justify-center py-3.5 font-bold disabled:opacity-50 mt-2"
                >
                  Continuer vers le paiement
                </button>
              </div>
            </div>
          )}

          {/* Étape 2 — Paiement */}
          {step === "payment" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2">
                <Smartphone size={18} className="text-[#1a5c38]" />
                Mode de paiement
              </h2>
              <div className="space-y-3">
                {paymentMethods.map((m) => (
                  <label
                    key={m.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      payment === m.id ? m.active : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio" name="payment" value={m.id}
                      checked={payment === m.id}
                      onChange={() => setPayment(m.id)}
                      className="sr-only"
                    />
                    <span className="text-2xl">{m.emoji}</span>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800 text-sm">{m.label}</p>
                      <p className="text-xs text-gray-500">{m.description}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      payment === m.id ? "border-[#1a5c38] bg-[#1a5c38]" : "border-gray-300"
                    }`}>
                      {payment === m.id && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                  </label>
                ))}
              </div>

              {/* Instructions paiement */}
              {payment !== "cod" && (
                <div className="mt-4 bg-gray-50 rounded-xl p-4 border border-dashed border-gray-200">
                  <p className="text-sm font-semibold text-gray-700 mb-1.5">
                    Instructions de paiement
                  </p>
                  <p className="text-xs text-gray-500 mb-2">
                    {payment === "orange_money"
                      ? "Envoyez le montant au numéro Orange Money :"
                      : "Envoyez le montant au compte Wave :"}
                  </p>
                  <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-gray-200">
                    <span className="font-mono font-bold text-[#1a5c38]">+221 77 XXX XX XX</span>
                    <button className="ml-auto text-gray-400 hover:text-[#1a5c38]">
                      <Copy size={14} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">
                    Référence : <span className="font-mono font-semibold">SAM-{Date.now().toString().slice(-5)}</span>
                  </p>
                </div>
              )}

              {payment === "cod" && (
                <div className="mt-4 bg-green-50 rounded-xl p-4 border border-green-200 flex items-start gap-2">
                  <Banknote size={18} className="text-green-600 mt-0.5 shrink-0" />
                  <p className="text-sm text-green-700">
                    Préparez exactement <strong>{total.toLocaleString()} FCFA</strong> en espèces pour remettre au livreur.
                  </p>
                </div>
              )}

              <button
                onClick={() => setStep("confirm")}
                className="w-full btn-primary justify-center py-3.5 font-bold mt-5"
              >
                Confirmer le mode de paiement
              </button>
            </div>
          )}

          {/* Étape 3 — Confirmation */}
          {step === "confirm" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-gray-900 text-lg mb-5">Récapitulatif final</h2>

              {/* Adresse */}
              <div className="mb-4 p-4 bg-gray-50 rounded-xl text-sm">
                <p className="font-semibold text-gray-700 mb-1 flex items-center gap-1">
                  <MapPin size={13} className="text-[#1a5c38]" /> Livraison à
                </p>
                <p className="text-gray-600">{address.adresse}, {address.quartier}</p>
                {address.complement && <p className="text-gray-400">{address.complement}</p>}
                <p className="text-gray-600 mt-0.5">{address.phone}</p>
              </div>

              {/* Paiement */}
              <div className="mb-4 p-4 bg-gray-50 rounded-xl text-sm">
                <p className="font-semibold text-gray-700 mb-1">Mode de paiement</p>
                <p className="text-gray-600">
                  {paymentMethods.find((m) => m.id === payment)?.emoji}{" "}
                  {paymentMethods.find((m) => m.id === payment)?.label}
                </p>
              </div>

              {/* Boutiques */}
              {storeEntries.map(([storeId, storeData]) => (
                <div key={storeId} className="mb-3 text-sm">
                  <p className="font-semibold text-gray-800">{storeData.storeName}</p>
                  {storeData.items.map((item) => (
                    <div key={item.productId} className="flex justify-between text-gray-500 mt-0.5 pl-2">
                      <span>{item.name} × {item.quantity}</span>
                      <span>{((item.discountPrice ?? item.price) * item.quantity).toLocaleString()} FCFA</span>
                    </div>
                  ))}
                </div>
              ))}

              <div className="h-px bg-gray-100 my-3" />
              <div className="flex justify-between font-black text-gray-900">
                <span>Total à payer</span>
                <span className="text-[#1a5c38] text-xl">{total.toLocaleString()} FCFA</span>
              </div>

              {orderError && (
                <div className="mt-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                  {orderError}
                </div>
              )}
              <button
                onClick={handleOrder}
                disabled={loading}
                className="w-full btn-primary justify-center py-4 text-base font-black mt-5 disabled:opacity-70"
              >
                {loading ? (
                  <><Loader2 size={18} className="animate-spin" /> Envoi en cours...</>
                ) : (
                  <>
                    <CheckCircle size={18} />
                    Passer la commande — {total.toLocaleString()} FCFA
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Récap colonne droite */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm sticky top-20 text-sm">
            <h3 className="font-bold text-gray-900 mb-4">Votre commande</h3>
            <div className="space-y-3">
              {storeEntries.map(([storeId, storeData]) => {
                const t = storeData.items.reduce(
                  (s, i) => s + (i.discountPrice ?? i.price) * i.quantity, 0
                );
                return (
                  <div key={storeId}>
                    <p className="font-semibold text-gray-700 text-xs mb-1">{storeData.storeName}</p>
                    {storeData.items.map((item) => (
                      <div key={item.productId} className="flex justify-between text-gray-500 text-xs pl-2">
                        <span className="truncate">{item.name} ×{item.quantity}</span>
                        <span className="shrink-0 ml-2">{((item.discountPrice ?? item.price) * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="flex justify-between text-xs text-gray-400 pl-2 mt-0.5">
                      <span>Livraison</span>
                      <span>+{storeData.deliveryFee.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="h-px bg-gray-100 my-3" />
            <div className="flex justify-between font-black text-[#1a5c38]">
              <span>Total</span>
              <span>{total.toLocaleString()} FCFA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
