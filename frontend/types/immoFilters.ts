export type ImmoFilters = {
    locations: string[]
    minPrice: number | null
    maxPrice: number | null
    minSize: number | null
    maxSize: number | null
    rooms: number | null
    moveInDate: string | null
    hasBalcony: boolean | null
    hasGarden: boolean | null
    hasParking: boolean | null
    hasLift: boolean | null
    hasCellar: boolean | null
    hasGuestToilet: boolean | null
}

export const defaultImmoFilters: ImmoFilters = {
    locations: [],
    minPrice: null,
    maxPrice: null,
    minSize: null,
    maxSize: null,
    rooms: null,
    moveInDate: null,
    hasBalcony: null,
    hasGarden: null,
    hasParking: null,
    hasLift: null,
    hasCellar: null,
    hasGuestToilet: null,
}
