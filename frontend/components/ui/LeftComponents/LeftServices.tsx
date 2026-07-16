// Author: Nadja Müller
// Left Services Section on Homepage

'use client'

// Imports
import { useRef, useEffect } from 'react'
import styles from './LeftServices.module.css'
import { LeftServicesProps } from '@/types/leftServices'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)


export default function LeftServices({ services }: LeftServicesProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const serviceRefs = useRef<HTMLDivElement[]>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                serviceRefs.current,
                {
                    x: -100,
                    opacity: 0
                },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 50%',
                        toggleActions: 'play none none none'
                    }
                }
            )
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className={styles.leftServices}>
            {services.map((service, index) => (
                <div
                    key={index}
                    ref={(el) => { if (el) serviceRefs.current[index] = el }}
                    className={styles.serviceLine}
                    style={{ marginLeft: `${index * 60}px` }}
                >
                    <div className={styles.line}></div>
                    <h3 className={styles.service}>{service}</h3>
                </div>
            ))}
        </div>
    )
}