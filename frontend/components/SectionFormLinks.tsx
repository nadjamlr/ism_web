// Author: Nadja Müller
// Section Form Links - Text left, two cards (Bewertung + Kontakt) right

'use client'

// Imports
import { useRef, useEffect } from 'react'
import Link from 'next/link'
import styles from './SectionFormLinks.module.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)


export default function SectionFormLinks() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const cardRefs = useRef<HTMLAnchorElement[]>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                textRef.current,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 50%',
                        toggleActions: 'play none none none',
                    },
                }
            )

            gsap.fromTo(
                cardRefs.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    delay: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 50%',
                        toggleActions: 'play none none none',
                    },
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className={styles.sectionFrame} ref={sectionRef}>
            <div className={styles.sectionFormLinks}>

                <div className={styles.textLeft} ref={textRef}>
                    <h2 className={styles.heading}>Mehr infos?</h2>
                    <p className={styles.paragraph}>Sie wollen mehr Infos?</p>
                </div>

                <div className={styles.cards}>
                    <Link
                        href="/bewertung"
                        className={styles.card}
                        ref={(el) => { if (el) cardRefs.current[0] = el }}
                    >
                        <h3 className={styles.cardTitle}>Immobilie bewerten</h3>
                        <p className={styles.cardDescription}>
                            Lassen Sie Ihre Immobilie kostenlos und unverbindlich von unseren Experten bewerten.
                        </p>
                    </Link>

                    <Link
                        href="/mueller/kontakt"
                        className={styles.card}
                        ref={(el) => { if (el) cardRefs.current[1] = el }}
                    >
                        <h3 className={styles.cardTitle}>Kontakt aufnehmen</h3>
                        <p className={styles.cardDescription}>
                            Haben Sie Fragen? Nehmen Sie direkt Kontakt mit uns auf.
                        </p>
                    </Link>
                </div>

            </div>
        </section>
    )
}
