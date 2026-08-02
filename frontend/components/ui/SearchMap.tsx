// Interactive Map Component
// Author: Nadja Müller

'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import styles from './SearchMap.module.css'
import { SearchMapProps } from '@/types/searchMap'

const LeafletMap = dynamic(
  () => import('./LeafletMap'),
  { ssr: false }
)


export default function SearchMap({ immobilien, onMarkerClick, onBoundsChange }: SearchMapProps) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        // Nur nach dem Client-Mount rendern (Leaflet benötigt `window`, SSR-Mismatch vermeiden)
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true)
    }, [])

    if (!mounted) {
        return <div className={styles.mapPlaceholder}>Karte wird geladen...</div>
    }

    const firstCoordinates = immobilien.find((immo) => immo.address.geoCoordinates?.latitude && immo.address.geoCoordinates?.longitude)?.address.geoCoordinates

    const center: [number, number] = firstCoordinates
        ? [firstCoordinates.latitude, firstCoordinates.longitude]
        : [48.1351, 11.5820]

    return (
        <div className={styles.mapContainer}>
            <LeafletMap
                center={center}
                immobilien={immobilien}
                onMarkerClick={onMarkerClick}
                onBoundsChange={onBoundsChange}
            />
        </div>
    )
}
