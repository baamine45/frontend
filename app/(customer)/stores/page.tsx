"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import {
  MapPin, Clock, Star, Search, SlidersHorizontal,
  Navigation, Loader2, LocateFixed, AlertCircle,
} from "lucide-react";
import { mockStores } from "@/lib/mock-data";
import { STORE_BRANDING } from "@/lib/product-images";

// ─── Haversine : distance en km ───────────────────────────────────────────────
function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R   = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

type SortBy = "rating" | "fee" | "distance";

export default function StoresPage() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("rating");
  const [userPos, setUserPos]       = useState<{ lat: number; lng: number } | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError]     = useState("");

  // Calcul distance si position disponible
  const storesWithDistance = mockStores.map((s) =>
    userPos
      ? { ...s, distance: haversine(userPos.lat, userPos.lng, s.latitude, s.longitude) }
      : s
  );

  const filtered = storesWithDistance
    .filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.address.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "rating")   return b.rating - a.rating;
      if (sortBy === "fee")      return a.deliveryFee - b.deliveryFee;
      if (sortBy === "distance" && a.distance != null && b.distance != null)
        return a.distance - b.distance;
      return 0;
    });

  const handleGeolocate = useCallback(() => {
    if (!navigator.geolocation) {
      setGeoError("La géolocalisation n'est pas disponible sur ce navigateur.");
      return;
    }
    setGeoLoading(true);
    setGeoError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setSortBy("distance");
        setGeoLoading(false);
      },
      (err) => {
        const messages: Record<number, string> = {
          1: "Permission refusée. Autorisez la localisation dans votre navigateur.",
          2: "Position introuvable. Vérifiez votre GPS.",
          3: "Délai dépassé. Réessayez.",
        };
        setGeoError(messages[err.code] ?? "Erreur de géolocalisation.");
        setGeoLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900">Nos Boutiques</h1>
        <p className="text-gray-500 mt-1">
          {mockStores.length} boutiques à Dakar
        </p>
      </div>

      {/* Barre de recherche + filtres */}
      <div className="flex flex-col sm:flex-row gap-3 mb-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher une boutique ou un quartier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-gray-400 shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-all"
          >
            <option value="rating">Mieux notées</option>
            <option value="fee">Frais de livraison</option>
            {userPos && <option value="distance">Plus proche</option>}
          </select>
        </div>

        <button
          onClick={handleGeolocate}
          disabled={geoLoading}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all shrink-0 disabled:opacity-70 ${
            userPos
              ? "bg-[#f97316] text-white hover:bg-orange-600"
              : "bg-[#1a5c38] text-white hover:bg-[#144a2d]"
          }`}
        >
          {geoLoading ? (
            <><Loader2 size={15} className="animate-spin" /> Localisation…</>
          ) : userPos ? (
            <><LocateFixed size={15} /> Localisé</>
          ) : (
            <><Navigation size={15} /> Près de moi</>
          )}
        </button>
      </div>

      {/* Erreur géolocalisation */}
      {geoError && (
        <div className="mb-5 flex items-start gap-2 bg-orange-50 border border-orange-200 text-orange-700 text-sm rounded-xl px-4 py-3">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <span>{geoError}</span>
        </div>
      )}

      {/* Badge position détectée */}
      {userPos && !geoError && (
        <div className="mb-5 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-2.5">
          <LocateFixed size={14} className="shrink-0" />
          <span>
            Position détectée — boutiques triées par distance.{" "}
            <button
              onClick={() => { setUserPos(null); setSortBy("rating"); }}
              className="underline font-semibold hover:text-green-800"
            >
              Réinitialiser
            </button>
          </span>
        </div>
      )}

      {/* Grille des boutiques */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg font-semibold">Aucune boutique trouvée</p>
          <p className="text-sm mt-1">Modifiez votre recherche</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((store) => {
            const branding = STORE_BRANDING[store.id];
            return (
              <Link
                key={store.id}
                href={`/stores/${store.id}`}
                className="card border border-gray-100 group bg-white overflow-hidden flex flex-col hover:border-[#1a5c38]/30 hover:shadow-md transition-all"
              >
                {/* Logo boutique */}
                <div className={`h-36 bg-linear-to-br ${branding.bg} flex items-center justify-center relative overflow-hidden shrink-0`}>
                  <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />

                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg border border-white/30">
                      <span className="text-white font-black text-xl tracking-tight">{branding.initials}</span>
                    </div>
                    <p className="text-white/70 text-[10px] font-semibold uppercase tracking-widest text-center px-3">
                      {branding.tagline}
                    </p>
                  </div>

                  {/* Ouvert/Fermé */}
                  <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${
                    store.isOpen ? "bg-green-400/90 text-green-900" : "bg-red-100 text-red-600"
                  }`}>
                    {store.isOpen ? "Ouvert" : "Fermé"}
                  </span>

                  {/* Distance */}
                  {store.distance != null && (
                    <span className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm text-[#1a5c38] text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                      <MapPin size={10} />
                      {store.distance < 1
                        ? `${Math.round(store.distance * 1000)} m`
                        : `${store.distance.toFixed(1)} km`}
                    </span>
                  )}
                </div>

                {/* Infos */}
                <div className="p-4 flex flex-col flex-1">
                  <h2 className="font-bold text-gray-900 group-hover:text-[#1a5c38] transition-colors leading-tight text-sm">
                    {store.name}
                  </h2>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin size={11} className="text-[#1a5c38] shrink-0" />
                    <p className="text-xs text-gray-500 truncate">{store.address}</p>
                  </div>

                  {/* Métriques */}
                  <div className="flex items-center gap-3 mt-2.5 text-xs">
                    <span className="flex items-center gap-1 text-yellow-500 font-bold">
                      <Star size={12} className="fill-yellow-400" />
                      {store.rating}
                    </span>
                    <span className="text-gray-400">({store.reviewCount} avis)</span>
                    <span className="flex items-center gap-1 text-gray-500">
                      <Clock size={11} />
                      {store.deliveryTime}
                    </span>
                  </div>

                  {/* Catégories phares */}
                  {store.topCategories && store.topCategories.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {store.topCategories.slice(0, 4).map((cat) => (
                        <span
                          key={cat.name}
                          className="inline-flex items-center gap-1 bg-gray-50 border border-gray-100 text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded-full"
                        >
                          <span>{cat.emoji}</span>
                          <span className="truncate max-w-[70px]">{cat.name}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Frais & min commande */}
                  <div className="mt-auto pt-3 flex items-center justify-between text-xs">
                    <span className="bg-orange-50 text-orange-600 font-semibold px-2 py-0.5 rounded-full">
                      Livraison : {store.deliveryFee.toLocaleString()} FCFA
                    </span>
                    <span className="text-gray-400">
                      Min. {store.minOrderAmount.toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-3 w-full bg-[#1a5c38] group-hover:bg-[#144a2d] text-white text-sm font-bold py-2.5 rounded-xl text-center transition-colors">
                    Voir le catalogue
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
