import { create } from "zustand"
import type { CarAd } from "@/types"

interface PreviewModalStore {
  isOpen: boolean
  data?: CarAd
  trigger?: HTMLButtonElement
  onOpen: (data: CarAd, trigger: HTMLButtonElement) => void
  onClose: () => void
}

const usePreviewModal = create<PreviewModalStore>((set) => ({
  isOpen: false,
  onOpen: (data, trigger) => set({ isOpen: true, data, trigger }),
  onClose: () => set({ isOpen: false, data: undefined, trigger: undefined }),
}))

export default usePreviewModal
