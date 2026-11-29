"use client"

import { useRouter } from "next/navigation"
import { useLayoutEffect, useOptimistic, useRef, useTransition } from "react"
import { listingQuery, type ListingFilters } from "@/lib/search-params"
import type { getFilterOptions } from "@/actions/get-filter-options"
import { motion } from "motion/react"
import ListingListSearch from "./listing-list-search"
import ListingListCards from "./listing-list-cards"
import { Button } from "../ui/button"
import type { ListingSummary } from "@/types"

type ListingListProps = {
  title: string
  items: ListingSummary[]
  hasNextPage: boolean
  filters: ListingFilters
  options: Awaited<ReturnType<typeof getFilterOptions>>
}

export default function ListingList({
  title,
  items,
  hasNextPage,
  filters,
  options,
}: ListingListProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [selectedFilters, setSelectedFilters] = useOptimistic(filters)
  const pendingFilters = useRef<ListingFilters | null>(null)
  const { page } = filters
  const hasPreviousPage = page > 1

  useLayoutEffect(() => {
    if (!isPending) pendingFilters.current = null
  }, [isPending])

  function navigate(changes: Partial<ListingFilters>) {
    // Server props can still describe the previous query during a navigation.
    const next = { ...(pendingFilters.current ?? filters), ...changes }
    pendingFilters.current = next
    startTransition(() => {
      setSelectedFilters(next)
      router.push(`?${listingQuery(next)}`)
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <ListingListSearch
        title={title}
        filters={selectedFilters}
        brands={options.brands}
        states={options.states}
        cities={selectedFilters.state === filters.state ? options.cities : []}
        updateFilters={(changes) => navigate({ ...changes, page: 1 })}
      />
      <ListingListCards items={items} />
      {(hasNextPage || hasPreviousPage) && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex justify-center items-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              onClick={() => navigate({ page: page - 1 })}
              disabled={isPending || !hasPreviousPage}
              className="hover:bg-primary hover:text-primary-foreground disabled:opacity-30 rounded-lg transition-all"
            >
              Anterior
            </Button>
          </motion.div>
          <motion.span
            key={`page-${page}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="text-center text-sm text-muted-foreground min-w-16"
          >
            Página {page}
          </motion.span>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              onClick={() => navigate({ page: page + 1 })}
              disabled={isPending || !hasNextPage}
              className="hover:bg-primary hover:text-primary-foreground disabled:opacity-30 rounded-lg transition-all"
            >
              Próxima
            </Button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
