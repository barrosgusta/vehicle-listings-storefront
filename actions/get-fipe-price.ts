import axios from "axios"
import { apiTimeout, isDemoMode } from "@/lib/storefront-config"

export async function getFipePrice(
  brandId: string,
  modelId: string,
  yearId: string
): Promise<string | null> {
  if (isDemoMode()) return null

  try {
    const { data } = await axios.get<{ Valor?: string }>(
      `https://parallelum.com.br/fipe/api/v1/carros/marcas/${encodeURIComponent(brandId)}/modelos/${encodeURIComponent(modelId)}/anos/${encodeURIComponent(yearId)}`,
      { timeout: apiTimeout }
    )
    return data.Valor ?? null
  } catch {
    return null
  }
}
