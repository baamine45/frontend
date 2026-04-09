"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Loader2, CheckCircle, ChevronLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail]   = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent]     = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-[#1a5c38] to-[#2d7a4f] px-8 py-6 text-white text-center">
          <h1 className="text-2xl font-black">Mot de passe oublié</h1>
          <p className="text-white/70 text-sm mt-1">
            Entrez votre email pour recevoir un lien de réinitialisation
          </p>
        </div>

        <div className="px-8 py-7">
          {sent ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-500" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Email envoyé !</h3>
              <p className="text-gray-500 text-sm mb-6">
                Vérifiez votre boîte mail <strong>{email}</strong> et suivez les instructions.
              </p>
              <Link href="/login" className="btn-primary justify-center w-full py-3">
                Retour à la connexion
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Adresse email
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email" placeholder="votre@email.com"
                    value={email} onChange={(e) => setEmail(e.target.value)} required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
                  />
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full btn-primary justify-center py-3.5 font-bold disabled:opacity-70">
                {loading
                  ? <><Loader2 size={16} className="animate-spin" /> Envoi en cours...</>
                  : "Envoyer le lien de réinitialisation"}
              </button>
            </form>
          )}

          <Link href="/login"
            className="flex items-center justify-center gap-1 text-sm text-gray-500 hover:text-[#1a5c38] font-medium mt-5 transition-colors">
            <ChevronLeft size={14} /> Retour à la connexion
          </Link>
        </div>
      </div>
    </div>
  );
}
