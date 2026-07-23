// Author: Nadja Müller
// Shared filter bar for SectionImmoSearch (map) and SectionImmoSearch2 (grid)

import styles from './SectionImmoSearchFilterBar.module.css'
import FilterDropdown from './ui/FilterDropdown'
import { SectionImmoSearchFilterBarProps } from '@/types/sectionImmoSearchFilterBar'


export default function SectionImmoSearchFilterBar({
    filters,
    updateFilter,
    clearFilter,
    clearAllFilters,
    hasActiveFilters,
    resultCount,
    viewToggle,
}: SectionImmoSearchFilterBarProps) {
    return (
        <div className={styles.filterBar}>
            <div className={styles.filters}>
                <FilterDropdown
                    label="Standort"
                    type="location"
                    value={filters.locations}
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
                    label="Ausstattung"
                    type="features"
                    value={{
                        balcony: filters.hasBalcony,
                        garden: filters.hasGarden,
                        parking: filters.hasParking,
                        lift: filters.hasLift,
                        cellar: filters.hasCellar,
                        guestToilet: filters.hasGuestToilet,
                    }}
                    onChange={({ balcony, garden, parking, lift, cellar, guestToilet }) => {
                        updateFilter('hasBalcony', balcony)
                        updateFilter('hasGarden', garden)
                        updateFilter('hasParking', parking)
                        updateFilter('hasLift', lift)
                        updateFilter('hasCellar', cellar)
                        updateFilter('hasGuestToilet', guestToilet)
                    }}
                    onClear={() => {
                        clearFilter('hasBalcony')
                        clearFilter('hasGarden')
                        clearFilter('hasParking')
                        clearFilter('hasLift')
                        clearFilter('hasCellar')
                        clearFilter('hasGuestToilet')
                    }}
                />

                {hasActiveFilters && (
                    <button
                        className={styles.clearAllButton}
                        onClick={clearAllFilters}
                    >
                        Alle Filter zurücksetzen
                    </button>
                )}

                {viewToggle && (
                    <div className={styles.viewToggleSlot}>
                        {viewToggle}
                    </div>
                )}
            </div>

            <div className={styles.resultInfo}>
                <p>
                    {resultCount} {resultCount === 1 ? 'Immobilie' : 'Immobilien'} gefunden
                </p>
            </div>
        </div>
    )
}
