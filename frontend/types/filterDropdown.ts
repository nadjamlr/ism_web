// Value shape varies by `type` (string[], [number, number], object, ...); a precise
// discriminated union would require restructuring every call site.
/* eslint-disable @typescript-eslint/no-explicit-any */
export type FilterDropdownProps = {
    label: string
    type: 'location' | 'price' | 'size' | 'rooms' | 'date' | 'features'
    value: any
    onChange: (value: any) => void
    onClear: () => void
}
/* eslint-enable @typescript-eslint/no-explicit-any */