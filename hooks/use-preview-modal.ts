import { create } from "zustand"
import type { ListingPhotos } from "@/types"

interface PreviewModalStore {
  isOpen: boolean
  data?: ListingPhotos
  trigger?: HTMLButtonElement
  onOpen: (data: ListingPhotos, trigger: HTMLButtonElement) => void
  onClose: () => void
}

const usePreviewModal = create<PreviewModalStore>((set) => ({
  isOpen: false,
  onOpen: (data, trigger) => set({ isOpen: true, data, trigger }),
  onClose: () => set({ isOpen: false, data: undefined, trigger: undefined }),
}))

export default usePreviewModal
