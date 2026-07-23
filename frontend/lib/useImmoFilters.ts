'use client'

import { useState } from 'react'
import { ImmoFilters, defaultImmoFilters } from '@/types/immoFilters'

export function useImmoFilters() {
    const [filters, setFilters] = useState<ImmoFilters>(defaultImmoFilters)

    const updateFilter = <K extends keyof ImmoFilters>(key: K, value: ImmoFilters[K]) => {
        setFilters(prev => ({ ...prev, [key]: value }))
    }

    const clearFilter = (key: keyof ImmoFilters) => {
        setFilters(prev => ({
            ...prev,
            [key]: key === 'locations' ? [] : null,
        }))
    }

    const clearAllFilters = () => setFilters(defaultImmoFilters)

    const hasActiveFilters = Object.entries(filters).some(([key, value]) =>
        key === 'locations' ? (value as string[]).length > 0 : value !== null
    )

    return { filters, updateFilter, clearFilter, clearAllFilters, hasActiveFilters }
}
