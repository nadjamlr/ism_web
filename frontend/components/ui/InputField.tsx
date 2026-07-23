// Author: Nadja Müller
// Input Field Component

'use client'

// Imports
import { useState, useRef } from 'react'
import { InputFieldProps } from '@/types/inputField'
import styles from './InputField.module.css'


export default function InputField({ label, name, type = 'text', required, multiline, value, onChange, error, showError }: InputFieldProps) {
    const [internalValue, setInternalValue] = useState('')
    const [focused, setFocused] = useState(false)
    const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

    const currentValue = value !== undefined ? value : internalValue
    const isEmpty = currentValue.length === 0
    const isActive = focused || !isEmpty

    const handleChange = (val: string) => {
        if (onChange) {
            onChange(val)
        } else {
            setInternalValue(val)
        }
    }

    const validate = (): string => {
        if (required && currentValue.trim().length === 0) {
            return `${label} ist erforderlich`
        }
        if (!isEmpty && type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentValue)) {
            return 'Bitte eine gültige E-Mail-Adresse eingeben'
        }
        if (!isEmpty && type === 'tel' && !/^[\d\s\-+()]+$/.test(currentValue)) {
            return 'Bitte eine gültige Telefonnummer eingeben'
        }
        if (!isEmpty && type === 'number' && isNaN(Number(currentValue))) {
            return 'Bitte eine gültige Zahl eingeben'
        }
        return ''
    }

    const validationError = showError ? (error || validate()) : ''

    const sharedProps = {
        name,
        value: currentValue,
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleChange(e.target.value),
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        required,
    }

    return (
        <div
            className={`${styles.inputField} ${focused ? styles.focused : ''} ${validationError ? styles.hasError : ''}`}
            onClick={() => inputRef.current?.focus()}
        >
            <span className={`${styles.label} ${isActive ? styles.labelActive : ''} ${validationError ? styles.labelError : ''}`}>
                {label}{required && ' *'}
            </span>
            {multiline ? (
                <textarea
                    ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                    className={`${styles.input} ${styles.textarea} ${focused && isEmpty ? styles.hideCaret : ''}`}
                    rows={4}
                    {...sharedProps}
                />
            ) : (
                <input
                    ref={inputRef as React.RefObject<HTMLInputElement>}
                    className={`${styles.input} ${focused && isEmpty ? styles.hideCaret : ''}`}
                    type={type}
                    {...sharedProps}
                />
            )}
            {focused && isEmpty && <span className={styles.cursor} />}
            {validationError && <span className={styles.errorMessage}>{validationError}</span>}
        </div>
    )
}
