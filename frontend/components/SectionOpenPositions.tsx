// Author: Nadja Müller
// Section Open Positions

'use client'

// Imports
import { useRef, useEffect } from 'react'
import Link from 'next/link'
import styles from './SectionOpenPositions.module.css'
import { SectionOpenPositionsProps } from '@/types/openPosition'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)


export default function SectionOpenPositions({ heading = 'Offene Stellen', positions }: SectionOpenPositionsProps) {
    const sectionRef = useRef<HTMLDivElement>(null)
    const cardRefs = useRef<HTMLAnchorElement[]>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                cardRefs.current,
                {
                    y: 50,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.15,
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
            <div className={styles.sectionOpenPositions}>
                <h2>{heading}</h2>

                <div className={styles.positions}>
                    {positions.map((position, index) => (
                        <Link
                            href={`/mueller/karriere/${position.id}`}
                            className={styles.card}
                            key={position.id}
                            ref={(el) => { if (el) cardRefs.current[index] = el }}
                        >
                            <div className={styles.cardHeader}>
                                <h3 className={styles.title}>{position.title}</h3>
                                <div className={styles.tags}>
                                    <span className={styles.tag}>{position.type}</span>
                                    <span className={styles.tag}>{position.location}</span>
                                </div>
                            </div>
                            <p className={styles.description}>{position.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
