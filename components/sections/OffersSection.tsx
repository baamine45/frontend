"use client";

import { useState } from "react";
import {
  Zap,
  MapPin,
  Tag,
  MessageCircle,
  Phone,
  FileText,
  Send,
} from "lucide-react";

const offers = [
  {
    id: 1,
    title: "Pack Riz promo",
    description: "Sac 25kg + 5kg offert",
    discount: "-20%",
    emoji: "🌾",
    bg: "from-[#1a5c38] to-[#2d7a4f]",
    expires: "Expire dans 2 jours",
  },
  {
    id: 2,
    title: "Promo Boissons",
    description: "Pack 12 bouteilles",
    discount: "-15%",
    emoji: "🧃",
    bg: "from-[#f97316] to-[#f5a623]",
    expires: "Expire dans 5 jours",
  },
];

export default function OffersSection() {
  const [form, setForm] = useState({
    nom: "",
    telephone: "",
    quartier: "",
    produits: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: envoyer la commande
    console.log(form);
  };

  return (
    <section id="offres" className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Colonne gauche - Offres */}
          <div>
            <h2 className="section-title text-left text-2xl">
              OFFRES DU MOMENT
            </h2>
            <div
              className="section-title-underline"
              style={{
                width: "60px",
                height: "3px",
                background: "#f97316",
                borderRadius: "2px",
                marginTop: "8px",
                marginBottom: "24px",
              }}
            />

            <div className="space-y-4">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  className={`relative bg-gradient-to-r ${offer.bg} rounded-xl p-5 text-white overflow-hidden group cursor-pointer hover:shadow-lg transition-all`}
                >
                  {/* Motif décoratif */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-6xl opacity-20 group-hover:opacity-30 transition-opacity">
                    {offer.emoji}
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="bg-white/20 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                          {offer.discount}
                        </span>
                        <h3 className="font-bold text-xl mt-1">{offer.title}</h3>
                        <p className="text-white/80 text-sm">
                          {offer.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-white/60 text-xs">{offer.expires}</span>
                      <button className="bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors">
                        Profiter
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Avantages */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { icon: Zap, label: "Livraison rapide" },
                { icon: MapPin, label: "Proximité" },
                { icon: Tag, label: "Prix accessibles" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 p-3 bg-gray-50 rounded-xl"
                >
                  <Icon size={20} className="text-[#1a5c38]" />
                  <span className="text-xs font-medium text-gray-600 text-center">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Modes de commande */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                Commandez via :
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    icon: MessageCircle,
                    label: "WhatsApp",
                    color: "bg-green-500",
                  },
                  { icon: FileText, label: "Formulaire", color: "bg-blue-500" },
                  { icon: Phone, label: "Appel", color: "bg-[#1a5c38]" },
                  { icon: MapPin, label: "Localisation", color: "bg-orange-500" },
                ].map(({ icon: Icon, label, color }) => (
                  <button
                    key={label}
                    className={`flex items-center gap-2 ${color} hover:opacity-90 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-opacity`}
                  >
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne droite - Formulaire de commande */}
          <div>
            <h2 className="section-title text-left text-2xl">
              FORMULAIRE DE COMMANDE
            </h2>
            <div
              style={{
                width: "60px",
                height: "3px",
                background: "#f97316",
                borderRadius: "2px",
                marginTop: "8px",
                marginBottom: "24px",
              }}
            />

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Nom"
                      value={form.nom}
                      onChange={(e) => setForm({ ...form, nom: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] bg-white transition-all"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Téléphone"
                      value={form.telephone}
                      onChange={(e) =>
                        setForm({ ...form, telephone: e.target.value })
                      }
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Quartier"
                    value={form.quartier}
                    onChange={(e) =>
                      setForm({ ...form, quartier: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] bg-white transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Quarter (zone)"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] bg-white transition-all"
                  />
                </div>

                <textarea
                  placeholder="Liste produits (ex: 2 sacs de riz 5kg, 6 bouteilles eau...)"
                  value={form.produits}
                  onChange={(e) =>
                    setForm({ ...form, produits: e.target.value })
                  }
                  rows={4}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] bg-white transition-all resize-none"
                />

                <button
                  type="submit"
                  className="w-full btn-primary justify-center py-3 text-base"
                >
                  <Send size={16} />
                  Valider ma commande
                </button>

                <p className="text-xs text-gray-400 text-center">
                  Nous vous contacterons pour confirmer votre commande
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
