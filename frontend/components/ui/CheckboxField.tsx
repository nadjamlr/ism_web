// Author: Nadja Müller
// Checkbox Field Component (Toggle)

'use client'

// Imports
import { useState } from 'react'
import { CheckboxFieldProps } from '@/types/checkboxField'
import styles from './CheckboxField.module.css'


export default function CheckboxField({ label, name, required, checked, onChange, showError }: CheckboxFieldProps) {
    const [internalChecked, setInternalChecked] = useState(false)

    const isChecked = checked !== undefined ? checked : internalChecked

    const handleChange = (val: boolean) => {
        if (onChange) {
            onChange(val)
        } else {
            setInternalChecked(val)
        }
    }

    const validationError = showError && required && !isChecked ? 'Diese Zustimmung ist erforderlich' : ''

    return (
        <div className={styles.checkboxField}>
            <label className={styles.wrapper}>
                <input
                    className={styles.input}
                    type="checkbox"
                    name={name}
                    checked={isChecked}
                    onChange={(e) => handleChange(e.target.checked)}
                    required={required}
                />
                <span className={`${styles.toggle} ${validationError ? styles.toggleError : ''}`} />
                <span className={styles.label}>
                    <p>{label}{required && ' *'}</p>
                </span>
            </label>
            {validationError && <span className={styles.errorMessage}>{validationError}</span>}
        </div>
    )
}
