// Header Navigation Menu
// Author Nadja Müller

'use client'

import styles from './HeaderNav.module.css'
import DropdownNav from '@/components/ui/DropdownNav'
import { HeaderNavProps } from '@/types/headerNav'
import navHeadings from '@/data/content/NavHeadings.json'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import Link from 'next/link'
import Image from 'next/image'
import LogoImage from '@/public/images/Logo.png'

export default function Header({}: HeaderNavProps) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const pathname = usePathname()
    const indicatorRef = useRef<HTMLDivElement>(null)
    const dropdownRefs = useRef<(HTMLDivElement | null)[]>([])
    const logoRef = useRef<HTMLAnchorElement>(null)
    const navContainerRef = useRef<HTMLDivElement>(null)

    // Menü beim Seitenwechsel schließen
    useEffect(() => {
        setIsMobileMenuOpen(false)
    }, [pathname])

    // Finde aktiven Index basierend auf URL (-1 = Logo/Home, 0+ = Dropdowns)
    const getActiveIndex = () => {
        if (pathname === '/') return -1 // Homepage = Logo aktiv
        
        return Object.values(navHeadings).findIndex((item) => 
            pathname.includes(item.heading.toLowerCase())
        )
    }
    
    const activeIndex = getActiveIndex()

    // GSAP Animation für den Indikator
    useEffect(() => {
        if (!indicatorRef.current || !navContainerRef.current) return

        const targetIndex = hoveredIndex !== null ? hoveredIndex : activeIndex
        
        let targetElement: HTMLElement | null = null
        
        if (targetIndex === -1 && logoRef.current) {
            targetElement = logoRef.current
        } else if (targetIndex >= 0 && dropdownRefs.current[targetIndex]) {
            targetElement = dropdownRefs.current[targetIndex]
        }

        if (targetElement) {
            const targetRect = targetElement.getBoundingClientRect()
            const containerRect = navContainerRef.current.getBoundingClientRect()
            
            const targetX = targetRect.left - containerRect.left
            const targetWidth = targetRect.width

            gsap.to(indicatorRef.current, {
                x: targetX,
                width: targetWidth,
                duration: 0.4,
                ease: "power2.out",
                opacity: 1
            })
        } else {
            // Verstecke Indikator wenn kein Ziel
            gsap.to(indicatorRef.current, {
                opacity: 0,
                duration: 0.2
            })
        }
    }, [hoveredIndex, activeIndex])

    
    return (
        <div>
            <nav className={styles.headernav}>
                <div className={styles.navContainer} ref={navContainerRef}>
                    <div 
                        ref={indicatorRef}
                        className={styles.activeIndicator}
                    />
                    
                    <Link 
                        href="/"
                        ref={logoRef}
                        className={styles.logo}
                        onMouseEnter={() => setHoveredIndex(-1)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <Image 
                            src={LogoImage}
                            alt="Immoservice Müller Logo"
                            fill
                            style={{ objectFit: 'contain' }}
                            priority
                        />
                    </Link>
                    
                    <button
                        type="button"
                        className={styles.menuToggle}
                        aria-label={isMobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
                        aria-expanded={isMobileMenuOpen}
                        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    >
                        <span className={`${styles.menuToggleBar} ${isMobileMenuOpen ? styles.menuToggleBarOpen : ''}`} />
                        <span className={`${styles.menuToggleBar} ${isMobileMenuOpen ? styles.menuToggleBarOpen : ''}`} />
                        <span className={`${styles.menuToggleBar} ${isMobileMenuOpen ? styles.menuToggleBarOpen : ''}`} />
                    </button>

                    <div className={`${styles.dropdowns} ${isMobileMenuOpen ? styles.dropdownsOpen : ''}`}>
                        {Object.values(navHeadings).map((item, index) => (
                            <div
                                key={index}
                                ref={(el) => { dropdownRefs.current[index] = el }}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <DropdownNav
                                    heading={item.heading}
                                    subheadings={item.subheadings}
                                    isActive={activeIndex === index}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </nav>
        </div>
    )
}