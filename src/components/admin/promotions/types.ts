export type Promo = {
  id: number;
  title: string;
  description: string | null;
  image_url: string | null;
  link_url: string | null;
  starts_at: string | null;
  ends_at: string | null;
  is_active: boolean;
};

export const blankPromotionForm = {
  title: "",
  description: "",
  image_url: "",
  link_url: "",
  starts_at: "",
  ends_at: "",
  is_active: true,
};

export type PromotionFormState = typeof blankPromotionForm;