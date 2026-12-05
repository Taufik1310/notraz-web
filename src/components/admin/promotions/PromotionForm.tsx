import {
  AdminField,
  AdminInput,
  AdminTextarea,
  AdminImagePreview,
  AdminFormSection,
  AdminFormActions,
  AdminButton,
} from "@/components/admin";

import type { PromotionFormState } from "./types";

type Props = {
  form: PromotionFormState;
  editId: number | null;
  saving: boolean;
  onChange: <K extends keyof PromotionFormState>(
    key: K,
    value: PromotionFormState[K]
  ) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
};

export default function PromotionForm({
  form,
  editId,
  saving,
  onChange,
  onSubmit,
  onCancel,
}: Props) {
  const isEditing = editId !== null;

  return (
    <section id="promotion-editor" className="scroll-mt-6 space-y-5">
      <div className="flex items-end justify-between border-b border-black pb-3">
        <div>
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-black/45">
            {isEditing ? "Campaign Modification" : "New Entry"}
          </p>

          <h2 className="text-xl font-black uppercase tracking-[-0.04em]">
            {isEditing ? "Edit Campaign" : "Create Campaign"}
          </h2>
        </div>

        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="text-[10px] font-bold uppercase tracking-[0.15em] underline underline-offset-4 disabled:opacity-40"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          <AdminFormSection
            title="Campaign Information"
            description="Informasi utama yang akan digunakan pada materi promosi."
          >
            <AdminField label="Campaign Title" required>
              <AdminInput
                required
                maxLength={150}
                placeholder="ENTER CAMPAIGN TITLE"
                value={form.title}
                onChange={(event) =>
                  onChange("title", event.target.value)
                }
              />
            </AdminField>

            <AdminField label="Description">
              <AdminTextarea
                rows={4}
                placeholder="WRITE A SHORT DESCRIPTION..."
                value={form.description}
                onChange={(event) =>
                  onChange("description", event.target.value)
                }
              />
            </AdminField>

            <AdminField label="Banner Image URL">
              <AdminInput
                type="url"
                placeholder="HTTPS://..."
                value={form.image_url}
                onChange={(event) =>
                  onChange("image_url", event.target.value)
                }
              />
            </AdminField>

            <AdminField label="Destination URL">
              <AdminInput
                type="url"
                placeholder="HTTPS://..."
                value={form.link_url}
                onChange={(event) =>
                  onChange("link_url", event.target.value)
                }
              />
            </AdminField>
          </AdminFormSection>

          <AdminFormSection
            title="Publication Settings"
            description="Atur periode tayang dan status kampanye."
          >
            <AdminField label="Banner Preview">
              <AdminImagePreview
                src={form.image_url}
                alt="Campaign banner preview"
                aspect="video"
              />
            </AdminField>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <AdminField label="Start Date">
                <AdminInput
                  type="date"
                  value={form.starts_at}
                  onChange={(event) =>
                    onChange("starts_at", event.target.value)
                  }
                />
              </AdminField>

              <AdminField label="End Date">
                <AdminInput
                  type="date"
                  min={form.starts_at || undefined}
                  value={form.ends_at}
                  onChange={(event) =>
                    onChange("ends_at", event.target.value)
                  }
                />
              </AdminField>
            </div>

            <label className="flex min-h-14 items-center justify-between border-y border-black/15 py-3">
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.15em]">
                  Campaign Status
                </span>

                <span className="mt-1 block text-xs text-black/45">
                  {form.is_active
                    ? "Campaign is active"
                    : "Campaign is inactive"}
                </span>
              </span>

              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(event) =>
                  onChange("is_active", event.target.checked)
                }
                className="h-5 w-5 accent-black"
              />
            </label>
          </AdminFormSection>
        </div>

        <AdminFormActions>
          {isEditing && (
            <AdminButton
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={saving}
            >
              Cancel
            </AdminButton>
          )}

          <AdminButton type="submit" loading={saving}>
            {isEditing
              ? "Update Campaign →"
              : "Publish Campaign →"}
          </AdminButton>
        </AdminFormActions>
      </form>
    </section>
  );
}