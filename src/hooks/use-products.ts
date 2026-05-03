import { useQuery } from "@tanstack/react-query";

import { getProduct, listCategories, listProducts } from "@/services/products-service";

export const productQueryKeys = {
  all: ["products"] as const,
  lists: () => [...productQueryKeys.all, "list"] as const,
  list: (params?: { categoryId?: string; query?: string; limit?: number }) =>
    [...productQueryKeys.lists(), params ?? {}] as const,
  details: () => [...productQueryKeys.all, "detail"] as const,
  detail: (productId: string) => [...productQueryKeys.details(), productId] as const,
  categories: ["categories"] as const
};

export function useCategories() {
  return useQuery({
    queryKey: productQueryKeys.categories,
    queryFn: listCategories,
    retry: 1
  });
}

export function useProducts(params?: { categoryId?: string; query?: string; limit?: number }) {
  return useQuery({
    queryKey: productQueryKeys.list(params),
    queryFn: () => listProducts(params),
    placeholderData: (previousData) => previousData,
    retry: 1
  });
}

export function useProduct(productId: string) {
  return useQuery({
    queryKey: productQueryKeys.detail(productId),
    queryFn: () => getProduct(productId),
    enabled: Boolean(productId),
    retry: 1
  });
}
