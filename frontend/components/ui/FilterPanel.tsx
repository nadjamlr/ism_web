// Extended Filter Panel
// Author: Nadja Müller

'use client'

import { useState } from 'react'
import styles from './FilterPanel.module.css'

type FilterPanelValues = {
    minPrice: number
    maxPrice: number
    rooms: number | null
    minSize: number
    maxSize: number
}

interface FilterPanelProps {
    isOpen: boolean
    onClose: () => void
    onApply: (filters: FilterPanelValues) => void
}

export default function FilterPanel({ isOpen, onClose, onApply }: FilterPanelProps) {
    const [priceRange, setPriceRange] = useState([0, 5000])
    const [rooms, setRooms] = useState<number | null>(null)
    const [size, setSize] = useState([0, 300])

    const handleApply = () => {
        onApply({
            minPrice: priceRange[0],
            maxPrice: priceRange[1],
            rooms,
            minSize: size[0],
            maxSize: size[1],
        })
        onClose()
    }

    if (!isOpen) return null

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h3>Mehr Filter</h3>
                    <button onClick={onClose} className={styles.closeButton}>✕</button>
                </div>

                <div className={styles.filterGroup}>
                    <label>Preis (€ / Monat)</label>
                    <div className={styles.rangeContainer}>
                        <input 
                            type="range"
                            min="0"
                            max="5000"
                            step="100"
                            value={priceRange[0]}
                            onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                            className={styles.rangeInput}
                        />
                        <input 
                            type="range"
                            min="0"
                            max="5000"
                            step="100"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                            className={styles.rangeInput}
                        />
                    </div>
                    <div className={styles.rangeLabels}>
                        <span>{priceRange[0]} €</span>
                        <span>{priceRange[1]} €</span>
                    </div>
                </div>

                <div className={styles.filterGroup}>
                    <label>Zimmer</label>
                    <div className={styles.buttonGroup}>
                        {[1, 2, 3, 4, 5].map((num) => (
                            <button
                                key={num}
                                className={`${styles.roomButton} ${rooms === num ? styles.active : ''}`}
                                onClick={() => setRooms(rooms === num ? null : num)}
                            >
                                {num}+
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.filterGroup}>
                    <label>Wohnfläche (m²)</label>
                    <div className={styles.rangeContainer}>
                        <input 
                            type="range"
                            min="0"
                            max="300"
                            step="10"
                            value={size[0]}
                            onChange={(e) => setSize([+e.target.value, size[1]])}
                            className={styles.rangeInput}
                        />
                        <input 
                            type="range"
                            min="0"
                            max="300"
                            step="10"
                            value={size[1]}
                            onChange={(e) => setSize([size[0], +e.target.value])}
                            className={styles.rangeInput}
                        />
                    </div>
                    <div className={styles.rangeLabels}>
                        <span>{size[0]} m²</span>
                        <span>{size[1]} m²</span>
                    </div>
                </div>

                <button className={styles.applyButton} onClick={handleApply}>
                    Filter anwenden
                </button>
            </div>
        </div>
    )
}