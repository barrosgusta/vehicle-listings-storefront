"use client"

import { useRouter } from "next/navigation"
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
  const { page } = filters
  const hasPreviousPage = page > 1

  function goToPage(page: number) {
    router.push(`?${listingQuery({ ...filters, page })}`)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <ListingListSearch title={title} filters={filters} {...options} />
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
              onClick={() => goToPage(page - 1)}
              disabled={!hasPreviousPage}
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
              onClick={() => goToPage(page + 1)}
              disabled={!hasNextPage}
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
