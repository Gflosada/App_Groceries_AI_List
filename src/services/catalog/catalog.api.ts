import { z } from "zod";

import { env } from "@/lib/env";
import {
  DEFAULT_CATALOG_API_BASE_URL,
  DEFAULT_CATALOG_PAGE_SIZE,
  OPEN_FOOD_FACTS_FIELDS,
  resolveCatalogCategoryFilter
} from "@/services/catalog/catalog.constants";
import { normalizeCatalogItem } from "@/services/catalog/catalog.mapper";
import type { CatalogApiAdapter, CatalogItem, CatalogSearchParams } from "@/services/catalog/catalog.types";

const openFoodFactsSearchResponseSchema = z.object({
  products: z.array(z.unknown()).catch([])
});

const openFoodFactsProductResponseSchema = z.object({
  product: z.unknown().nullable().optional()
});

function getCatalogBaseUrl() {
  return (env.catalogApiBaseUrl || DEFAULT_CATALOG_API_BASE_URL).replace(/\/+$/, "");
}

async function fetchCatalogJson<T>(path: string, searchParams: URLSearchParams): Promise<T> {
  const url = `${getCatalogBaseUrl()}${path}?${searchParams.toString()}`;
  const headers: Record<string, string> = {
    Accept: "application/json"
  };

  if (env.catalogApiKey) {
    headers.Authorization = `Bearer ${env.catalogApiKey}`;
  }

  const response = await fetch(url, { headers });

  if (!response.ok) {
    throw new Error(`Catalog request failed with status ${response.status}.`);
  }

  return response.json() as Promise<T>;
}

function buildOpenFoodFactsSearchParams(
  params?: CatalogSearchParams,
  options?: { popular?: boolean }
) {
  const searchParams = new URLSearchParams({
    action: "process",
    json: "1",
    search_simple: "1",
    search_terms: params?.query?.trim() ?? "",
    page: String(params?.page ?? 1),
    page_size: String(params?.pageSize ?? DEFAULT_CATALOG_PAGE_SIZE),
    fields: OPEN_FOOD_FACTS_FIELDS,
    sort_by: options?.popular ? "unique_scans_n" : "product_name"
  });

  const category = resolveCatalogCategoryFilter(params?.category);

  if (category) {
    searchParams.set("tagtype_0", "categories");
    searchParams.set("tag_contains_0", "contains");
    searchParams.set("tag_0", category);
  }

  return searchParams;
}

async function searchOpenFoodFacts(params?: CatalogSearchParams, options?: { popular?: boolean }) {
  const payload = await fetchCatalogJson<unknown>(
    "/cgi/search.pl",
    buildOpenFoodFactsSearchParams(params, options)
  );

  const parsed = openFoodFactsSearchResponseSchema.parse(payload);

  return parsed.products
    .map((product) => normalizeCatalogItem(product, "open_food_facts"))
    .filter((item): item is CatalogItem => Boolean(item));
}

const openFoodFactsAdapter: CatalogApiAdapter = {
  fetchPopularItems: (params) => searchOpenFoodFacts(params, { popular: true }),
  searchItems: (params) => searchOpenFoodFacts(params),
  async getItemById(id) {
    const searchParams = new URLSearchParams({
      fields: OPEN_FOOD_FACTS_FIELDS
    });

    const payload = await fetchCatalogJson<unknown>(
      `/api/v2/product/${encodeURIComponent(id)}.json`,
      searchParams
    );
    const parsed = openFoodFactsProductResponseSchema.parse(payload);
    const item = normalizeCatalogItem(parsed.product, "open_food_facts");

    if (!item) {
      throw new Error("Catalog product not found.");
    }

    return item;
  }
};

function getCatalogAdapter() {
  switch (env.catalogProvider) {
    case "open_food_facts":
      return openFoodFactsAdapter;
    default:
      throw new Error("Catalog API is not configured. Set EXPO_PUBLIC_CATALOG_PROVIDER to enable it.");
  }
}

export function fetchPopularCatalogItems(params?: Omit<CatalogSearchParams, "query">) {
  return getCatalogAdapter().fetchPopularItems(params);
}

export function searchCatalogItems(params: CatalogSearchParams) {
  return getCatalogAdapter().searchItems(params);
}

export function fetchCatalogItemById(id: string) {
  return getCatalogAdapter().getItemById(id);
}
