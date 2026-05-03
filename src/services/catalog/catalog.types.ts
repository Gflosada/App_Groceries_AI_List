export type CatalogProvider = "open_food_facts";

export type CatalogItem = {
  id: string;
  externalId?: string | null | undefined;
  name: string;
  imageUrl: string | null;
  calories: number | null;
  brand?: string | null | undefined;
  category?: string | null | undefined;
  description?: string | null | undefined;
  quantity?: string | null | undefined;
  servingSize?: string | null | undefined;
  proteinGrams?: number | null | undefined;
  tags?: string[] | undefined;
  source: string;
};

export type CatalogSearchParams = {
  query?: string | undefined;
  category?: string | null | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
};

export type CatalogApiAdapter = {
  fetchPopularItems: (params?: Omit<CatalogSearchParams, "query">) => Promise<CatalogItem[]>;
  searchItems: (params: CatalogSearchParams) => Promise<CatalogItem[]>;
  getItemById: (id: string) => Promise<CatalogItem>;
};
