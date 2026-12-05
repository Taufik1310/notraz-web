
import type {
  Category as ApiCategory,
  Product as ApiProduct,
} from "@/lib/api";

// ========================================
// API TYPES
// ========================================

export type Product = ApiProduct;
export type Category = ApiCategory;

// ========================================
// VARIANT
// ========================================

export type VariantForm = {
  id?: number;
  color: string;
  size: string;
  stock: number;
};

// ========================================
// PRODUCT IMAGE
// ========================================

export type ProductImage = ApiProduct["images"][number];

// ========================================
// PRODUCT FORM STATE
// ========================================

export type ProductFormState = {
  name: string;
  category_id: string;
  price: number;
  description: string;
  care_info: string;
  shopee_url: string;
  stock: number;
  is_featured: boolean;
  is_active: boolean;
  is_coming_soon: boolean;
  drop_date: string;
};

// ========================================
// DEFAULT FORM
// ========================================

export const emptyProductForm: ProductFormState = {
  name: "",
  category_id: "",
  price: 0,
  description: "",
  care_info: "",
  shopee_url: "",
  stock: 0,
  is_featured: false,
  is_active: true,
  is_coming_soon: false,
  drop_date: "",
};

// ========================================
// PRODUCT FORM PROPS
// ========================================

export type ProductFormProps = {
  id?: string;
};

export type ProductFormDataProps = {
  form: ProductFormState;
  categories: Category[];
  onChange: (
    key: keyof ProductFormState,
    value: string | number | boolean
  ) => void;
};

// ========================================
// PRODUCT DELETE
// ========================================

export type ProductDeleteTarget = Pick<
  Product,
  "id" | "name"
>;
