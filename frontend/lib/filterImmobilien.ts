import { ImmobilienProps } from '@/types/immobilie'
import { ImmoFilters } from '@/types/immoFilters'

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

const hasParkingSpace = (immo: ImmobilienProps): boolean =>
    !!immo.parkingSpaceType && immo.parkingSpaceType !== 'NONE'

export function filterImmobilien(
    immobilien: ImmobilienProps[],
    immotype: string | undefined,
    filters: ImmoFilters
): ImmobilienProps[] {
    return immobilien.filter((immo) => {
        const immoType = getImmoType(immo['@xsi.type'])
        if (immotype && immoType !== immotype) return false

        if (filters.locations.length > 0) {
            const locationMatch = filters.locations.some(loc =>
                immo.address.city.includes(loc) ||
                immo.address.quarter?.includes(loc)
            )
            if (!locationMatch) return false
        }

        if (filters.minPrice !== null || filters.maxPrice !== null) {
            const price = getPrice(immo)
            if (price === null) return true // "auf Anfrage" immer anzeigen
            if (filters.minPrice !== null && price < filters.minPrice) return false
            if (filters.maxPrice !== null && price > filters.maxPrice) return false
        }

        if (immo.livingSpace) {
            if (filters.minSize !== null && immo.livingSpace < filters.minSize) return false
            if (filters.maxSize !== null && immo.livingSpace > filters.maxSize) return false
        }

        if (filters.rooms !== null && immo.numberOfRooms) {
            if (immo.numberOfRooms < filters.rooms) return false
        }

        if (filters.hasBalcony === true && !immo.balcony) return false
        if (filters.hasGarden === true && !immo.garden) return false
        if (filters.hasParking === true && !hasParkingSpace(immo)) return false
        if (filters.hasLift === true && !immo.lift) return false
        if (filters.hasCellar === true && !immo.cellar) return false
        if (filters.hasGuestToilet === true && !immo.guestToilet) return false

        return true
    })
}
