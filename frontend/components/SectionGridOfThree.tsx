// Author: Nadja Müller
// Section Grid of Three

'use client'

// Imports
import { useRef, useEffect } from 'react'
import styles from './SectionGridOfThree.module.css'
import { SectionGridProps } from "@/types/sectionGrid"
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircledIcon, HeartIcon, ReaderIcon, GroupIcon, ChatBubbleIcon } from '@radix-ui/react-icons'
gsap.registerPlugin(ScrollTrigger)

const iconMap: Record<string, typeof CheckCircledIcon> = {
    trust: CheckCircledIcon,
    care: HeartIcon,
    expertise: ReaderIcon,
    team: GroupIcon,
    consulting: ChatBubbleIcon,
}


export default function SectionGridofThree({ data, heading }: SectionGridProps) {
    const sectionRef = useRef<HTMLDivElement>(null)
    const itemRefs = useRef<HTMLDivElement[]>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                itemRefs.current,
                {
                    y: 60,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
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
        <div className={styles.sectionGridOfThree} ref={sectionRef}>
            <h2>
                {heading}
            </h2>

            <div className={styles.grid}>
                {data.map((item, index) => {
                    const IconComponent = iconMap[item.icon]

                    return (
                        <div
                            className={styles.item}
                            key={index}
                            ref={(el) => { if (el) itemRefs.current[index] = el }}
                        >
                            {IconComponent && (
                                <IconComponent className={styles.icon} width={48} height={48} />
                            )}
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
