import axios from "axios"
import { apiTimeout, isDemoMode } from "@/lib/storefront-config"

export async function getFipePrice(
  brandId: number,
  modelId: number,
  yearId: string
): Promise<string | null> {
  if (isDemoMode()) return null

  try {
    const { data } = await axios.get<{ Valor?: string }>(
      `https://parallelum.com.br/fipe/api/v1/carros/marcas/${brandId}/modelos/${modelId}/anos/${encodeURIComponent(yearId)}`,
      { timeout: apiTimeout }
    )
    return data.Valor ?? null
  } catch {
    return null
  }
}
