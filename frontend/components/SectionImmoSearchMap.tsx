// Author: Nadja Müller
// Immobilien Search Section (Karte)

'use client'

import { useState, useMemo, useCallback } from 'react'
import type { LatLngBounds } from 'leaflet'
import { SectionImmoSearchProps } from '@/types/sectionImmoSearch'
import styles from './SectionImmoSearchMap.module.css'
import CardImmoSearch from './ui/Cards/CardImmoMap'
import SearchMap from './ui/SearchMap'
import SectionImmoSearchFilterBar from './SectionImmoSearchFilterBar'
import { ImmobilienProps } from '@/types/immobilie'
import { ImmoScoutData } from '@/data/content/immoscout-data'
import { useImmoFilters } from '@/lib/useImmoFilters'
import { filterImmobilien } from '@/lib/filterImmobilien'

const immobilien: ImmobilienProps[] = ImmoScoutData['realestates.realEstates'].realEstateList.realEstateElement

export default function SectionImmoSearch({ immotype }: SectionImmoSearchProps) {
    const [selectedImmoId, setSelectedImmoId] = useState<string | null>(null)
    const [mapBounds, setMapBounds] = useState<LatLngBounds | null>(null)
    const { filters, updateFilter, clearFilter, clearAllFilters, hasActiveFilters } = useImmoFilters()

    const filteredImmobilien = useMemo(
        () => filterImmobilien(immobilien, immotype, filters),
        [immotype, filters]
    )

    // Nur die Liste links auf den sichtbaren Kartenausschnitt beschränken -
    // die Marker auf der Karte selbst zeigen weiterhin alle gefilterten Immobilien.
    const visibleImmobilien = useMemo(() => {
        if (!mapBounds) return filteredImmobilien
        return filteredImmobilien.filter((immo) =>
            mapBounds.contains([immo.address.geoCoordinates.latitude, immo.address.geoCoordinates.longitude])
        )
    }, [filteredImmobilien, mapBounds])

    const handleMarkerClick = (id: string) => {
        setSelectedImmoId(id)
        const element = document.getElementById(`immo-${id}`)
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    const handleBoundsChange = useCallback((bounds: LatLngBounds) => {
        setMapBounds(bounds)
    }, [])

    return (
        <section className={styles.sectionFrame}>
            <div className={styles.sectionImmoSearch}>

                <SectionImmoSearchFilterBar
                    filters={filters}
                    updateFilter={updateFilter}
                    clearFilter={clearFilter}
                    clearAllFilters={clearAllFilters}
                    hasActiveFilters={hasActiveFilters}
                    resultCount={visibleImmobilien.length}
                />

                <div className={styles.immoSearchContent}>
                    <div className={styles.immobilien}>
                        {visibleImmobilien.length > 0 ? (
                            visibleImmobilien.map((immo) => (
                                <div key={immo['@id']} id={`immo-${immo['@id']}`}>
                                    <CardImmoSearch
                                        immobilie={immo}
                                        isSelected={selectedImmoId === immo['@id']}
                                        compact
                                    />
                                </div>
                            ))
                        ) : (
                            <div className={styles.noResults}>
                                <p>Keine Immobilien im aktuellen Kartenausschnitt.</p>
                                <p>Verschieben oder verkleinern Sie die Karte.</p>
                            </div>
                        )}
                    </div>

                    <div className={styles.mapRight}>
                        <SearchMap
                            immobilien={filteredImmobilien}
                            onMarkerClick={handleMarkerClick}
                            onBoundsChange={handleBoundsChange}
                            selectedId={selectedImmoId}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
