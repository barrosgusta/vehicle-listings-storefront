"use client"

import { cn } from "@/lib/utils"
import { ArrowLeft, ArrowRight, Expand } from "lucide-react"
import NextImage from "next/image"
import { useState, useSyncExternalStore } from "react"
import { motion } from "motion/react"
import type { MouseEventHandler } from "react"
import IconButton from "./ui/icon-button"
import usePreviewModal from "@/hooks/use-preview-modal"
import type { ListingPhotos } from "@/types"

type ImageCarouselProps = {
  data: ListingPhotos
  className?: string
}

const wideScreen = "(min-width: 1025px)"

function subscribeToWideScreen(onChange: () => void) {
  const query = window.matchMedia(wideScreen)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

export default function ImageCarousel({ data, className }: ImageCarouselProps) {
  const [currImage, setCurrImage] = useState(0)
  const wide = useSyncExternalStore(
    subscribeToWideScreen,
    () => window.matchMedia(wideScreen).matches,
    () => false
  )
  const previewModal = usePreviewModal()
  const showThree = data.images.length >= 3
  const visibleCount = wide && showThree ? 3 : 1
  const lastIndex = Math.max(0, data.images.length - visibleCount)
  const activeIndex = Math.min(currImage, lastIndex)

  const onPreview: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation()
    previewModal.onOpen(data, e.currentTarget)
  }

  const handleNextImage = () => setCurrImage(activeIndex === lastIndex ? 0 : activeIndex + 1)
  const handlePrevImage = () => setCurrImage(activeIndex === 0 ? lastIndex : activeIndex - 1)

  return (
    <div
      className={cn(
        "overflow-hidden w-full relative",
        "min-h-[250px] max-h-[300px]",
        "md:min-h-[450px] md:max-h-[500px]",
        "lg:min-h-[550px] lg:max-h-[600px]",
        "xl:min-h-[650px] xl:max-h-[700px]",
        className
      )}
    >
      <div
        className="flex h-full w-full"
        style={{
          transform: `translateX(-${activeIndex * 100 / visibleCount}%)`,
          transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {data.images.map((image, index) => (
          <div
            key={image.id}
            className={cn(
              "relative h-[300px] md:h-[500px] lg:h-[600px] xl:h-[700px] shrink-0 basis-full",
              showThree && "min-[1025px]:basis-1/3"
            )}
          >
            <NextImage
              fill
              className="block object-center object-cover"
              src={image.url}
              alt={`Foto ${index + 1} do veículo`}
              sizes={showThree ? "(min-width: 1025px) 33vw, 100vw" : "100vw"}
              draggable={false}
            />
          </div>
        ))}
      </div>

      {data.images.length > 0 && (
        <div className="group absolute inset-0 flex items-center justify-between h-80 md:h-[32rem]">
          <motion.button
            onClick={handlePrevImage}
            aria-label="Foto anterior"
            disabled={lastIndex === 0}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="flex items-center justify-center h-10 w-10 ml-4 bg-black/30 backdrop-blur-sm rounded-xl hover:bg-black/50 transition-colors disabled:invisible"
          >
            <ArrowLeft size={20} color="white" />
          </motion.button>

          <div className="md:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
            <IconButton
              onClick={onPreview}
              label="Ampliar fotos do anúncio"
              icon={<Expand size={20} className="text-foreground/70" />}
            />
          </div>

          <motion.button
            onClick={handleNextImage}
            aria-label="Próxima foto"
            disabled={lastIndex === 0}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="flex items-center justify-center h-10 w-10 mr-4 bg-black/30 backdrop-blur-sm rounded-xl hover:bg-black/50 transition-colors disabled:invisible"
          >
            <ArrowRight size={20} color="white" />
          </motion.button>
        </div>
      )}
    </div>
  )
}
