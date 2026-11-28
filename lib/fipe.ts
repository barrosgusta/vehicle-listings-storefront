import type { CarAd } from "@/types"

export function fipeQuoteUrl({ brand, model, year }: Pick<CarAd, "brand" | "model" | "year">) {
  if (!brand?.fipeId || !model?.fipeId || !year?.fipeId) return null

  const base = "https://parallelum.com.br/fipe/api/v1/carros"
  return `${base}/marcas/${encodeURIComponent(brand.fipeId)}/modelos/${encodeURIComponent(model.fipeId)}/anos/${encodeURIComponent(year.fipeId)}`
}
