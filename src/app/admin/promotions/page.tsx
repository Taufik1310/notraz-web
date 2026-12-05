"use client";

import {
  type FormEvent,
  useCallback,
  useEffect,
  useState,
} from "react";

import { adminFetch } from "@/lib/admin";

import {
  AdminPageHeading,
  AdminLoading,
  AdminError,
  AdminEmptyState,
} from "@/components/admin";

import {
  PromotionStats,
  PromotionForm,
  PromotionCard,
  PromotionTable,
  PromotionDeleteDialog,
  blankPromotionForm,
  dateInputValue,
  getErrorMessage,
} from "@/components/admin/promotions";

import type {
  Promo,
  PromotionFormState,
} from "@/components/admin/promotions";

export default function PromotionsPage() {
  const [items, setItems] = useState<Promo[]>([]);
  const [form, setForm] = useState<PromotionFormState>({
    ...blankPromotionForm,
  });

  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Promo | null>(null);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const result = await adminFetch<Promo[]>("/promotions");
      setItems(result);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err, "Gagal memuat promosi."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    adminFetch<Promo[]>("/promotions")
      .then((result) => {
        if (!cancelled) {
          setItems(result);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err, "Gagal memuat promosi."));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function updateField<K extends keyof PromotionFormState>(
    key: K,
    value: PromotionFormState[K]
  ) {
    setForm((current: PromotionFormState) => ({
      ...current,
      [key]: value,
    }));
  }

  function reset() {
    setEditId(null);
    setForm({ ...blankPromotionForm });
    setError("");
  }

  function edit(promo: Promo) {
    setEditId(promo.id);

    setForm({
      title: promo.title,
      description: promo.description ?? "",
      image_url: promo.image_url ?? "",
      link_url: promo.link_url ?? "",
      starts_at: dateInputValue(promo.starts_at),
      ends_at: dateInputValue(promo.ends_at),
      is_active: promo.is_active,
    });

    document.getElementById("promotion-editor")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      form.ends_at &&
      form.starts_at &&
      form.ends_at < form.starts_at
    ) {
      setError("Tanggal selesai tidak boleh sebelum tanggal mulai.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim() || null,
        image_url: form.image_url.trim() || null,
        link_url: form.link_url.trim() || null,
        starts_at: form.starts_at || null,
        ends_at: form.ends_at
          ? `${form.ends_at} 23:59:59`
          : null,
        is_active: form.is_active,
      };

      await adminFetch<Promo>(
        editId ? `/promotions/${editId}` : "/promotions",
        {
          method: editId ? "PUT" : "POST",
          body: JSON.stringify(payload),
        }
      );

      reset();
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Gagal menyimpan promosi."));
    } finally {
      setSaving(false);
    }
  }

  async function toggle(promo: Promo) {
    setBusyId(promo.id);
    setError("");

    try {
      await adminFetch<Promo>(`/promotions/${promo.id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: promo.title,
          is_active: !promo.is_active,
        }),
      });

      await load();
    } catch (err) {
      setError(
        getErrorMessage(err, "Gagal mengubah status promosi.")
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
      await adminFetch<void>(`/promotions/${id}`, {
        method: "DELETE",
      });

      if (editId === id) reset();

      setDeleteTarget(null);
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Gagal menghapus promosi."));
    } finally {
      setBusyId(null);
    }
  }

  const activeCount = items.filter(
    (item: Promo) => item.is_active
  ).length;

  const inactiveCount = items.length - activeCount;

  return (
    <main className="mx-auto max-w-7xl space-y-9 pb-16 text-black">
      <AdminPageHeading
        eyebrow="NOTRAZ / CONTENT MANAGEMENT"
        title="Promotions."
        description="Manage campaigns, promotional banners, and destination links across the NOTRAZ storefront."
      />

      <PromotionStats
        total={items.length}
        active={activeCount}
        inactive={inactiveCount}
      />

      {error && (
        <AdminError
          message={error}
          onRetry={() => void load()}
        />
      )}

      <PromotionForm
        form={form}
        editId={editId}
        saving={saving}
        onChange={updateField}
        onSubmit={onSubmit}
        onCancel={reset}
      />

      <section className="space-y-5">
        <div className="flex items-end justify-between border-b border-black pb-3">
          <div>
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-black/45">
              Campaign Archive
            </p>

            <h2 className="text-xl font-black uppercase tracking-[-0.04em]">
              All Promotions
            </h2>
          </div>

          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            className="text-[10px] font-bold uppercase tracking-[0.15em] underline underline-offset-4 disabled:opacity-40"
          >
            {loading ? "Loading..." : "Refresh ↻"}
          </button>
        </div>

        {loading ? (
          <AdminLoading rows={4} />
        ) : items.length === 0 ? (
          <AdminEmptyState
            title="No Campaigns Yet"
            description="Your promotional entries will appear here once you create a campaign."
          />
        ) : (
          <>
            <div className="space-y-3 md:hidden">
              {items.map((promo, index) => (
                <PromotionCard
                  key={promo.id}
                  promo={promo}
                  index={index}
                  busy={busyId === promo.id}
                  onEdit={edit}
                  onToggle={(item: Promo) => void toggle(item)}
                  onDelete={setDeleteTarget}
                />
              ))}
            </div>

            <div className="hidden md:block">
              <PromotionTable
                items={items}
                busyId={busyId}
                onEdit={edit}
                onToggle={(item: Promo) => void toggle(item)}
                onDelete={setDeleteTarget}
              />
            </div>
          </>
        )}
      </section>

      <footer className="flex justify-between border-t border-black pt-3 text-[9px] font-bold uppercase tracking-[0.2em] text-black/35">
        <span>NOTRAZ Admin Studio</span>
        <span>Campaign Management</span>
      </footer>

      <PromotionDeleteDialog
        target={deleteTarget}
        loading={busyId === deleteTarget?.id}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void remove()}
      />
    </main>
  );
}