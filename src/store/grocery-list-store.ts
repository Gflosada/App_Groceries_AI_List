import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { localStateStorage } from "@/lib/local-storage";
import type { GroceryList, GroceryListItem, Product } from "@/types/domain";

type GroceryListWithItems = GroceryList & {
  items: GroceryListItem[];
};

type CustomItemInput = Pick<GroceryListItem, "name" | "quantity" | "unit" | "calories"> & {
  categoryLabel?: string | null;
};

type GroceryListState = {
  lists: GroceryListWithItems[];
  createList: (name: string) => string;
  renameList: (listId: string, name: string) => void;
  deleteList: (listId: string) => void;
  createListWithItems: (name: string, items: CustomItemInput[]) => string;
  addProductToList: (product: Product, listId?: string) => void;
  removeProductFromList: (productId: string, listId?: string) => void;
  addCustomItemToList: (item: CustomItemInput, listId?: string) => void;
  updateItemQuantity: (listId: string, itemId: string, quantity: number) => void;
  toggleItem: (listId: string, itemId: string) => void;
  deleteItem: (listId: string, itemId: string) => void;
  clearLists: () => void;
  getDefaultListId: () => string;
  isProductInList: (productId: string) => boolean;
};

const now = () => new Date().toISOString();

function createDefaultList(): GroceryListWithItems {
  const timestamp = now();
  return {
    id: "weekly-list",
    userId: "local-user",
    name: "Weekly grocery list",
    color: "#2F7D46",
    createdAt: timestamp,
    updatedAt: timestamp,
    items: []
  };
}

function createSlugId(name: string) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `${slug || "item"}-${Date.now()}`;
}

function createCustomItem(item: CustomItemInput, listId: string): GroceryListItem {
  return {
    id: createSlugId(item.name),
    listId,
    productId: null,
    name: item.name,
    quantity: item.quantity,
    unit: item.unit ?? null,
    categoryId: null,
    categoryLabel: item.categoryLabel ?? "Custom",
    checked: false,
    calories: item.calories ?? null
  };
}

const defaultLists = () => [createDefaultList()];

export const useGroceryListStore = create<GroceryListState>()(
  persist(
    (set, get) => ({
      lists: defaultLists(),
      createList: (name) => {
        const id = createSlugId(name);
        const timestamp = now();

        set((state) => ({
          lists: [
            ...state.lists,
            {
              id,
              userId: "local-user",
              name,
              color: "#2F7D46",
              createdAt: timestamp,
              updatedAt: timestamp,
              items: []
            }
          ]
        }));

        return id;
      },
      renameList: (listId, name) =>
        set((state) => ({
          lists: state.lists.map((list) =>
            list.id === listId ? { ...list, name, updatedAt: now() } : list
          )
        })),
      deleteList: (listId) =>
        set((state) => {
          const remaining = state.lists.filter((list) => list.id !== listId);
          return { lists: remaining.length > 0 ? remaining : defaultLists() };
        }),
      createListWithItems: (name, items) => {
        const id = createSlugId(name);
        const timestamp = now();

        set((state) => ({
          lists: [
            ...state.lists,
            {
              id,
              userId: "local-user",
              name,
              color: "#2F7D46",
              createdAt: timestamp,
              updatedAt: timestamp,
              items: items.map((item) => createCustomItem(item, id))
            }
          ]
        }));

        return id;
      },
      addProductToList: (product, listId) =>
        set((state) => {
          const targetListId = listId ?? get().getDefaultListId();
          return {
            lists: state.lists.map((list) => {
              if (list.id !== targetListId) return list;

              const existing = list.items.find((item) => item.productId === product.id);
              if (existing) {
                return {
                  ...list,
                  updatedAt: now(),
                  items: list.items.map((item) =>
                    item.id === existing.id ? { ...item, quantity: item.quantity + 1 } : item
                  )
                };
              }

              return {
                ...list,
                updatedAt: now(),
                items: [
                  ...list.items,
                  {
                    id: createSlugId(product.name),
                    listId: list.id,
                    productId: product.id,
                    name: product.name,
                    quantity: 1,
                    unit: product.unit,
                    categoryId: product.categoryId,
                    categoryLabel: product.categoryLabel ?? null,
                    checked: false,
                    calories: product.calories
                  }
                ]
              };
            })
          };
        }),
      removeProductFromList: (productId, listId) =>
        set((state) => {
          const targetListId = listId ?? get().getDefaultListId();
          return {
            lists: state.lists.map((list) =>
              list.id === targetListId
                ? {
                    ...list,
                    updatedAt: now(),
                    items: list.items.filter((item) => item.productId !== productId)
                  }
                : list
            )
          };
        }),
      addCustomItemToList: (item, listId) =>
        set((state) => {
          const targetListId = listId ?? get().getDefaultListId();
          return {
            lists: state.lists.map((list) =>
              list.id === targetListId
                ? {
                    ...list,
                    updatedAt: now(),
                    items: [...list.items, createCustomItem(item, list.id)]
                  }
                : list
            )
          };
        }),
      updateItemQuantity: (listId, itemId, quantity) =>
        set((state) => ({
          lists: state.lists.map((list) =>
            list.id === listId
              ? {
                  ...list,
                  updatedAt: now(),
                  items: list.items.map((item) =>
                    item.id === itemId ? { ...item, quantity: Math.max(1, quantity) } : item
                  )
                }
              : list
          )
        })),
      toggleItem: (listId, itemId) =>
        set((state) => ({
          lists: state.lists.map((list) =>
            list.id === listId
              ? {
                  ...list,
                  updatedAt: now(),
                  items: list.items.map((item) =>
                    item.id === itemId ? { ...item, checked: !item.checked } : item
                  )
                }
              : list
          )
        })),
      deleteItem: (listId, itemId) =>
        set((state) => ({
          lists: state.lists.map((list) =>
            list.id === listId
              ? {
                  ...list,
                  updatedAt: now(),
                  items: list.items.filter((item) => item.id !== itemId)
                }
              : list
          )
        })),
      clearLists: () => set({ lists: defaultLists() }),
      getDefaultListId: () => get().lists[0]?.id ?? "weekly-list",
      isProductInList: (productId) =>
        get().lists.some((list) => list.items.some((item) => item.productId === productId))
    }),
    {
      name: "grocery-lists",
      storage: createJSONStorage(() => localStateStorage),
      partialize: (state) => ({ lists: state.lists })
    }
  )
);
