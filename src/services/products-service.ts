import type { Category, Product } from "@/types/domain";
import { env, isCatalogApiEnabled, isSupabaseConfigured } from "@/lib/env";
import { getSupabase } from "@/lib/supabase";
import { sampleCategories, sampleProducts } from "@/features/products/sample-catalog";
import { CATALOG_SOURCE_LABELS, resolveInternalCategoryId } from "@/services/catalog/catalog.constants";
import {
  fetchCatalogItemById,
  fetchPopularCatalogItems,
  searchCatalogItems
} from "@/services/catalog/catalog.api";
import type { CatalogItem } from "@/services/catalog/catalog.types";

const useLocalSeed = env.useLocalSeed;
const CATALOG_PAGE_SIZE = 100;
const DEFAULT_API_PRODUCT_LIMIT = 1000;

type ListProductsParams = {
  categoryId?: string;
  query?: string;
  limit?: number;
};

function filterSampleProducts(params?: {
  categoryId?: string;
  query?: string;
}) {
  return sampleProducts.filter((product) => {
    const matchesCategory = !params?.categoryId || product.categoryId === params.categoryId;
    const normalizedQuery = params?.query?.trim().toLowerCase();
    const matchesSearch =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery));

    return matchesCategory && matchesSearch;
  });
}

function mapProduct(row: {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string;
  unit: string;
  serving_size: string;
  calories: number;
  protein_grams: number | null;
  image_url: string | null;
  tags: string[];
  nutrition: unknown;
  in_stock: boolean;
}): Product {
  return {
    id: row.id,
    categoryId: row.category_id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    unit: row.unit,
    servingSize: row.serving_size,
    calories: row.calories,
    proteinGrams: row.protein_grams,
    imageUrl: row.image_url,
    tags: row.tags ?? [],
    nutrition: typeof row.nutrition === "object" && row.nutrition ? row.nutrition as Record<string, string | number> : null,
    inStock: row.in_stock,
    source: "supabase"
  };
}

function mapCategory(row: {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
  sort_order: number;
}): Category {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    imageUrl: row.image_url,
    sortOrder: row.sort_order
  };
}

function slugifyName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mapCatalogItem(item: CatalogItem, categoryId?: string): Product {
  const resolvedCategoryId = categoryId ?? resolveInternalCategoryId(item.category) ?? "catalog";
  const sourceLabel =
    CATALOG_SOURCE_LABELS[item.source as keyof typeof CATALOG_SOURCE_LABELS] ?? item.source;
  const tagSet = new Set<string>(item.tags ?? []);

  if (item.brand) {
    tagSet.add(item.brand);
  }

  if (item.category) {
    tagSet.add(item.category);
  }

  const nutrition: Record<string, string | number> = {};

  if (item.calories !== null) {
    nutrition.calories = item.calories;
  }

  if (item.proteinGrams !== null && item.proteinGrams !== undefined) {
    nutrition.proteinGrams = item.proteinGrams;
  }

  return {
    id: item.externalId ?? item.id,
    categoryId: resolvedCategoryId,
    name: item.name,
    slug: slugifyName(item.name),
    description:
      item.description ??
      (item.brand
        ? `${item.brand} product sourced from ${sourceLabel}.`
        : `Sourced from ${sourceLabel}.`),
    unit: item.quantity ?? item.brand ?? "Grocery item",
    servingSize: item.servingSize ?? null,
    calories: item.calories,
    proteinGrams: item.proteinGrams ?? null,
    brand: item.brand ?? null,
    categoryLabel: item.category ?? null,
    imageUrl: item.imageUrl,
    tags: Array.from(tagSet),
    nutrition: Object.keys(nutrition).length > 0 ? nutrition : null,
    inStock: true,
    source: item.source
  };
}

function mergeProducts(primary: Product[], fallback: Product[], limit = DEFAULT_API_PRODUCT_LIMIT) {
  const productsById = new Map<string, Product>();

  for (const product of [...primary, ...fallback]) {
    if (!productsById.has(product.id)) {
      productsById.set(product.id, product);
    }

    if (productsById.size >= limit) {
      break;
    }
  }

  return Array.from(productsById.values());
}

async function fetchCatalogProducts(
  fetchPage: (page: number, pageSize: number) => Promise<CatalogItem[]>,
  options?: { categoryId?: string; limit?: number }
) {
  const targetLimit = Math.max(1, options?.limit ?? DEFAULT_API_PRODUCT_LIMIT);
  const mappedProducts: Product[] = [];
  const seenProductIds = new Set<string>();
  let page = 1;

  while (mappedProducts.length < targetLimit) {
    const remaining = targetLimit - mappedProducts.length;
    const items = await fetchPage(page, Math.min(CATALOG_PAGE_SIZE, remaining));

    if (items.length === 0) {
      break;
    }

    let addedOnPage = 0;

    for (const item of items) {
      const product = mapCatalogItem(item, options?.categoryId);

      if (seenProductIds.has(product.id)) {
        continue;
      }

      seenProductIds.add(product.id);
      mappedProducts.push(product);
      addedOnPage += 1;

      if (mappedProducts.length >= targetLimit) {
        break;
      }
    }

    if (items.length < Math.min(CATALOG_PAGE_SIZE, remaining) || addedOnPage === 0) {
      break;
    }

    page += 1;
  }

  return mappedProducts;
}

function createCatalogFetchOptions(limit: number, categoryId?: string) {
  return categoryId ? { categoryId, limit } : { limit };
}

async function listCommonCatalogProducts(limit = DEFAULT_API_PRODUCT_LIMIT) {
  const categoryIds = sampleCategories.map((category) => category.id);
  const perCategoryLimit = Math.max(1, Math.ceil(limit / categoryIds.length));
  const requests = categoryIds.map((categoryId) =>
    fetchCatalogProducts(
      (page, pageSize) =>
        fetchPopularCatalogItems({
          category: categoryId,
          page,
          pageSize
        }),
      {
        categoryId,
        limit: perCategoryLimit
      }
    )
  );
  const results = await Promise.allSettled(requests);
  const commonProducts: Product[] = [];

  results.forEach((result) => {
    if (result.status !== "fulfilled") {
      return;
    }

    commonProducts.push(...result.value);
  });

  return mergeProducts(commonProducts, sampleProducts, limit);
}

export async function listCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured || useLocalSeed) {
    return sampleCategories;
  }

  try {
    const { data, error } = await getSupabase()
      .from("categories")
      .select("id,name,slug,image_url,sort_order")
      .order("sort_order", { ascending: true });

    if (error) throw error;
    return (data ?? []).map(mapCategory);
  } catch {
    return sampleCategories;
  }
}

export async function listProducts(params?: ListProductsParams): Promise<Product[]> {
  if (useLocalSeed) {
    return filterSampleProducts(params);
  }

  if (isCatalogApiEnabled) {
    const normalizedQuery = params?.query?.trim();
    const limit = Math.max(1, params?.limit ?? DEFAULT_API_PRODUCT_LIMIT);

    try {
      if (!params?.categoryId && !normalizedQuery) {
        return listCommonCatalogProducts(limit);
      }

      return params?.query?.trim()
        ? fetchCatalogProducts(
            (page, pageSize) =>
              searchCatalogItems({
                query: params.query,
                category: params.categoryId,
                page,
                pageSize
              }),
            createCatalogFetchOptions(limit, params?.categoryId)
          )
        : fetchCatalogProducts(
            (page, pageSize) =>
              fetchPopularCatalogItems({
                category: params?.categoryId,
                page,
                pageSize
              }),
            createCatalogFetchOptions(limit, params?.categoryId)
          );
    } catch {
      return filterSampleProducts(params);
    }
  }

  if (!isSupabaseConfigured) {
    return filterSampleProducts(params);
  }

  let query = getSupabase()
    .from("products")
    .select("id,category_id,name,slug,description,unit,serving_size,calories,protein_grams,image_url,tags,nutrition,in_stock")
    .eq("in_stock", true)
    .order("name", { ascending: true });

  if (params?.categoryId) {
    query = query.eq("category_id", params.categoryId);
  }

  if (params?.query) {
    query = query.ilike("name", `%${params.query}%`);
  }

  try {
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map(mapProduct);
  } catch {
    return filterSampleProducts(params);
  }
}

export async function getProduct(productId: string): Promise<Product> {
  if (useLocalSeed) {
    const product = sampleProducts.find((item) => item.id === productId);
    if (!product) throw new Error("Product not found.");
    return product;
  }

  if (isCatalogApiEnabled) {
    const featuredProduct = sampleProducts.find((item) => item.id === productId);
    if (featuredProduct) {
      return featuredProduct;
    }

    try {
      const item = await fetchCatalogItemById(productId);
      return mapCatalogItem(item);
    } catch {
      const fallback = sampleProducts.find((item) => item.id === productId);
      if (fallback) return fallback;
      throw new Error("Product not found.");
    }
  }

  if (!isSupabaseConfigured) {
    const product = sampleProducts.find((item) => item.id === productId);
    if (!product) throw new Error("Product not found.");
    return product;
  }

  try {
    const { data, error } = await getSupabase()
      .from("products")
      .select("id,category_id,name,slug,description,unit,serving_size,calories,protein_grams,image_url,tags,nutrition,in_stock")
      .eq("id", productId)
      .single();

    if (error) throw error;
    return mapProduct(data);
  } catch {
    const product = sampleProducts.find((item) => item.id === productId);
    if (!product) throw new Error("Product not found.");
    return product;
  }
}
