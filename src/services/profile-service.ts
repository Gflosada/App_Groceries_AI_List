import type { Address } from "@/types/domain";

export async function listAddresses(): Promise<Address[]> {
  // Backed by Supabase after schema deployment.
  return [];
}

export async function upsertAddress(address: Omit<Address, "id" | "userId"> & { id?: string }) {
  return address;
}
