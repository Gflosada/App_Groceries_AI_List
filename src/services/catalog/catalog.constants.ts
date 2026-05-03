import type { CatalogProvider } from "@/services/catalog/catalog.types";

export const DEFAULT_CATALOG_PROVIDER: CatalogProvider = "open_food_facts";
export const DEFAULT_CATALOG_API_BASE_URL = "https://world.openfoodfacts.org";
export const DEFAULT_CATALOG_PAGE_SIZE = 16;

export const CATALOG_SOURCE_LABELS = {
  open_food_facts: "Open Food Facts"
} as const;

export const OPEN_FOOD_FACTS_FIELDS = [
  "code",
  "product_name",
  "generic_name",
  "brands",
  "categories",
  "categories_tags",
  "quantity",
  "serving_size",
  "image_url",
  "image_front_url",
  "image_small_url",
  "nutriments"
].join(",");

export const CATALOG_CATEGORY_FILTERS: Record<string, string> = {
  fruits: "fruits",
  vegetables: "vegetables",
  dairy: "dairies",
  bakery: "breads",
  "meat-seafood": "seafoods",
  snacks: "snacks"
};

export function resolveCatalogCategoryFilter(categoryId?: string | null) {
  if (!categoryId) return null;
  return (
    CATALOG_CATEGORY_FILTERS[categoryId] ??
    categoryId
      .replace(/-/g, " ")
      .trim()
  );
}

export function resolveInternalCategoryId(category?: string | null) {
  if (!category) return null;

  const normalized = category.toLowerCase();

  return (
    Object.entries(CATALOG_CATEGORY_FILTERS).find(([, value]) => normalized.includes(value))?.[0] ??
    null
  );
}
