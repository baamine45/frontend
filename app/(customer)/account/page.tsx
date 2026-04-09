"use client";

import { useState } from "react";
import {
  User, Mail, Phone, MapPin, Lock, Bell,
  Shield, LogOut, ChevronRight, Edit2, Save, X,
} from "lucide-react";

const tabs = ["Profil", "Adresses", "Sécurité", "Notifications"];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("Profil");
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "Khadim", lastName: "Diop",
    email: "khadim.diop@email.com", phone: "+221 77 XXX XX XX",
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setEditMode(false);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-black text-gray-900 mb-7">Mon Compte</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-3">
          {/* Avatar */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm">
            <div className="w-16 h-16 bg-gradient-to-br from-[#1a5c38] to-[#2d7a4f] rounded-full flex items-center justify-center text-white text-2xl font-black mx-auto">
              K
            </div>
            <p className="font-bold text-gray-900 mt-3">{profile.firstName} {profile.lastName}</p>
            <p className="text-xs text-gray-400">{profile.email}</p>
            <span className="mt-2 inline-block bg-green-100 text-green-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
              Client actif
            </span>
          </div>

          {/* Navigation */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold transition-colors border-b border-gray-50 last:border-0 ${
                  activeTab === tab ? "bg-[#1a5c38]/5 text-[#1a5c38]" : "text-gray-600 hover:bg-gray-50"
                }`}>
                <span className="flex items-center gap-2">
                  {tab === "Profil" && <User size={14} />}
                  {tab === "Adresses" && <MapPin size={14} />}
                  {tab === "Sécurité" && <Lock size={14} />}
                  {tab === "Notifications" && <Bell size={14} />}
                  {tab}
                </span>
                <ChevronRight size={13} className="text-gray-300" />
              </button>
            ))}
            <button className="w-full flex items-center gap-2 px-4 py-3.5 text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors">
              <LogOut size={14} /> Déconnexion
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="md:col-span-3">

          {/* Onglet Profil */}
          {activeTab === "Profil" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-gray-900">Informations personnelles</h2>
                {!editMode ? (
                  <button onClick={() => setEditMode(true)}
                    className="flex items-center gap-1.5 text-sm text-[#1a5c38] font-semibold hover:underline">
                    <Edit2 size={13} /> Modifier
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={() => setEditMode(false)}
                      className="flex items-center gap-1 text-sm text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:border-gray-300">
                      <X size={13} /> Annuler
                    </button>
                    <button onClick={handleSave}
                      className="flex items-center gap-1 text-sm text-white bg-[#1a5c38] px-3 py-1.5 rounded-lg hover:bg-[#144a2d]">
                      <Save size={13} /> Enregistrer
                    </button>
                  </div>
                )}
              </div>

              {saved && (
                <div className="mb-4 bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-2.5">
                  Profil mis à jour avec succès !
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Prénom", key: "firstName", icon: User, type: "text" },
                  { label: "Nom", key: "lastName", icon: User, type: "text" },
                  { label: "Email", key: "email", icon: Mail, type: "email" },
                  { label: "Téléphone", key: "phone", icon: Phone, type: "tel" },
                ].map(({ label, key, icon: Icon, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">{label}</label>
                    <div className="relative">
                      <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type={type}
                        value={profile[key as keyof typeof profile]}
                        onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                        disabled={!editMode}
                        className={`w-full pl-9 pr-3 py-2.5 border rounded-xl text-sm transition-all ${
                          editMode
                            ? "border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
                            : "border-gray-100 bg-gray-50 text-gray-700 cursor-default"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-3 gap-3 pt-5 border-t border-gray-100">
                {[
                  { label: "Commandes", value: "5" },
                  { label: "Total dépensé", value: "46.500" },
                  { label: "Points fidélité", value: "465" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="font-black text-[#1a5c38] text-xl">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Onglet Adresses */}
          {activeTab === "Adresses" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-gray-900">Mes adresses</h2>
                <button className="text-sm btn-primary py-2 px-4">+ Ajouter</button>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Domicile", address: "Keur Massar, devant la mosquée, villa bleue", default: true },
                  { label: "Travail", address: "Almadies 2, immeuble Saly, 3ème étage", default: false },
                ].map((addr) => (
                  <div key={addr.label} className={`flex items-start gap-3 p-4 rounded-xl border-2 ${addr.default ? "border-[#1a5c38] bg-[#1a5c38]/5" : "border-gray-200"}`}>
                    <MapPin size={16} className={addr.default ? "text-[#1a5c38] mt-0.5" : "text-gray-400 mt-0.5"} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm text-gray-800">{addr.label}</p>
                        {addr.default && <span className="text-[10px] bg-[#1a5c38] text-white font-bold px-1.5 py-0.5 rounded-full">Par défaut</span>}
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">{addr.address}</p>
                    </div>
                    <button className="text-gray-400 hover:text-red-500 transition-colors text-xs font-medium">Suppr.</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Onglet Sécurité */}
          {activeTab === "Sécurité" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
              <h2 className="font-bold text-gray-900">Sécurité du compte</h2>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="font-semibold text-sm text-gray-800 mb-3 flex items-center gap-2">
                  <Lock size={14} className="text-[#1a5c38]" /> Changer le mot de passe
                </p>
                <div className="space-y-3">
                  {["Mot de passe actuel", "Nouveau mot de passe", "Confirmer le nouveau"].map((ph) => (
                    <input key={ph} type="password" placeholder={ph}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all" />
                  ))}
                  <button className="btn-primary py-2.5 px-6 text-sm">Mettre à jour</button>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Shield size={18} className="text-[#1a5c38]" />
                  <div>
                    <p className="font-semibold text-sm text-gray-800">Vérification en 2 étapes</p>
                    <p className="text-xs text-gray-400">Protection supplémentaire par SMS</p>
                  </div>
                </div>
                <button className="bg-gray-200 rounded-full w-12 h-6 relative transition-colors hover:bg-[#1a5c38]">
                  <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transition-transform" />
                </button>
              </div>
            </div>
          )}

          {/* Onglet Notifications */}
          {activeTab === "Notifications" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-gray-900 mb-5">Préférences de notifications</h2>
              <div className="space-y-3">
                {[
                  { label: "Statut de commande", desc: "Mises à jour en temps réel", on: true },
                  { label: "Promotions & offres", desc: "Réductions et nouveaux produits", on: true },
                  { label: "Rappels panier", desc: "Articles oubliés dans le panier", on: false },
                  { label: "SMS de livraison", desc: "Notification quand le livreur approche", on: true },
                  { label: "Newsletter", desc: "Actualités Samba Market", on: false },
                ].map((notif) => (
                  <div key={notif.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-semibold text-sm text-gray-800">{notif.label}</p>
                      <p className="text-xs text-gray-400">{notif.desc}</p>
                    </div>
                    <div className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${notif.on ? "bg-[#1a5c38]" : "bg-gray-300"}`}>
                      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${notif.on ? "left-6" : "left-1"}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
