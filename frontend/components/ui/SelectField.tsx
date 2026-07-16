// Author: Nadja Müller
// Select Field Component (Dropdown)

'use client'

// Imports
import { useState, useRef } from 'react'
import { SelectFieldProps } from '@/types/selectField'
import styles from './SelectField.module.css'


export default function SelectField({ label, name, options, required, value, onChange, showError }: SelectFieldProps) {
    const [internalValue, setInternalValue] = useState('')
    const [focused, setFocused] = useState(false)
    const selectRef = useRef<HTMLSelectElement>(null)

    const currentValue = value !== undefined ? value : internalValue
    const isEmpty = currentValue === ''
    const isActive = focused || !isEmpty

    const handleChange = (val: string) => {
        if (onChange) {
            onChange(val)
        } else {
            setInternalValue(val)
        }
    }

    const validationError = showError && required && isEmpty ? `${label} ist erforderlich` : ''

    return (
        <div
            className={`${styles.selectField} ${focused ? styles.focused : ''} ${validationError ? styles.hasError : ''}`}
            onClick={() => selectRef.current?.focus()}
        >
            <span className={`${styles.label} ${isActive ? styles.labelActive : ''} ${validationError ? styles.labelError : ''}`}>
                {label}{required && ' *'}
            </span>
            <select
                ref={selectRef}
                className={`${styles.select} ${isEmpty ? styles.placeholder : ''}`}
                name={name}
                value={currentValue}
                onChange={(e) => handleChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                required={required}
            >
                <option value="" disabled hidden></option>
                {options.map((option) => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>
            {validationError && <span className={styles.errorMessage}>{validationError}</span>}
        </div>
    )
}
