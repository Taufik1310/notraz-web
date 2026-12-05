
import { AdminButton } from "@/components/admin";
import AdminImagePreview from "@/components/admin/molecules/AdminImagePreview";
import type { ProductImage } from "./types";

type Props = {
  images: ProductImage[];
  files: FileList | null;
  removingImage: number | null;
  onFilesChange: (files: FileList | null) => void;
  onRemove: (id: number) => Promise<void>;
};

export default function ProductImages({
  images,
  files,
  removingImage,
  onFilesChange,
  onRemove,
}: Props) {
  return (
    <section className="space-y-4 border-b border-ink/15 pb-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-steel">
          05 / Media
        </p>
        <h2 className="mt-1 text-lg font-bold uppercase">
          Gambar Produk
        </h2>
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((image) => (
            <div key={image.id} className="space-y-2">
              <AdminImagePreview
                src={image.url}
                alt="Gambar produk"
                aspect="square"
              />

              <AdminButton
                type="button"
                variant="danger"
                loading={removingImage === image.id}
                disabled={removingImage !== null}
                onClick={() => void onRemove(image.id)}
              >
                Hapus
              </AdminButton>
            </div>
          ))}
        </div>
      )}

      <label className="block border border-dashed border-steel/40 p-5 text-center">
        <span className="block text-sm font-bold uppercase">
          Pilih gambar
        </span>
        <span className="mt-1 block text-xs text-steel">
          Pilih satu atau beberapa gambar produk
        </span>

        <input
          type="file"
          accept="image/*"
          multiple
          className="mt-4 block w-full text-sm"
          onChange={(e) => onFilesChange(e.target.files)}
        />
      </label>

      {files && files.length > 0 && (
        <p className="text-xs text-steel">
          {files.length} gambar baru dipilih
        </p>
      )}
    </section>
  );
}
