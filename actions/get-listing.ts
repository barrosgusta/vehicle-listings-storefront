import { LiveApiError, requestLiveApi } from "@/lib/live-api"
import type { CarAd } from "@/types"
import { demoListings } from "@/lib/demo-listings"
import { isDemoMode } from "@/lib/storefront-config"
import { isPublishedListing, listingDetail } from "@/lib/public-listings"

export default async function getListing(id: string): Promise<CarAd | null> {
  if (isDemoMode()) return demoListings.find((ad) => ad.id === id) ?? null

  try {
    const data = await requestLiveApi<unknown>("get", `/anuncios/${encodeURIComponent(id)}`)
    return data !== null && isPublishedListing(data) ? listingDetail.parse(data) : null
  } catch (error) {
    if (error instanceof LiveApiError && error.status === 404) return null
    throw error
  }
}
