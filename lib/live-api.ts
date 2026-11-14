import "server-only"

import axios from "axios"
import { apiTimeout, getLiveApiUrl } from "./storefront-config"

export class LiveApiError extends Error {
  constructor(readonly status: number | undefined) {
    super(status ? `Storefront API returned HTTP ${status}.` : "Storefront API request failed.")
  }
}

export async function requestLiveApi<T>(method: "get" | "put", path: string): Promise<T> {
  const url = `${getLiveApiUrl()}${path}`
  try {
    const { data } = await axios.request<T>({ method, url, timeout: apiTimeout })
    return data
  } catch (error) {
    if (axios.isAxiosError(error)) throw new LiveApiError(error.response?.status)
    throw error
  }
}
