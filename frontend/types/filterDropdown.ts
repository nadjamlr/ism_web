export type FilterDropdownProps = {
    label: string
    type: 'location' | 'price' | 'size' | 'rooms' | 'date' | 'features'
    value: any
    onChange: (value: any) => void
    onClear: () => void
}