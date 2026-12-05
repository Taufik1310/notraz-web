import type { FormEvent } from "react";
import {
  AdminButton,
  AdminField,
  AdminInput,
} from "@/components/admin";

type Props = {
  name: string;
  saving: boolean;
  onNameChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function CategoryForm({
  name,
  saving,
  onNameChange,
  onSubmit,
}: Props) {
  return (
    <section className="space-y-5 border border-black/15 bg-white p-4 sm:p-6">
      <div className="border-b border-black pb-3">
        <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-black/45">
          Catalog / New Entry
        </p>

        <h2 className="text-xl font-black uppercase tracking-[-0.04em]">
          Add Category
        </h2>

        <p className="mt-1 text-xs text-black/50">
          Buat kategori baru untuk mengorganisasi produk NOTRAZ.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-4 sm:flex-row sm:items-end"
      >
        <div className="min-w-0 flex-1">
          <AdminField label="Category Name" required>
            <AdminInput
              required
              maxLength={100}
              placeholder="ENTER CATEGORY NAME"
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
            />
          </AdminField>
        </div>

        <AdminButton
          type="submit"
          loading={saving}
          disabled={!name.trim()}
        >
          + Add Category
        </AdminButton>
      </form>
    </section>
  );
}