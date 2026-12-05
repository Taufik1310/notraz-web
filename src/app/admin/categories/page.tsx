"use client";

import {
  type FormEvent,
  useCallback,
  useEffect,
  useState,
} from "react";

import { adminFetch } from "@/lib/admin";
import type { Category } from "@/lib/api";

import {
  AdminPageHeading,
  AdminError,
} from "@/components/admin";

import {
  CategoryStats,
  CategoryForm,
  CategoryList,
  CategoryDeleteDialog,
} from "@/components/admin/categories";

export default function CategoriesPage() {
  const [items, setItems] = useState<Category[]>([]);
  const [name, setName] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const result = await adminFetch<Category[]>("/categories");
      setItems(result);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat kategori."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    adminFetch<Category[]>("/categories")
      .then((result) => {
        if (!cancelled) {
          setItems(result);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Gagal memuat kategori."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) return;

    setSaving(true);
    setError("");

    try {
      await adminFetch<Category>("/categories", {
        method: "POST",
        body: JSON.stringify({
          name: trimmedName,
          is_active: true,
        }),
      });

      setName("");
      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal menambahkan kategori."
      );
    } finally {
      setSaving(false);
    }
  }

  async function saveEdit(category: Category, newName: string) {
    setBusyId(category.id);
    setError("");

    try {
      await adminFetch<Category>(`/categories/${category.id}`, {
        method: "PUT",
        body: JSON.stringify({
          name: newName,
          description: category.description,
          is_active: category.is_active,
        }),
      });

      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal mengubah kategori."
      );
    } finally {
      setBusyId(null);
    }
  }

  async function toggleStatus(category: Category) {
    setBusyId(category.id);
    setError("");

    try {
      await adminFetch<Category>(`/categories/${category.id}`, {
        method: "PUT",
        body: JSON.stringify({
          name: category.name,
          description: category.description,
          is_active: !category.is_active,
        }),
      });

      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal mengubah status kategori."
      );
    } finally {
      setBusyId(null);
    }
  }

  async function remove() {
    if (!deleteTarget) return;

    const id = deleteTarget.id;

    setBusyId(id);
    setError("");

    try {
      await adminFetch<void>(`/categories/${id}`, {
        method: "DELETE",
      });

      setDeleteTarget(null);
      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal menghapus kategori."
      );
    } finally {
      setBusyId(null);
    }
  }

  const activeCount = items.filter(
    (item: Category) => item.is_active
  ).length;

  const totalProducts = items.reduce(
    (total: number, item: Category) =>
      total + (item.products_count ?? 0),
    0
  );

  return (
    <main className="mx-auto max-w-7xl space-y-9 pb-16 text-black">
      <AdminPageHeading
        eyebrow="NOTRAZ / CATALOG MANAGEMENT"
        title="Categories."
        description="Organize products and manage the categories across the NOTRAZ storefront."
      />

      <CategoryStats
        total={items.length}
        active={activeCount}
        products={totalProducts}
      />

      {error && (
        <AdminError
          message={error}
          onRetry={() => void load()}
        />
      )}

      <CategoryForm
        name={name}
        saving={saving}
        onNameChange={setName}
        onSubmit={add}
      />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="text-[10px] font-bold uppercase tracking-[0.15em] underline underline-offset-4 disabled:opacity-40"
        >
          {loading ? "Loading..." : "Refresh ↻"}
        </button>
      </div>

      <CategoryList
        items={items}
        loading={loading}
        busyId={busyId}
        onSave={(category, newName) =>
          void saveEdit(category, newName)
        }
        onToggle={(category) => void toggleStatus(category)}
        onDelete={setDeleteTarget}
      />

      <footer className="flex justify-between border-t border-black pt-3 text-[9px] font-bold uppercase tracking-[0.2em] text-black/35">
        <span>NOTRAZ Admin Studio</span>
        <span>Catalog Management</span>
      </footer>

      <CategoryDeleteDialog
        target={deleteTarget}
        loading={busyId === deleteTarget?.id}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void remove()}
      />
    </main>
  );
}