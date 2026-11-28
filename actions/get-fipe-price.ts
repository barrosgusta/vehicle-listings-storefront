import { fipeQuoteUrl } from "@/lib/fipe"
import type { CarAd } from "@/types"
import axios from "axios"
import { apiTimeout, isDemoMode } from "@/lib/storefront-config"

export async function getFipePrice(ad: Pick<CarAd, "brand" | "model" | "year">): Promise<string | null> {
  if (isDemoMode()) return null
  const url = fipeQuoteUrl(ad)
  if (!url) return null

  try {
    const { data } = await axios.get<{ Valor?: string }>(url, { timeout: apiTimeout })
    return data.Valor ?? null
  } catch {
    return null
  }
}
