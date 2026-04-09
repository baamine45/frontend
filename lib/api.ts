/**
 * Client API centralisé — Samba Market
 * Toutes les communications avec le backend passent par ce fichier.
 */

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

// ─── Token ────────────────────────────────────────────────────────────────────
function getToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("samba-auth");
    if (!raw) return null;
    return (JSON.parse(raw) as { state?: { token?: string } })?.state?.token ?? null;
  } catch {
    return null;
  }
}

// ─── Requête générique ────────────────────────────────────────────────────────
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers as Record<string, string> ?? {}),
    },
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Erreur serveur");
  return json as T;
}

// ─── Normalisation MongoDB (_id → id) ─────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function norm<T>(obj: any): T {
  if (!obj) return obj;
  if (obj._id) { obj.id = obj._id; delete obj._id; }
  return obj as T;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normArr<T>(arr: any[]): T[] {
  return arr.map((o) => norm<T>(o));
}

// ─── Types de réponse backend ─────────────────────────────────────────────────
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}
interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: { page: number; limit: number; total: number; pages: number };
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const auth = {
  async login(email: string, password: string) {
    const res = await request<ApiResponse<{ user: Record<string, unknown>; token: string; refreshToken: string }>>(
      "/auth/login",
      { method: "POST", body: JSON.stringify({ email, password }) }
    );
    return { user: norm(res.data.user), token: res.data.token };
  },

  async register(data: {
    firstName: string; lastName: string;
    email: string; phone: string; password: string;
  }) {
    const res = await request<ApiResponse<{ user: Record<string, unknown>; token: string }>>(
      "/auth/register",
      { method: "POST", body: JSON.stringify(data) }
    );
    return { user: norm(res.data.user), token: res.data.token };
  },

  async me() {
    const res = await request<ApiResponse<{ user: Record<string, unknown> }>>("/auth/me");
    return norm(res.data.user);
  },
};

// ─── Boutiques ────────────────────────────────────────────────────────────────
export const stores = {
  async list(params?: { search?: string; lat?: number; lng?: number; page?: number }) {
    const qs = new URLSearchParams();
    if (params?.search) qs.set("search", params.search);
    if (params?.lat)    qs.set("lat", String(params.lat));
    if (params?.lng)    qs.set("lng", String(params.lng));
    if (params?.page)   qs.set("page", String(params.page));
    const res = await request<PaginatedResponse<Record<string, unknown>>>(
      `/stores?${qs.toString()}`
    );
    return normArr(res.data);
  },

  async get(id: string) {
    const res = await request<ApiResponse<{ store: Record<string, unknown> }>>(`/stores/${id}`);
    return norm(res.data.store);
  },
};

// ─── Catégories ───────────────────────────────────────────────────────────────
export const categories = {
  async list(storeId: string) {
    const res = await request<PaginatedResponse<Record<string, unknown>>>(
      `/stores/${storeId}/categories`
    );
    return normArr(res.data);
  },
};

// ─── Produits ─────────────────────────────────────────────────────────────────
export const products = {
  async list(storeId: string, params?: { categoryId?: string; search?: string; page?: number }) {
    const qs = new URLSearchParams();
    if (params?.categoryId) qs.set("categoryId", params.categoryId);
    if (params?.search)     qs.set("search", params.search);
    if (params?.page)       qs.set("page", String(params.page));
    const res = await request<PaginatedResponse<Record<string, unknown>>>(
      `/stores/${storeId}/products?${qs.toString()}`
    );
    return normArr(res.data);
  },

  async get(storeId: string, productId: string) {
    const res = await request<ApiResponse<{ product: Record<string, unknown> }>>(
      `/stores/${storeId}/products/${productId}`
    );
    return norm(res.data.product);
  },
};

// ─── Commandes ────────────────────────────────────────────────────────────────
export const orders = {
  async create(payload: {
    storeId: string;
    items: { productId: string; quantity: number }[];
    paymentMethod: string;
    deliveryAddress: string;
    notes?: string;
  }) {
    const res = await request<ApiResponse<{ order: Record<string, unknown> }>>(
      "/orders",
      { method: "POST", body: JSON.stringify(payload) }
    );
    return norm(res.data.order);
  },

  async list(params?: { status?: string; page?: number }) {
    const qs = new URLSearchParams();
    if (params?.status) qs.set("orderStatus", params.status);
    if (params?.page)   qs.set("page", String(params.page));
    const res = await request<PaginatedResponse<Record<string, unknown>>>(
      `/orders?${qs.toString()}`
    );
    return normArr(res.data);
  },

  async get(id: string) {
    const res = await request<ApiResponse<{ order: Record<string, unknown> }>>(`/orders/${id}`);
    return norm(res.data.order);
  },
};

// ─── Paiements ────────────────────────────────────────────────────────────────
export const payments = {
  async initiateOrangeMoney(orderId: string, phone?: string) {
    const res = await request<ApiResponse<{ paymentUrl: string; reference: string }>>(
      "/payments/orange-money/initiate",
      { method: "POST", body: JSON.stringify({ orderId, phone }) }
    );
    return res.data;
  },

  async initiateWave(orderId: string) {
    const res = await request<ApiResponse<{ checkoutUrl: string; waveClientId: string }>>(
      "/payments/wave/initiate",
      { method: "POST", body: JSON.stringify({ orderId }) }
    );
    return res.data;
  },
};

// ─── Profil utilisateur ───────────────────────────────────────────────────────
export const users = {
  async getProfile() {
    const res = await request<ApiResponse<{ user: Record<string, unknown> }>>("/users/profile");
    return norm(res.data.user);
  },

  async updateProfile(data: Record<string, unknown>) {
    const res = await request<ApiResponse<{ user: Record<string, unknown> }>>(
      "/users/profile",
      { method: "PUT", body: JSON.stringify(data) }
    );
    return norm(res.data.user);
  },

  async changePassword(currentPassword: string, newPassword: string) {
    await request("/users/password", {
      method: "PUT",
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },
};

// ─── Export groupé (optionnel) ────────────────────────────────────────────────
const api = { auth, stores, categories, products, orders, payments, users };
export default api;
