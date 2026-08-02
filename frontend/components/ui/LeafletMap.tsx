// Leaflet Map (client-only, loaded via a single dynamic import from SearchMap)
// Author: Nadja Müller

'use client'

import { useEffect } from 'react'
import L from 'leaflet'
import { MapContainer, TileLayer, Marker, Popup, AttributionControl, useMapEvents } from 'react-leaflet'
import CardInMap from './Cards/CardInMap'
import MapZoomControls from './MapZoomControls'
import { ImmobilienProps } from '@/types/immobilie'
import styles from './SearchMap.module.css'

const redIcon = L.icon({
    iconUrl: '/icons/map-marker-red.svg',
    iconSize: [32, 42],
    iconAnchor: [16, 42],
    popupAnchor: [0, -38],
})

type LeafletMapProps = {
    center: [number, number]
    immobilien: ImmobilienProps[]
    onMarkerClick?: (id: string) => void
    onBoundsChange?: (bounds: L.LatLngBounds) => void
}

// Meldet den aktuell sichtbaren Kartenausschnitt nach oben (Pan + Zoom enden beide mit "moveend")
function MapBoundsWatcher({ onBoundsChange }: { onBoundsChange?: (bounds: L.LatLngBounds) => void }) {
    const map = useMapEvents({
        moveend: () => onBoundsChange?.(map.getBounds()),
    })

    useEffect(() => {
        onBoundsChange?.(map.getBounds())
    }, [map, onBoundsChange])

    return null
}

export default function LeafletMap({ center, immobilien, onMarkerClick, onBoundsChange }: LeafletMapProps) {
    return (
        <MapContainer
            center={center}
            zoom={11}
            className={styles.map}
            scrollWheelZoom={true}
            zoomControl={false}
            attributionControl={false}
        >
            <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />
            <AttributionControl position="bottomright" prefix={false} />

            {immobilien.filter((immo) => immo.address.geoCoordinates?.latitude && immo.address.geoCoordinates?.longitude).map((immo) => (
                <Marker
                    key={immo['@id']}
                    position={[immo.address.geoCoordinates.latitude, immo.address.geoCoordinates.longitude]}
                    icon={redIcon}
                    eventHandlers={{
                        click: () => onMarkerClick?.(immo['@id'])
                    }}
                >
                    <Popup>
                        <CardInMap immobilie={immo} />
                    </Popup>
                </Marker>
            ))}

            <MapBoundsWatcher onBoundsChange={onBoundsChange} />
            <MapZoomControls />
        </MapContainer>
    )
}
