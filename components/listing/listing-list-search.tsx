"use client"

import { useRouter } from "next/navigation"
import { listingQuery, type ListingFilters } from "@/lib/search-params"
import type { FilterOption } from "@/types"
import { motion, AnimatePresence } from "motion/react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import { Button } from "../ui/button"
import { X } from "lucide-react"

type ListingListSearchProps = {
  title: string
  filters: ListingFilters
  brands: FilterOption[]
  states: FilterOption[]
  cities: FilterOption[]
}

export default function ListingListSearch({ title, filters, brands, states, cities }: ListingListSearchProps) {
  const router = useRouter()
  const { brand: brandId = "", state: stateId = "", city: cityId = "" } = filters

  function updateFilters(changes: Partial<Pick<ListingFilters, "brand" | "state" | "city">>) {
    router.push(`?${listingQuery({ ...filters, ...changes, page: 1 })}`)
  }

  const hasActiveFilters = brandId || stateId || cityId

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-semibold text-2xl tracking-tight text-muted-foreground"
        >
          {title}
        </motion.h2>
        <AnimatePresence>
          {hasActiveFilters && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={() => updateFilters({ brand: "", state: "", city: "" })}
                className="text-xs hover:bg-destructive/10 hover:text-destructive transition-colors"
              >
                <X size={14} className="mr-1" />
                Limpar Filtros
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Active Filters Display */}
      <AnimatePresence>
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap gap-2"
          >
            {brandId && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2 bg-primary/15 hover:bg-primary/20 text-primary px-3 py-1.5 rounded-full text-sm transition-colors"
              >
                <span>
                  Marca: <strong>{brands.find(b => b.id.toString() === brandId)?.name || brandId}</strong>
                </span>
                <button
                  aria-label="Remover filtro de marca"
                  onClick={() => updateFilters({ brand: "" })}
                  className="hover:opacity-60 transition-opacity"
                >
                  <X size={14} />
                </button>
              </motion.div>
            )}
            {stateId && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: 0.05 }}
                className="inline-flex items-center gap-2 bg-primary/15 hover:bg-primary/20 text-primary px-3 py-1.5 rounded-full text-sm transition-colors"
              >
                <span>
                  Estado: <strong>{states.find(s => s.id.toString() === stateId)?.name || stateId}</strong>
                </span>
                <button
                  aria-label="Remover filtro de estado"
                  onClick={() => updateFilters({ state: "", city: "" })}
                  className="hover:opacity-60 transition-opacity"
                >
                  <X size={14} />
                </button>
              </motion.div>
            )}
            {cityId && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-primary/15 hover:bg-primary/20 text-primary px-3 py-1.5 rounded-full text-sm transition-colors"
              >
                <span>
                  Cidade: <strong>{cities.find(c => c.id.toString() === cityId)?.name || cityId}</strong>
                </span>
                <button
                  aria-label="Remover filtro de cidade"
                  onClick={() => updateFilters({ city: "" })}
                  className="hover:opacity-60 transition-opacity"
                >
                  <X size={14} />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Selects */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="flex flex-col sm:flex-row gap-2"
      >
        <Select value={brandId} onValueChange={(value) => updateFilters({ brand: value })}>
          <SelectTrigger aria-label="Marca" className="bg-background border-border/30 focus:ring-primary/30">
            <SelectValue placeholder="Selecionar Marca" />
          </SelectTrigger>
          <SelectContent>
            {brands.map((brand) => (
              <SelectItem key={brand.id} value={brand.id.toString()}>
                {brand.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={stateId} onValueChange={(value) => updateFilters({ state: value, city: "" })}>
          <SelectTrigger aria-label="Estado" className="bg-background border-border/30 focus:ring-primary/30">
            <SelectValue placeholder="Selecionar Estado" />
          </SelectTrigger>
          <SelectContent>
            {states.map((state) => (
              <SelectItem key={state.id} value={state.id.toString()}>
                {state.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {stateId && (
          <Select value={cityId} onValueChange={(value) => updateFilters({ city: value })}>
            <SelectTrigger aria-label="Cidade" className="bg-background border-border/30 focus:ring-primary/30">
              <SelectValue placeholder="Selecionar Cidade" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city.id} value={city.id.toString()}>
                  {city.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </motion.div>
    </motion.div>
  )
}
