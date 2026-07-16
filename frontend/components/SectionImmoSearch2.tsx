// Author: Nadja Müller
// Immobilien Search Section

'use client'

import { useState, useMemo } from 'react'
import { SectionImmoSearch2Props } from '@/types/sectionImmoSearch2'
import styles from './SectionImmoSearch2.module.css'
import CardImmo from './ui/Cards/CardImmo'
import FilterDropdown from './ui/FilterDropdown'
import { ImmobilienProps } from '@/types/immobilie'
import { ImmoScoutData } from '@/data/content/immoscout-data'

const immobilien: ImmobilienProps[] = ImmoScoutData['realestates.realEstates'].realEstateList.realEstateElement

interface Filters {
    locations: string[]
    minPrice: number | null
    maxPrice: number | null
    minSize: number | null
    maxSize: number | null
    rooms: number | null
    moveInDate: string | null
    hasBalcony: boolean | null
    hasGarden: boolean | null
}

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

export default function SectionImmoSearch2({ immotype }: SectionImmoSearch2Props) {
    const [selectedImmoId, setSelectedImmoId] = useState<string | null>(null)
    const [filters, setFilters] = useState<Filters>({
        locations: [],
        minPrice: null,
        maxPrice: null,
        minSize: null,
        maxSize: null,
        rooms: null,
        moveInDate: null,
        hasBalcony: null,
        hasGarden: null,
    })

    // Verfügbare Locations extrahieren
    const availableLocations = useMemo(() => {
        const locations = new Set<string>()
        immobilien.forEach(immo => {
            locations.add(immo.address.city)
            if (immo.address.quarter) locations.add(immo.address.quarter)
        })
        return Array.from(locations).sort()
    }, [])

    // Nur filtern wenn Filter gesetzt sind
    const filteredImmobilien = useMemo(() => {
        return immobilien.filter(immo => {
            // Typ-Filter (immer aktiv)
            const immoType = getImmoType(immo['@xsi.type'])
            if (immotype && immoType !== immotype) return false
            
            // Location-Filter
            if (filters.locations.length > 0) {
                const locationMatch = filters.locations.some(loc => 
                    immo.address.city.includes(loc) || 
                    immo.address.quarter?.includes(loc)
                )
                if (!locationMatch) return false
            }
            
            // Preis-Filter
            if (filters.minPrice !== null || filters.maxPrice !== null) {
                const price = getPrice(immo)
                if (price === null) return true // "auf Anfrage" immer anzeigen
                
                if (filters.minPrice !== null && price < filters.minPrice) return false
                if (filters.maxPrice !== null && price > filters.maxPrice) return false
            }
            
            // Größen-Filter
            if (immo.livingSpace) {
                if (filters.minSize !== null && immo.livingSpace < filters.minSize) return false
                if (filters.maxSize !== null && immo.livingSpace > filters.maxSize) return false
            }
            
            // Zimmer-Filter
            if (filters.rooms !== null && immo.numberOfRooms) {
                if (immo.numberOfRooms < filters.rooms) return false
            }
            
            // Balkon-Filter
            if (filters.hasBalcony === true && !immo.balcony) return false
            
            // Garten-Filter
            if (filters.hasGarden === true && !immo.garden) return false
            
            return true
        })
    }, [immotype, filters])

    const handleCardClick = (id: string) => {
        setSelectedImmoId(selectedImmoId === id ? null : id)
    }

    const updateFilter = (key: keyof Filters, value: any) => {
        setFilters(prev => ({ ...prev, [key]: value }))
    }

    const clearFilter = (key: keyof Filters) => {
        if (key === 'locations') {
            setFilters(prev => ({ ...prev, locations: [] }))
        } else {
            setFilters(prev => ({ ...prev, [key]: null }))
        }
    }

    const clearAllFilters = () => {
        setFilters({
            locations: [],
            minPrice: null,
            maxPrice: null,
            minSize: null,
            maxSize: null,
            rooms: null,
            moveInDate: null,
            hasBalcony: null,
            hasGarden: null,
        })
    }

    // Prüfe ob Filter aktiv sind
    const hasActiveFilters = Object.entries(filters).some(([key, value]) => {
        if (key === 'locations') return (value as string[]).length > 0
        return value !== null
    })

    return (
        <section className={styles.sectionFrame}>   
            <div className={styles.sectionImmoSearch}>
                
                {/* Filter-Leiste */}
                <div className={styles.filterBar}>
                    <div className={styles.filters}>
                        <FilterDropdown
                            label="Standort"
                            type="location"
                            value={filters.locations}
                            options={availableLocations}
                            onChange={(value) => updateFilter('locations', value)}
                            onClear={() => clearFilter('locations')}
                        />
                        
                        <FilterDropdown
                            label="Preis"
                            type="price"
                            value={[filters.minPrice, filters.maxPrice]}
                            onChange={([min, max]) => {
                                updateFilter('minPrice', min)
                                updateFilter('maxPrice', max)
                            }}
                            onClear={() => {
                                clearFilter('minPrice')
                                clearFilter('maxPrice')
                            }}
                        />
                        
                        <FilterDropdown
                            label="Größe (m²)"
                            type="size"
                            value={[filters.minSize, filters.maxSize]}
                            onChange={([min, max]) => {
                                updateFilter('minSize', min)
                                updateFilter('maxSize', max)
                            }}
                            onClear={() => {
                                clearFilter('minSize')
                                clearFilter('maxSize')
                            }}
                        />
                        
                        <FilterDropdown
                            label="Zimmer"
                            type="rooms"
                            value={filters.rooms}
                            onChange={(value) => updateFilter('rooms', value)}
                            onClear={() => clearFilter('rooms')}
                        />
                        
                        <FilterDropdown
                            label="Einzugsdatum"
                            type="date"
                            value={filters.moveInDate}
                            onChange={(value) => updateFilter('moveInDate', value)}
                            onClear={() => clearFilter('moveInDate')}
                        />
                        
                        <FilterDropdown
                            label="Balkon/Garten"
                            type="features"
                            value={{ balcony: filters.hasBalcony, garden: filters.hasGarden }}
                            onChange={({ balcony, garden }) => {
                                updateFilter('hasBalcony', balcony)
                                updateFilter('hasGarden', garden)
                            }}
                            onClear={() => {
                                clearFilter('hasBalcony')
                                clearFilter('hasGarden')
                            }}
                        />
                    </div>
                    
                    {hasActiveFilters && (
                        <button 
                            className={styles.clearAllButton}
                            onClick={clearAllFilters}
                        >
                            Alle Filter zurücksetzen
                        </button>
                    )}
                </div>

                {/* Ergebnis-Info */}
                <div className={styles.resultInfo}>
                    <p>
                        {filteredImmobilien.length} {filteredImmobilien.length === 1 ? 'Immobilie' : 'Immobilien'} gefunden
                    </p>
                </div>

                {/* Immobilien-Grid */}
                <div className={styles.immobilienGrid}>
                    {filteredImmobilien.length > 0 ? (
                        filteredImmobilien.map((immo) => (
                            <div key={immo['@id']} id={`immo-${immo['@id']}`}>
                                <CardImmo 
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
        </section>
    )
}