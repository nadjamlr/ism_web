// Interactive Map Component
// Author: Nadja Müller

'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import styles from './SearchMap.module.css'
import CardInMap from './Cards/CardInMap'
import { SearchMapProps } from '@/types/searchMap'

const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
)

const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
)

const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
)

const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
)


export default function SearchMap({ immobilien, onMarkerClick, selectedId }: SearchMapProps) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        // Leaflet Icon Fix
        if (typeof window !== 'undefined') {
            import('leaflet').then((L) => {
                delete (L.Icon.Default.prototype as any)._getIconUrl
                L.Icon.Default.mergeOptions({
                    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
                    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
                })
            })
        }
    }, [])

    if (!mounted) {
        return <div className={styles.mapPlaceholder}>Karte wird geladen...</div>
    }

    const center: [number, number] = immobilien.length > 0 && immobilien[0].address.geoCoordinates.latitude && immobilien[0].address.geoCoordinates.longitude
        ? [immobilien[0].address.geoCoordinates.latitude, immobilien[0].address.geoCoordinates.longitude]
        : [48.1351, 11.5820]

    return (
        <div className={styles.mapContainer}>
            <MapContainer
                center={center}
                zoom={11}
                className={styles.map}
                scrollWheelZoom={true}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                
                {immobilien.map((immo) => (
                    <Marker
                        key={immo['@id']}
                        position={[immo.address.geoCoordinates.latitude, immo.address.geoCoordinates.longitude]}
                        eventHandlers={{
                            click: () => onMarkerClick?.(immo['@id'])
                        }}
                    >
                        <Popup>
                            <CardInMap immobilie={immo} />
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
            
            {/* Zoom Controls */}
            <div className={styles.zoomControls}>
                <button className={styles.zoomButton}>🔍+</button>
                <button className={styles.zoomButton}>🔍−</button>
            </div>
        </div>
    )
}