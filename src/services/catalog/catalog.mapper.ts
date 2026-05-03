import { z } from "zod";

import type { CatalogItem, CatalogProvider } from "@/services/catalog/catalog.types";

const catalogItemSchema = z.object({
  id: z.string().trim().min(1),
  externalId: z.string().trim().min(1).nullable().optional(),
  name: z.string().trim().min(1),
  imageUrl: z.string().trim().min(1).nullable(),
  calories: z.number().finite().nonnegative().nullable(),
  brand: z.string().trim().min(1).nullable().optional(),
  category: z.string().trim().min(1).nullable().optional(),
  description: z.string().trim().min(1).nullable().optional(),
  quantity: z.string().trim().min(1).nullable().optional(),
  servingSize: z.string().trim().min(1).nullable().optional(),
  proteinGrams: z.number().finite().nonnegative().nullable().optional(),
  tags: z.array(z.string().trim().min(1)).optional(),
  source: z.string().trim().min(1)
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeText(value: unknown) {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return normalized.length > 0 ? normalized : null;
}

function normalizeNumber(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const normalized = Number(value.replace(",", ".").trim());
    return Number.isFinite(normalized) ? normalized : null;
  }

  return null;
}

function firstString(...values: unknown[]) {
  for (const value of values) {
    const normalized = normalizeText(value);
    if (normalized) {
      return normalized;
    }
  }

  return null;
}

function extractImageUrl(raw: Record<string, unknown>) {
  return firstString(raw.image_front_url, raw.image_url, raw.image_small_url);
}

function cleanTag(value: string) {
  return value.replace(/^[a-z]{2}:/i, "").replace(/-/g, " ").trim();
}

function extractCategory(raw: Record<string, unknown>) {
  const directCategory = normalizeText(raw.categories);
  if (directCategory) {
    return directCategory.split(",")[0]?.trim() ?? directCategory;
  }

  if (Array.isArray(raw.categories_tags)) {
    return raw.categories_tags
      .map((tag) => normalizeText(tag))
      .filter((tag): tag is string => Boolean(tag))
      .map(cleanTag)[0] ?? null;
  }

  return null;
}

function extractTags(raw: Record<string, unknown>) {
  const categoryTags = Array.isArray(raw.categories_tags)
    ? raw.categories_tags
        .map((tag) => normalizeText(tag))
        .filter((tag): tag is string => Boolean(tag))
        .map(cleanTag)
    : [];

  const brandTags = normalizeText(raw.brands)
    ? normalizeText(raw.brands)!
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    : [];

  return Array.from(new Set([...brandTags, ...categoryTags])).slice(0, 8);
}

function extractCalories(raw: Record<string, unknown>) {
  if (!isRecord(raw.nutriments)) return null;

  const candidates = [
    raw.nutriments["energy-kcal_100g"],
    raw.nutriments["energy-kcal_value"],
    raw.nutriments["energy-kcal_serving"],
    raw.nutriments["energy-kcal"],
    raw.nutriments.energy_kcal_100g,
    raw.nutriments.energy_kcal_value,
    raw.nutriments.energy_kcal_serving,
    raw.nutriments.energy_kcal
  ];

  for (const candidate of candidates) {
    const calories = normalizeNumber(candidate);
    if (calories !== null) {
      return Math.round(calories);
    }
  }

  return null;
}

function extractProtein(raw: Record<string, unknown>) {
  if (!isRecord(raw.nutriments)) return null;

  const candidates = [
    raw.nutriments.proteins_100g,
    raw.nutriments.proteins_value,
    raw.nutriments.proteins_serving,
    raw.nutriments.proteins
  ];

  for (const candidate of candidates) {
    const protein = normalizeNumber(candidate);
    if (protein !== null) {
      return Math.round(protein * 10) / 10;
    }
  }

  return null;
}

function slugifyName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function normalizeCatalogItem(raw: unknown, source: CatalogProvider): CatalogItem | null {
  if (!isRecord(raw)) {
    return null;
  }

  const name = firstString(raw.product_name, raw.name, raw.title, raw.generic_name);
  if (!name) {
    return null;
  }

  const externalId = firstString(raw.code, raw.id);
  const normalized = catalogItemSchema.safeParse({
    id: externalId ?? `${source}-${slugifyName(name)}`,
    externalId,
    name,
    imageUrl: extractImageUrl(raw),
    calories: extractCalories(raw),
    brand: firstString(raw.brands, raw.brand),
    category: extractCategory(raw),
    description: firstString(raw.generic_name, raw.description),
    quantity: firstString(raw.quantity),
    servingSize: firstString(raw.serving_size),
    proteinGrams: extractProtein(raw),
    tags: extractTags(raw),
    source
  });

  return normalized.success ? normalized.data : null;
}

export { catalogItemSchema };
