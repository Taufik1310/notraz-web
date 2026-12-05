"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";

import {
  AdminError,
  AdminPageHeading,
} from "@/components/admin";

import {
  ProductStats,
  ProductFilters,
  ProductList,
  ProductEmptyState,
  ProductDeleteDialog,
  getProductError,
} from "@/components/admin/products";

import type {
  Product,
  ProductDeleteTarget,
} from "@/components/admin/products";

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [retryKey, setRetryKey] = useState(0);
  const [deleteTarget, setDeleteTarget] =
    useState<ProductDeleteTarget | null>(null);

  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    adminFetch<{ data: Product[] }>(
      `/products?search=${encodeURIComponent(search)}`
    )
      .then((result) => {
        if (!cancelled) {
          setItems(result.data);
          setError("");
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(getProductError(err));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [search, retryKey]);

  async function removeProduct() {
    if (!deleteTarget || deleting) return;

    setDeleting(true);
    setError("");

    try {
      await adminFetch<void>(`/products/${deleteTarget.id}`, {
        method: "DELETE",
      });

      setDeleteTarget(null);
      setRetryKey((current: number) => current + 1);
    } catch (err) {
      setError(getProductError(err));
    } finally {
      setDeleting(false);
    }
  }

  function retry() {
    setError("");
    setLoading(true);
    setRetryKey((current: number) => current + 1);
  }

  return (
    <main className="mx-auto w-full max-w-360 space-y-7 pb-10 text-[#171717] sm:space-y-8">
      <AdminPageHeading
        eyebrow="NOTRAZ / CATALOG"
        title="Products."
        description="Kelola katalog, harga, stok, dan status produk."
        action={
          <Link
            href="/admin/products/new"
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#171717] px-5 text-xs font-bold text-white transition hover:bg-black/75"
          >
            <span className="text-base leading-none">+</span>
            Tambah Produk
          </Link>
        }
      />

      <ProductStats products={items} />

      <section className="overflow-hidden border border-black/10 bg-white">
        <ProductFilters
          search={search}
          onSearchChange={setSearch}
        />

        {error && (
          <div className="p-4">
            <AdminError
              message={error}
              onRetry={retry}
            />
          </div>
        )}

        <div className="p-4 sm:p-5">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="h-20 animate-pulse bg-neutral-100"
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <ProductEmptyState search={search} />
          ) : (
            <ProductList
              products={items}
              deletingId={deleting ? deleteTarget?.id ?? null : null}
              onDelete={(product) => setDeleteTarget(product)}
            />
          )}
        </div>

        {!loading && items.length > 0 && (
          <div className="border-t border-black/10 px-5 py-4">
            <p className="text-[10px] text-black/45">
              Menampilkan {items.length} produk dari hasil permintaan ini.
            </p>
          </div>
        )}
      </section>

      <ProductDeleteDialog
        product={deleteTarget}
        loading={deleting}
        onCancel={() => {
          if (!deleting) setDeleteTarget(null);
        }}
        onConfirm={() => void removeProduct()}
      />
    </main>
  );
}