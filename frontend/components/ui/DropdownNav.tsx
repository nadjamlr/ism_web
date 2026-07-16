// Dropdown in Nav Menu
// Author: Nadja Müller


'use client'


// Imports
import { DropdownProps } from '@/types/dropdown'
import Link from 'next/link'
import styles from './DropdownNav.module.css'
import { useState } from 'react'


export default function DropdownNav({heading, subheadings}: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div 
            className={styles.dropdown}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button className={styles.heading}>
                <h5>{heading}</h5>
            </button>
            
            {isOpen && (
                <ul className={styles.menu}>
                    {subheadings.map((subheading, index) => (
                        <li key={index} className={styles.menuItem}>
                            <Link href={subheading.link}>
                                <h4>{subheading.label}</h4>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}