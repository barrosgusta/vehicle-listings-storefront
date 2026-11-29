import "server-only"

export function isDemoMode(): boolean {
  const mode = process.env.STOREFRONT_MODE
  return mode === "demo" || (!mode && (process.env.VERCEL_ENV === "preview" || !process.env.API_URL))
}

export function getLiveApiUrl(): string {
  const mode = process.env.STOREFRONT_MODE
  if (mode && mode !== "live") {
    throw new Error("STOREFRONT_MODE must be demo or live.")
  }

  const apiUrl = process.env.API_URL
  if (!apiUrl || !/^https?:\/\//i.test(apiUrl)) {
    throw new Error("Live mode requires an HTTP(S) API_URL.")
  }

  return apiUrl.replace(/\/+$/, "")
}

export const apiTimeout = 8000
