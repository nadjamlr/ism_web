// Author: Nadja Müller
// Section Numbers with GSAP count-up animation

'use client'

// Imports
import { Fragment, useRef, useEffect } from 'react'
import styles from './SectionNumbers.module.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)


const numbers = [
    { value: 10, suffix: '+', label: 'Jahre Erfahrung' },
    { value: 2432, suffix: '+', label: 'Zufriedene Kunden' },
    { value: 1100, suffix: '+', label: 'Verkaufte Immobilien' },
    { value: 2800, suffix: '+', label: 'Vermietete Immobilien' },
]

function formatNumber(n: number): string {
    return n.toLocaleString('de-DE')
}

export default function SectionNumbers() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const numberRefs = useRef<HTMLHeadingElement[]>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            numbers.forEach((item, index) => {
                const el = numberRefs.current[index]
                if (!el) return

                const obj = { val: 0 }

                gsap.to(obj, {
                    val: item.value,
                    duration: 2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 50%',
                        toggleActions: 'play none none none',
                    },
                    onUpdate: () => {
                        el.textContent = formatNumber(Math.round(obj.val)) + item.suffix
                    },
                })
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <div className={styles.sectionNumbers} ref={sectionRef}>

            {numbers.map((item, index) => (
                <Fragment key={index}>
                    {index > 0 && <div className={styles.divider} />}
                    <div className={styles.sectionNumber}>
                        <h1
                            className={styles.Number}
                            ref={(el) => { if (el) numberRefs.current[index] = el }}
                        >
                            0{item.suffix}
                        </h1>
                        <h3 className={styles.NumberHeading}>{item.label}</h3>
                    </div>
                </Fragment>
            ))}

        </div>
    )
}
