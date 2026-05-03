import type { GroceryList, GroceryListItem } from "@/types/domain";

export async function listGroceryLists(): Promise<GroceryList[]> {
  return [];
}

export async function createGroceryList(input: { name: string; color: string }) {
  return input;
}

export async function addItemsToGroceryList(
  listId: string,
  items: Pick<GroceryListItem, "name" | "quantity" | "unit">[]
) {
  return { listId, items };
}
