import { ImmobilienProps } from "./immobilie"

export type SearchMapProps ={
    immobilien: ImmobilienProps[]
    onMarkerClick?: (id: string) => void
    selectedId?: number | null
}