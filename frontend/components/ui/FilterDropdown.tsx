// Filter Dropdown Component
// Author: Nadja Müller


'use client'


// Imports
import { useState, useRef, useEffect } from 'react'
import styles from './FilterDropdown.module.css'
import { FilterDropdownProps } from '@/types/filterDropdown'


export default function FilterDropdown({ label, type, value, onChange, onClear }: FilterDropdownProps) {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    // Schließen bei Click außerhalb
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // Prüfe ob Filter aktiv ist
    const isActive = () => {
        if (type === 'location') return value.length > 0
        if (type === 'features') return Object.values(value).some((v) => v !== null)
        if (Array.isArray(value)) return value[0] !== null || value[1] !== null
        return value !== null
    }

    const renderContent = () => {
        switch (type) {
            case 'location':
                return (
                    <div className={styles.dropdownContent}>
                        <h4>Standort wählen</h4>
                        <input
                            type="text"
                            placeholder="Ort eingeben und Enter drücken..."
                            className={styles.locationInput}
                            onKeyDown={(e) => {
                                if (e.key !== 'Enter') return
                                e.preventDefault()
                                const input = e.currentTarget
                                const val = input.value.trim()
                                if (val && !value.includes(val)) {
                                    onChange([...value, val])
                                }
                                input.value = ''
                            }}
                        />
                        {value.length > 0 && (
                            <div className={styles.locationTags}>
                                {value.map((loc: string) => (
                                    <span key={loc} className={styles.locationTag}>
                                        {loc}
                                        <button
                                            type="button"
                                            onClick={() => onChange(value.filter((v: string) => v !== loc))}
                                            aria-label={`${loc} entfernen`}
                                        >
                                            ✕
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}
                        {['München', 'Vaterstetten', 'Markt Schwaben', 'Zorneding', 'Haidhausen', 'Bogenhausen'].map(loc => (
                            <label key={loc} className={styles.checkbox}>
                                <input
                                    type="checkbox"
                                    checked={value.includes(loc)}
                                    onChange={(e) => {
                                        if (e.target.checked) {
                                            onChange([...value, loc])
                                        } else {
                                            onChange(value.filter((v: string) => v !== loc))
                                        }
                                    }}
                                />
                                <span>{loc}</span>
                            </label>
                        ))}
                    </div>
                )

            case 'price':
                return (
                    <div className={styles.dropdownContent}>
                        <h4>Preis (€)</h4>
                        <div className={styles.rangeInputs}>
                            <input
                                type="number"
                                placeholder="Min"
                                value={value[0] || ''}
                                onChange={(e) => onChange([e.target.value ? parseInt(e.target.value) : null, value[1]])}
                            />
                            <span>–</span>
                            <input
                                type="number"
                                placeholder="Max"
                                value={value[1] || ''}
                                onChange={(e) => onChange([value[0], e.target.value ? parseInt(e.target.value) : null])}
                            />
                        </div>
                        <div className={styles.quickOptions}>
                            <button onClick={() => onChange([null, 1000])}>bis 1.000 €</button>
                            <button onClick={() => onChange([1000, 2000])}>1.000 - 2.000 €</button>
                            <button onClick={() => onChange([2000, 3000])}>2.000 - 3.000 €</button>
                            <button onClick={() => onChange([3000, null])}>ab 3.000 €</button>
                        </div>
                    </div>
                )

            case 'size':
                return (
                    <div className={styles.dropdownContent}>
                        <h4>Wohnfläche (m²)</h4>
                        <div className={styles.rangeInputs}>
                            <input
                                type="number"
                                placeholder="Min"
                                value={value[0] || ''}
                                onChange={(e) => onChange([e.target.value ? parseInt(e.target.value) : null, value[1]])}
                            />
                            <span>–</span>
                            <input
                                type="number"
                                placeholder="Max"
                                value={value[1] || ''}
                                onChange={(e) => onChange([value[0], e.target.value ? parseInt(e.target.value) : null])}
                            />
                        </div>
                        <div className={styles.quickOptions}>
                            <button onClick={() => onChange([null, 50])}>bis 50 m²</button>
                            <button onClick={() => onChange([50, 100])}>50 - 100 m²</button>
                            <button onClick={() => onChange([100, 150])}>100 - 150 m²</button>
                            <button onClick={() => onChange([150, null])}>ab 150 m²</button>
                        </div>
                    </div>
                )

            case 'rooms':
                return (
                    <div className={styles.dropdownContent}>
                        <h4>Anzahl Zimmer</h4>
                        <div className={styles.buttonGroup}>
                            {[1, 2, 3, 4, 5, 6].map(num => (
                                <button
                                    key={num}
                                    className={value === num ? styles.active : ''}
                                    onClick={() => onChange(value === num ? null : num)}
                                >
                                    {num}+
                                </button>
                            ))}
                        </div>
                    </div>
                )

            case 'date':
                return (
                    <div className={styles.dropdownContent}>
                        <h4>Einzugsdatum</h4>
                        <input
                            type="date"
                            value={value || ''}
                            onChange={(e) => onChange(e.target.value || null)}
                            className={styles.dateInput}
                        />
                        <div className={styles.quickOptions}>
                            <button onClick={() => onChange('sofort')}>Sofort</button>
                            <button onClick={() => onChange('30-tage')}>In 30 Tagen</button>
                            <button onClick={() => onChange('60-tage')}>In 60 Tagen</button>
                        </div>
                    </div>
                )

            case 'features':
                return (
                    <div className={styles.dropdownContent}>
                        <h4>Ausstattung</h4>
                        {[
                            { key: 'balcony', label: 'Balkon' },
                            { key: 'garden', label: 'Garten' },
                            { key: 'parking', label: 'Stellplatz' },
                            { key: 'lift', label: 'Aufzug' },
                            { key: 'cellar', label: 'Keller' },
                            { key: 'guestToilet', label: 'Gäste-WC' },
                        ].map(({ key, label: featureLabel }) => (
                            <label key={key} className={styles.checkbox}>
                                <input
                                    type="checkbox"
                                    checked={value[key] === true}
                                    onChange={(e) => onChange({ ...value, [key]: e.target.checked ? true : null })}
                                />
                                <span>{featureLabel}</span>
                            </label>
                        ))}
                    </div>
                )
        }
    }

    return (
        <div className={styles.filterDropdown} ref={dropdownRef}>
            <div className={`${styles.filterButton} ${isActive() ? styles.active : ''}`}>
                <button
                    type="button"
                    className={styles.filterButtonMain}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span>{label}</span>
                </button>
                {isActive() && (
                    <button
                        type="button"
                        className={styles.clearButton}
                        onClick={(e) => {
                            e.stopPropagation()
                            onClear()
                        }}
                    >
                        ✕
                    </button>
                )}
            </div>

            {isOpen && (
                <div className={styles.dropdown}>
                    {renderContent()}
                </div>
            )}
        </div>
    )
}