// Filter Button Component
// Author: Nadja Müller

'use client'

import { useState } from 'react'
import styles from './ButtonFilter.module.css'

interface ButtonFilterProps {
    text: string
    icon?: string
    value?: string
    onRemove?: () => void
}

export default function ButtonFilter({ text, icon, value, onRemove }: ButtonFilterProps) {
    return (
        <button className={styles.filterButton}>
            <span>{text}</span>
            {onRemove && (
                <button 
                    className={styles.removeButton}
                    onClick={(e) => {
                        e.stopPropagation()
                        onRemove()
                    }}
                >
                    ✕
                </button>
            )}
        </button>
    )
}