
// PRODUCT LIST
export { default as ProductStats } from "./ProductStats";
export { default as ProductFilters } from "./ProductFilters";
export {
  default as ProductList,
  ProductEmptyState,
} from "./ProductList";
export { default as ProductDeleteDialog } from "./ProductDeleteDialog";

// PRODUCT FORM
export { default as ProductBasicInfo } from "./ProductBasicInfo";
export { default as ProductPricing } from "./ProductPricing";
export { default as ProductDropSettings } from "./ProductDropSettings";
export { default as ProductVariants } from "./ProductVariants";
export { default as ProductImages } from "./ProductImages";
export { default as ProductVisibility } from "./ProductVisibility";

export type {
  Product,
  Category,
  ProductImage,
  ProductFormState,
  ProductDeleteTarget,
  VariantForm,
  ProductFormProps,
  ProductFormDataProps,
} from "./types";

export { emptyProductForm } from "./types";

// UTILITIES
export {
  formatProductNumber,
  getProductStockStatus,
  getProductError,
} from "./utils";
