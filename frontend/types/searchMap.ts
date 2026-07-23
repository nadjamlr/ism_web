import type { LatLngBounds } from "leaflet"
import { ImmobilienProps } from "./immobilie"

export type SearchMapProps ={
    immobilien: ImmobilienProps[]
    onMarkerClick?: (id: string) => void
    onBoundsChange?: (bounds: LatLngBounds) => void
    selectedId?: string | null
}