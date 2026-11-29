"use client"

import Image from "next/image"
import { Expand, GaugeCircle, MapPin } from "lucide-react"
import { motion, useMotionValue, useMotionTemplate } from "motion/react"

import IconButton from "@/components/ui/icon-button"
import Currency from "@/components/ui/currency"
import Link from "next/link"
import type { MouseEventHandler } from "react"
import usePreviewModal from "@/hooks/use-preview-modal"
import Gearshift from "../icons/gearshift"
import type { ListingSummary } from "@/types"

type ListingCardProps = {
  data: ListingSummary
  index?: number
}

export default function ListingCard({ data, index = 0 }: ListingCardProps) {
  const previewModal = usePreviewModal()

  const mouseX = useMotionValue(-999)
  const mouseY = useMotionValue(-999)
  const spotlight = useMotionTemplate`radial-gradient(circle 160px at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.08), transparent 80%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const handleMouseLeave = () => {
    mouseX.set(-999)
    mouseY.set(-999)
  }

  const onPreview: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation()
    previewModal.onOpen({ id: data.id, images: data.images }, e.currentTarget)
  }

  const isRecentListing = (date: Date): boolean => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const diffInDays = diff / (1000 * 3600 * 24)
    return diffInDays < 3
  }

  const brand = data.brand?.name || data.customBrand
  const model = data.model?.name || data.customModel
  const cover = data.images?.[0]?.url

  return (
    <div className="relative">
      {/* Glow layer — static, no z-index, completely isolated from animations */}
      {cover && (
        <div
          aria-hidden="true"
          className="absolute -inset-4 sm:-inset-6 rounded-3xl opacity-40 blur-3xl saturate-200 pointer-events-none [transform:translateZ(0)]"
        >
          <Image
            src={cover}
            fill
            alt=""
            className="object-cover rounded-3xl"
            unoptimized
          />
        </div>
      )}

      {/* Entrance animation — stagger delay lives here only */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.05 }}
        className="relative z-10"
      >
        {/* Hover animation — completely isolated, no delay ever */}
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="group cursor-pointer"
        >
          <div className="rounded-2xl overflow-hidden bg-card border border-border/50 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
            <div className="aspect-[16/10] relative bg-neutral-900">
              {cover ? (
                <Image
                  src={cover}
                  fill
                  alt=""
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <span className="absolute inset-x-0 top-1/3 text-center text-sm text-neutral-300">
                  Sem fotos
                </span>
              )}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Cursor spotlight */}
              <motion.div
                style={{ background: spotlight }}
                className="absolute inset-0 pointer-events-none z-10"
              />

              {isRecentListing(new Date(data.createdAt)) && (
                <div className="backdrop-blur-md px-3 py-1 rounded-full bg-primary/90 absolute top-3 right-3 uppercase shadow-sm">
                  <p className="text-primary-foreground text-[10px] font-semibold tracking-wide">
                    Novo
                  </p>
                </div>
              )}

              {cover && (
                <div className="absolute top-3 left-3 z-20 transition-opacity md:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100">
                  <IconButton
                    onClick={onPreview}
                    label={`Ampliar fotos de ${brand} ${model}`}
                    icon={<Expand size={18} className="text-foreground/70" />}
                  />
                </div>
              )}

              <div className="relative flex h-full flex-col justify-end p-4">
                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      href={`/anuncio/${encodeURIComponent(data.id)}`}
                      prefetch={false}
                      className="block text-white font-bold text-lg leading-tight truncate uppercase after:absolute after:inset-0 after:z-10 focus-visible:underline"
                    >
                      {brand} {model}
                    </Link>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="inline-flex items-center gap-1 text-white/70 text-xs">
                        <GaugeCircle size={12} />
                        {data.kms} km
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/70 text-xs">
                        <Gearshift size={12} className="fill-white/70" />
                        {data.gearboxType.name}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <Currency value={data.price} className="text-white font-bold text-lg" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2 text-white/50 text-xs">
                  <MapPin size={11} />
                  {data.city?.name} - {data.state?.name}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
