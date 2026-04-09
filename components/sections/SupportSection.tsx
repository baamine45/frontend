"use client";

import { useState } from "react";
import { HeadphonesIcon, Send, MessageCircle, Phone } from "lucide-react";

export default function SupportSection() {
  const [form, setForm] = useState({ nom: "", telephone: "", message: "" });

  return (
    <section className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info support */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#1a5c38] rounded-xl flex items-center justify-center">
                <HeadphonesIcon size={24} className="text-white" />
              </div>
              <h2 className="text-2xl font-black text-gray-900">
                SUPPORT / RÉCLAMATION
              </h2>
            </div>

            <p className="text-gray-500 leading-relaxed mb-6">
              Posez-nous vos questions, signalez un problème avec votre commande
              ou faites une réclamation. Notre équipe vous répond dans les plus
              brefs délais pour vous offrir la meilleure expérience.
            </p>

            <div className="space-y-3">
              <a
                href="https://wa.me/221000000000"
                target="_blank"
                className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl hover:bg-green-100 transition-colors group"
              >
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shrink-0">
                  <MessageCircle size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">
                    WhatsApp Support
                  </p>
                  <p className="text-xs text-gray-500">
                    Réponse en moins de 5 minutes
                  </p>
                </div>
                <span className="ml-auto text-green-500 text-xs font-bold">
                  Disponible
                </span>
              </a>

              <a
                href="tel:+221000000000"
                className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors group"
              >
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">
                    Appel direct
                  </p>
                  <p className="text-xs text-gray-500">
                    Lun — Sam, 8h — 20h
                  </p>
                </div>
                <span className="ml-auto text-blue-500 text-xs font-bold">
                  +221 XX XXX XX XX
                </span>
              </a>
            </div>

            {/* Horaires */}
            <div className="mt-6 bg-white rounded-xl border border-gray-100 p-4">
              <p className="font-bold text-gray-800 text-sm mb-3">
                Horaires de support
              </p>
              <div className="space-y-1.5 text-sm">
                {[
                  { day: "Lundi — Vendredi", hours: "8h00 — 20h00" },
                  { day: "Samedi", hours: "9h00 — 18h00" },
                  { day: "Dimanche", hours: "10h00 — 16h00" },
                ].map(({ day, hours }) => (
                  <div
                    key={day}
                    className="flex justify-between text-gray-600"
                  >
                    <span>{day}</span>
                    <span className="font-medium text-[#1a5c38]">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Formulaire réclamation */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 text-lg mb-5">
              Envoyer une réclamation
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                console.log(form);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Votre nom"
                  value={form.nom}
                  onChange={(e) => setForm({ ...form, nom: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
                />
                <input
                  type="tel"
                  placeholder="Téléphone"
                  value={form.telephone}
                  onChange={(e) =>
                    setForm({ ...form, telephone: e.target.value })
                  }
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
                />
              </div>

              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all bg-white">
                <option value="">Type de réclamation</option>
                <option>Commande non reçue</option>
                <option>Produit endommagé</option>
                <option>Produit manquant</option>
                <option>Retard de livraison</option>
                <option>Problème de paiement</option>
                <option>Autre</option>
              </select>

              <textarea
                placeholder="Décrivez votre problème en détail..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all resize-none"
              />

              <button
                type="submit"
                className="w-full btn-primary justify-center py-3"
              >
                <Send size={16} />
                Envoyer la réclamation
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
