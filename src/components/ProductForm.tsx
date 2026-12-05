
"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";
import type { Category, Product } from "@/lib/api";
import { AdminButton } from "@/components/admin";
import {
  ProductBasicInfo,
  ProductPricing,
  ProductDropSettings,
  ProductVariants,
  ProductImages,
  ProductVisibility,
  emptyProductForm,
} from "@/components/admin/products";
import type {
  ProductFormState,
  ProductImage,
  VariantForm,
} from "@/components/admin/products";

type Props = {
  id?: string;
};

export default function ProductForm({ id }: Props) {
  const router = useRouter();

  const [form, setForm] = useState<ProductFormState>(emptyProductForm);
  const [variants, setVariants] = useState<VariantForm[]>([]);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [files, setFiles] = useState<FileList | null>(null);

  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [removingImage, setRemovingImage] = useState<number | null>(null);
  const [error, setError] = useState("");

  function handleChange(
    key: keyof ProductFormState,
    value: string | number | boolean
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  useEffect(() => {
    let cancelled = false;

    async function loadForm() {
      try {
        const categoryRequest = adminFetch<Category[]>("/categories");

        if (!id) {
          const result = await categoryRequest;
          if (!cancelled) setCategories(result);
          return;
        }

        const [categoryResult, productResult] = await Promise.all([
          categoryRequest,
          adminFetch<{ data: Product }>(`/products/${id}`),
        ]);

        if (cancelled) return;

        const product = productResult.data;

        setCategories(categoryResult);
        setForm({
          name: product.name,
          category_id: String(product.category?.id ?? ""),
          price: product.price,
          description: product.description ?? "",
          care_info: product.care_info ?? "",
          shopee_url: product.shopee_url ?? "",
          stock: product.stock,
          is_featured: product.is_featured,
          is_active: product.is_active,
          is_coming_soon: product.is_coming_soon ?? false,
          drop_date: product.drop_date ?? "",
        });

        setVariants(
          product.variants.map((variant) => ({
            id: variant.id,
            color: variant.color ?? "",
            size: variant.size ?? "",
            stock: variant.stock,
          }))
        );

        setImages(product.images);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal memuat data produk."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadForm();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function removeImage(imageId: number) {
    setRemovingImage(imageId);
    setError("");

    try {
      await adminFetch<void>(`/images/${imageId}`, {
        method: "DELETE",
      });

      setImages((current) =>
        current.filter((image) => image.id !== imageId)
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal menghapus gambar."
      );
    } finally {
      setRemovingImage(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = {
        ...form,
        category_id: form.category_id || null,
        shopee_url: form.shopee_url || null,
        drop_date: form.drop_date || null,
        price: Number(form.price),
        stock: Number(form.stock),
        variants: variants.map((variant) => ({
          ...variant,
          color: variant.color || null,
          size: variant.size || null,
          stock: Number(variant.stock),
        })),
      };

      const saved = await adminFetch<{ data: Product }>(
        id ? `/products/${id}` : "/products",
        {
          method: id ? "PUT" : "POST",
          body: JSON.stringify(payload),
        }
      );

      if (files?.length) {
        const formData = new FormData();

        Array.from(files).forEach((file) => {
          formData.append("images[]", file);
        });

        await adminFetch<unknown>(
          `/products/${saved.data.id}/images`,
          {
            method: "POST",
            body: formData,
          }
        );
      }

      router.push("/admin/products");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal menyimpan produk."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-3xl space-y-4">
        <div className="h-8 w-48 animate-pulse bg-steel/15" />
        <div className="h-40 animate-pulse bg-steel/10" />
        <div className="h-40 animate-pulse bg-steel/10" />
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-8"
    >
      <header className="border-b-2 border-ink pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-steel">
          NOTRAZ / Product Management
        </p>
        <h1 className="mt-2 text-3xl font-black uppercase tracking-tight">
          {id ? "Edit Produk" : "Produk Baru"}
        </h1>
        <p className="mt-2 text-sm text-steel">
          Kelola informasi, stok, varian, dan publikasi produk.
        </p>
      </header>

      <ProductBasicInfo
        form={form}
        categories={categories}
        onChange={handleChange}
      />

      <ProductPricing
        form={form}
        onChange={handleChange}
        hasVariants={variants.length > 0}
      />

      <ProductDropSettings
        form={form}
        onChange={handleChange}
      />

      <ProductVariants
        variants={variants}
        onChange={setVariants}
      />

      <ProductImages
        images={images}
        files={files}
        removingImage={removingImage}
        onFilesChange={setFiles}
        onRemove={removeImage}
      />

      <ProductVisibility
        form={form}
        onChange={handleChange}
      />

      {error && (
        <p
          role="alert"
          className="border border-red-300 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-ink/15 pt-5 sm:flex-row sm:justify-between">
        <AdminButton
          type="button"
          variant="secondary"
          onClick={() => router.push("/admin/products")}
        >
          Batal
        </AdminButton>

        <AdminButton
          type="submit"
          loading={saving}
          disabled={saving || removingImage !== null}
        >
          {saving ? "Menyimpan..." : "Simpan Produk"}
        </AdminButton>
      </div>
    </form>
  );
}
