
const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL belum dikonfigurasi.");
}

export const API = API_URL;

export type Variant = {
  id: number;
  color: string | null;
  size: string | null;
  stock: number;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  is_active?: boolean;
  products_count?: number;
  covers?: string[];
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  care_info: string | null;
  price: number;
  stock: number;
  shopee_url: string | null;
  is_featured: boolean;
  is_active: boolean;
  total_stock: number;
  stock_status: "in_stock" | "low_stock" | "sold_out";
  category: { id: number; name: string; slug: string } | null;
  images: { id: number; url: string }[];
  variants: Variant[];
  created_at: string;
  is_coming_soon: boolean;
  drop_date: string | null;
};

export type Promotion = {
  id: number;
  title: string;
  description: string | null;
  image_url: string | null;
  link_url: string | null;
};

export type Paginated<T> = {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    total: number;
  };
};

export type ComingSoonItem = {
  id: number;
  name: string;
  slug: string;
  drop_date: string | null;
  images: { id: number; url: string }[];
};

async function get<T>(path: string): Promise<T | null> {
  let res: Response;

  try {
    res = await fetch(`${API}${path.startsWith("/") ? path : `/${path}`}`, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });
  } catch {
    throw new Error("Tidak dapat terhubung ke server. Periksa koneksi atau server API.");
  }

  if (res.status === 404) return null;

  if (!res.ok) {
    throw new Error(`Gagal mengambil data (${res.status}).`);
  }

  return res.json() as Promise<T>;
}

export const getProducts = async (qs = "") =>
  (await get<Paginated<Product>>(`/products${qs}`))!;

export const getProduct = async (slug: string) =>
  (await get<{ data: Product }>(`/products/${slug}`))?.data ?? null;

export const getCategories = async () =>
  (await get<Category[]>("/categories"))!;

export const getPromotions = async () =>
  (await get<Promotion[]>("/promotions"))!;

export const getComingSoon = async () =>
  (await get<{ data: ComingSoonItem[] }>("/coming-soon"))?.data ?? [];

export const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
