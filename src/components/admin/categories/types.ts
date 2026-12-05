import type { Category } from "@/lib/api";

export type { Category };

export type CategoryFormState = {
  name: string;
};

export const blankCategoryForm: CategoryFormState = {
  name: "",
};