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
        <div className={styles.dropdown}>
            <button
                className={styles.heading}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
            >
                <h5>{heading}</h5>
            </button>

            {/* Desktop: rein über CSS :hover sichtbar. Touch/Mobil: über die
                .menuOpen-Klasse per Klick-State - dadurch feuern Hover- und
                Click-Logik nie gegeneinander (Touch löst beide Events aus). */}
            <ul className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`}>
                {subheadings.map((subheading, index) => (
                    <li key={index} className={styles.menuItem}>
                        <Link href={subheading.link} onClick={() => setIsOpen(false)}>
                            <h4>{subheading.label}</h4>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}