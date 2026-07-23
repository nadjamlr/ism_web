// Author: Nadja Müller
// Section Service Item - one service, reveals itself on scroll

'use client'

// Imports
import { useRef, useEffect } from 'react'
import styles from './SectionServiceItem.module.css'
import { SectionServiceItemProps } from '@/types/sectionServiceItem'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)


export default function SectionServiceItem({ index, title, description }: SectionServiceItemProps) {
    const sectionRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 70%',
                        toggleActions: 'play none none none',
                    },
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className='section'>
            <div className={styles.sectionServiceItem} ref={sectionRef}>
                <div className={styles.content} ref={contentRef}>
                    <span className={styles.index}>{String(index).padStart(2, '0')}</span>
                    <div className={styles.text}>
                        <h3 className={styles.title}>{title}</h3>
                        <p className={styles.description}>{description}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
