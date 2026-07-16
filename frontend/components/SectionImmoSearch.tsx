// Author: Nadja Müller
// Immobilien Search Section

'use client'

import { useState, useMemo } from 'react'
import { SectionImmoSearchProps } from '@/types/sectionImmoSearch'
import styles from './SectionImmoSearch.module.css'
import CardImmoSearch from './ui/Cards/CardImmoSearch'
import SearchMap from './ui/SearchMap'
import ButtonFilter from './ui/ButtonFilter'
import FilterPanel from './ui/FilterPanel'
import { ImmobilienProps } from '@/types/immobilie'
import { ImmoScoutData } from '@/data/content/immoscout-data'

const immobilien: ImmobilienProps[] = ImmoScoutData['realestates.realEstates'].realEstateList.realEstateElement

// Helper-Funktionen für ImmoScout Daten
const getImmoType = (xsiType: string): string => {
    if (xsiType.includes('Rent')) return 'miet'
    if (xsiType.includes('Buy')) return 'kauf'
    if (xsiType.includes('Investment')) return 'gewerbe'
    return 'kauf'
}

const getPrice = (immo: ImmobilienProps): number | null => {
    if (immo.price?.value) return immo.price.value
    if (immo.calculatedPrice?.value) return immo.calculatedPrice.value
    return null
}

const getLocation = (immo: ImmobilienProps): string => {
    const parts = []
    if (immo.address.quarter) parts.push(immo.address.quarter)
    parts.push(immo.address.city)
    return parts.join(', ')
}

interface Filters {
    location: string
    type: string
    minPrice: number
    maxPrice: number
    minSize: number
    maxSize: number
    rooms: number | null
}

export default function SectionImmoSearch({ immotype }: SectionImmoSearchProps) {
    const [selectedImmoId, setSelectedImmoId] = useState<string | null>(null)
    const [showFilterPanel, setShowFilterPanel] = useState(false)
    const [filters, setFilters] = useState<Filters>({
        location: 'München, Deutschland',
        type: immotype,
        minPrice: 0,
        maxPrice: Infinity,
        minSize: 0,
        maxSize: Infinity,
        rooms: null,
    })

    const filteredImmobilien = useMemo(() => {
        return immobilien.filter((immo: ImmobilienProps) => {
            // Typ-Filter
            const immoType = getImmoType(immo['@xsi.type'])
            if (immotype && immoType !== immotype) return false
            
            // Preis-Filter
            const price = getPrice(immo)
            if (price !== null) {
                if (price < filters.minPrice || price > filters.maxPrice) return false
            }
            
            // Größen-Filter
            if (immo.livingSpace) {
                if (immo.livingSpace < filters.minSize || immo.livingSpace > filters.maxSize) {
                    return false
                }
            }
            
            // Zimmer-Filter
            if (filters.rooms !== null && immo.numberOfRooms) {
                if (immo.numberOfRooms < filters.rooms) return false
            }
            
            // Location-Filter (optional)
            if (filters.location && filters.location !== 'München, Deutschland') {
                const location = getLocation(immo).toLowerCase()
                if (!location.includes(filters.location.toLowerCase())) {
                    return false
                }
            }
            
            return true
        })
    }, [immotype, filters])

    const handleMarkerClick = (id: string) => {
        setSelectedImmoId(id)
        const element = document.getElementById(`immo-${id}`)
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    const handleCardClick = (id: string) => {
        setSelectedImmoId(selectedImmoId === id ? null : id)
    }

    const handleApplyFilters = (newFilters: Partial<Filters>) => {
        setFilters({ ...filters, ...newFilters })
    }

    return (
        <section className={styles.sectionFrame}>   
            <div className={styles.sectionImmoSearch}>

                <div className={styles.immoSearchContent}>
                    <div className={styles.contentLeft}>
                        <div className={styles.filters}>
                            <ButtonFilter 
                                text={`Region: ${filters.location}`}
                                onRemove={() => setFilters({...filters, location: 'München, Deutschland'})}
                            />
                            <ButtonFilter 
                                text={`Typ: ${immotype === 'kauf' ? 'Kauf' : immotype === 'miet' ? 'Miete' : 'Gewerbe'}`}
                            />
                            <button 
                                className={styles.filterMore}
                                onClick={() => setShowFilterPanel(true)}
                            >
                                ☰
                            </button>
                        </div>

                        <div className={styles.resultCount}>
                            {filteredImmobilien.length} {filteredImmobilien.length === 1 ? 'Immobilie' : 'Immobilien'} gefunden
                        </div>

                        <div className={styles.immobilien}>
                            {filteredImmobilien.length > 0 ? (
                                filteredImmobilien.map((immo) => (
                                    <div key={immo['@id']} id={`immo-${immo['@id']}`}>
                                        <CardImmoSearch 
                                            immobilie={immo} 
                                            isSelected={selectedImmoId === immo['@id']}
                                            onClick={() => handleCardClick(immo['@id'])}
                                        />
                                    </div>
                                ))
                            ) : (
                                <div className={styles.noResults}>
                                    <p>Keine Immobilien gefunden.</p>
                                    <p>Versuchen Sie andere Filter.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className={styles.mapRight}>
                        <SearchMap 
                            immobilien={filteredImmobilien}
                            onMarkerClick={handleMarkerClick}
                            selectedId={selectedImmoId}
                        />
                    </div>
                </div>
            </div>

            <FilterPanel 
                isOpen={showFilterPanel}
                onClose={() => setShowFilterPanel(false)}
                onApply={handleApplyFilters}
            />
        </section>
    )
}