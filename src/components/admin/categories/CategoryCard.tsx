"use client";

import { useState } from "react";
import type { Category } from "@/lib/api";
import { AdminBadge, AdminButton, AdminInput } from "@/components/admin";

type Props = {
  category: Category;
  busy: boolean;
  onSave: (category: Category, name: string) => void;
  onToggle: (category: Category) => void;
  onDelete: (category: Category) => void;
};

export default function CategoryCard({
  category,
  busy,
  onSave,
  onToggle,
  onDelete,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(category.name);

  function cancelEdit() {
    setName(category.name);
    setEditing(false);
  }

  function save() {
    const trimmed = name.trim();

    if (!trimmed) return;

    onSave(category, trimmed);
    setEditing(false);
  }

  return (
    <article className="border-b border-black/15 bg-white px-4 py-4 transition-colors hover:bg-[#F7F7F5] sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          {editing ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="min-w-0 flex-1">
                <AdminInput
                  autoFocus
                  maxLength={100}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      save();
                    }

                    if (event.key === "Escape") {
                      cancelEdit();
                    }
                  }}
                  aria-label="Nama kategori"
                />
              </div>

              <div className="flex gap-2">
                <AdminButton
                  type="button"
                  disabled={busy || !name.trim()}
                  onClick={save}
                >
                  Save
                </AdminButton>

                <AdminButton
                  type="button"
                  variant="secondary"
                  disabled={busy}
                  onClick={cancelEdit}
                >
                  Cancel
                </AdminButton>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="wrap-break-word text-sm font-black uppercase tracking-tight">
                  {category.name}
                </h3>

                <AdminBadge
                  status={category.is_active ? "active" : "inactive"}
                >
                  {category.is_active ? "Aktif" : "Nonaktif"}
                </AdminBadge>
              </div>

              <p className="mt-1 text-[11px] text-black/45">
                {(category.products_count ?? 0).toLocaleString("id-ID")} produk
              </p>
            </>
          )}
        </div>

        {!editing && (
          <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
            <AdminButton
              type="button"
              variant="secondary"
              disabled={busy}
              onClick={() => setEditing(true)}
            >
              Edit
            </AdminButton>

            <AdminButton
              type="button"
              variant="secondary"
              disabled={busy}
              loading={busy}
              onClick={() => onToggle(category)}
            >
              {category.is_active ? "Nonaktifkan" : "Aktifkan"}
            </AdminButton>

            <AdminButton
              type="button"
              variant="danger"
              disabled={busy}
              onClick={() => onDelete(category)}
            >
              Hapus
            </AdminButton>
          </div>
        )}
      </div>
    </article>
  );
}