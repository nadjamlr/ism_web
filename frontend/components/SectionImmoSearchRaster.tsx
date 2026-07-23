// Author: Nadja Müller
// Immobilien Search Section (Raster)

'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { SectionImmoSearch2Props } from '@/types/sectionImmoSearch2'
import styles from './SectionImmoSearchRaster.module.css'
import CardImmo from './ui/Cards/CardImmo'
import SectionImmoSearchFilterBar from './SectionImmoSearchFilterBar'
import { ImmobilienProps } from '@/types/immobilie'
import { ImmoScoutData } from '@/data/content/immoscout-data'
import { useImmoFilters } from '@/lib/useImmoFilters'
import { filterImmobilien } from '@/lib/filterImmobilien'

const immobilien: ImmobilienProps[] = ImmoScoutData['realestates.realEstates'].realEstateList.realEstateElement

export default function SectionImmoSearchRaster({ immotype, viewToggle }: SectionImmoSearch2Props) {
    const router = useRouter()
    const { filters, updateFilter, clearFilter, clearAllFilters, hasActiveFilters } = useImmoFilters()

    const filteredImmobilien = useMemo(
        () => filterImmobilien(immobilien, immotype, filters),
        [immotype, filters]
    )

    return (
        <section className={styles.sectionFrame}>
            <div className={styles.sectionImmoSearch}>

                <SectionImmoSearchFilterBar
                    filters={filters}
                    updateFilter={updateFilter}
                    clearFilter={clearFilter}
                    clearAllFilters={clearAllFilters}
                    hasActiveFilters={hasActiveFilters}
                    resultCount={filteredImmobilien.length}
                    viewToggle={viewToggle}
                />

                {/* Immobilien-Grid */}
                <div className={styles.immobilienGrid}>
                    {filteredImmobilien.length > 0 ? (
                        filteredImmobilien.map((immo) => (
                            <CardImmo
                                key={immo['@id']}
                                immobilie={immo}
                                onClick={() => router.push(`/immobilien/${immo['@id']}`)}
                            />
                        ))
                    ) : (
                        <div className={styles.noResults}>
                            <p>Keine Immobilien gefunden.</p>
                            <p>Versuchen Sie andere Filter.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
