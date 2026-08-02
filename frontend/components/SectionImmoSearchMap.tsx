// Author: Nadja Müller
// Immobilien Search Section (Karte)

'use client'

import { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import type { LatLngBounds } from 'leaflet'
import { SectionImmoSearchProps } from '@/types/sectionImmoSearch'
import styles from './SectionImmoSearchMap.module.css'
import CardImmoSearch from './ui/Cards/CardImmoMap'
import SearchMap from './ui/SearchMap'
import SectionImmoSearchFilterBar from './SectionImmoSearchFilterBar'
import { useImmoFilters } from '@/lib/useImmoFilters'
import { filterImmobilien } from '@/lib/filterImmobilien'

type GeoCoordinates = { latitude: number; longitude: number }

const VISIBLE_CARDS = 3
const CARD_GAP_PX = 16 // entspricht .immobilien { gap: 1rem }
const LIST_PADDING_PX = 48 // entspricht .immobilien { padding: 1.5rem ... } (oben + unten)

export default function SectionImmoSearchMap({ immotype, immobilien, viewToggle }: SectionImmoSearchProps) {
    const [selectedImmoId, setSelectedImmoId] = useState<string | null>(null)
    const [mapBounds, setMapBounds] = useState<LatLngBounds | null>(null)
    const [sectionHeight, setSectionHeight] = useState<number | null>(null)
    const firstCardRef = useRef<HTMLDivElement>(null)
    const { filters, updateFilter, clearFilter, clearAllFilters, hasActiveFilters } = useImmoFilters()

    const filteredImmobilien = useMemo(
        () => filterImmobilien(immobilien, immotype, filters),
        [immobilien, immotype, filters]
    )

    // Die Listen-Ansicht liefert keine Koordinaten - für die Karte holen wir sie
    // gezielt pro Immobilie nach und cachen sie über die Sitzung hinweg, damit ein
    // Filterwechsel nicht jedes Mal dieselben IDs erneut abfragt.
    const [coordsById, setCoordsById] = useState<Map<string, GeoCoordinates>>(new Map())

    useEffect(() => {
        const missingIds = filteredImmobilien
            .filter((immo) => !immo.address.geoCoordinates?.latitude && !coordsById.has(immo['@id']))
            .map((immo) => immo['@id'])

        if (missingIds.length === 0) return

        let cancelled = false

        fetch(`/api/immoscout/coordinates?ids=${missingIds.join(',')}`)
            .then((res) => res.json())
            .then((data: Record<string, GeoCoordinates>) => {
                if (cancelled) return
                setCoordsById((prev) => {
                    const next = new Map(prev)
                    for (const [id, coords] of Object.entries(data)) next.set(id, coords)
                    return next
                })
            })
            .catch((error) => console.error('Koordinaten konnten nicht geladen werden:', error))

        return () => { cancelled = true }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filteredImmobilien])

    const immobilienMitKoordinaten = useMemo(() => filteredImmobilien.map((immo) =>
        immo.address.geoCoordinates?.latitude
            ? immo
            : coordsById.has(immo['@id'])
                ? { ...immo, address: { ...immo.address, geoCoordinates: coordsById.get(immo['@id'])! } }
                : immo
    ), [filteredImmobilien, coordsById])

    // Nur die Liste links auf den sichtbaren Kartenausschnitt beschränken -
    // die Marker auf der Karte selbst zeigen weiterhin alle gefilterten Immobilien.
    const visibleImmobilien = useMemo(() => {
        if (!mapBounds) return immobilienMitKoordinaten
        return immobilienMitKoordinaten.filter((immo) =>
            immo.address.geoCoordinates?.latitude && immo.address.geoCoordinates?.longitude &&
            mapBounds.contains([immo.address.geoCoordinates.latitude, immo.address.geoCoordinates.longitude])
        )
    }, [immobilienMitKoordinaten, mapBounds])

    const hasVisibleCards = visibleImmobilien.length > 0

    // Höhe von Karte + Liste an die tatsächlich gerenderte Höhe von 3 Karten koppeln
    // (die Kartenhöhe ist durch aspect-ratio nicht fix, daher per ResizeObserver gemessen).
    useEffect(() => {
        const card = firstCardRef.current
        if (!card) return

        // Unterhalb des Breakpoints stapelt sich das Layout (siehe CSS) - dort greift
        // die feste Höhe aus der Media Query statt der berechneten 3-Karten-Höhe.
        const updateHeight = () => {
            if (window.innerWidth <= 1024) {
                setSectionHeight((prev) => (prev === null ? prev : null))
                return
            }
            const next = card.offsetHeight * VISIBLE_CARDS + CARD_GAP_PX * (VISIBLE_CARDS - 1) + LIST_PADDING_PX
            // Nur bei echter Änderung aktualisieren - verhindert eine Endlosschleife/Flackern,
            // falls das Erscheinen/Verschwinden der Scrollbar die Kartenbreite (und damit über
            // aspect-ratio die Höhe) minimal beeinflusst.
            setSectionHeight((prev) => (prev !== null && Math.abs(prev - next) <= 1 ? prev : next))
        }

        updateHeight()
        const observer = new ResizeObserver(updateHeight)
        observer.observe(card)
        window.addEventListener('resize', updateHeight)
        return () => {
            observer.disconnect()
            window.removeEventListener('resize', updateHeight)
        }
    }, [hasVisibleCards])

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
                    viewToggle={viewToggle}
                />

                <div className={styles.immoSearchContent}>
                    <div
                        className={styles.immobilien}
                        style={sectionHeight ? { height: sectionHeight } : undefined}
                    >
                        {visibleImmobilien.length > 0 ? (
                            visibleImmobilien.map((immo, index) => (
                                <div
                                    key={immo['@id']}
                                    id={`immo-${immo['@id']}`}
                                    ref={index === 0 ? firstCardRef : undefined}
                                >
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

                    <div
                        className={styles.mapRight}
                        style={sectionHeight ? { height: sectionHeight } : undefined}
                    >
                        <SearchMap
                            immobilien={immobilienMitKoordinaten}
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
