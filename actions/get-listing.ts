import { LiveApiError, requestLiveApi } from "@/lib/live-api"
import type { CarAd } from "@/types"
import { demoListings } from "@/lib/demo-listings"
import { isDemoMode } from "@/lib/storefront-config"

export default async function getListing(id: string): Promise<CarAd | null> {
  if (isDemoMode()) return demoListings.find((ad) => ad.id === id) ?? null

  try {
    return await requestLiveApi<CarAd | null>("get", `/anuncios/${encodeURIComponent(id)}`)
  } catch (error) {
    if (error instanceof LiveApiError && error.status === 404) return null
    throw error
  }
}
