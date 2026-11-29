import { requestLiveApi } from "@/lib/live-api"
import { isDemoMode } from "@/lib/storefront-config"

export async function registerAccess(adId: string): Promise<void> {
  if (isDemoMode()) return

  try {
    await requestLiveApi("put", `/anuncios/${encodeURIComponent(adId)}/access`)
  } catch (error) {
    console.error("[REGISTER_ACCESS]", error)
  }
}
