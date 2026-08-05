// Author: Nadja Müller
// Slider Section

"use client"

// Imports
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './SectionSlider.module.css'
import { SectionSliderProps } from '@/types/sectionSlider'
import { ImmobilienProps } from '@/types/immobilie'
import CardImmo from './ui/Cards/CardImmo'
import CardTeam from './ui/Cards/CardTeam'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EmployeeProps } from '@/types/employee'
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons'
gsap.registerPlugin(ScrollTrigger)

export default function SectionSlider({ cardType, data, title }: SectionSliderProps) {
    const router = useRouter()
    const sectionRef = useRef<HTMLDivElement>(null)
    const sliderRef = useRef<HTMLDivElement>(null)
    const headerContainerRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLHeadingElement>(null)
    const sliderWrapperRef = useRef<HTMLDivElement>(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [cardsPerView, setCardsPerView] = useState(3)
    const [isDragging, setIsDragging] = useState(false)
    const [startX, setStartX] = useState(0)
    const [scrollLeft, setScrollLeft] = useState(0)
    const prevExpandedRef = useRef(false)

    const maxIndex = Math.max(0, data.length - cardsPerView)
    const atStart = currentIndex === 0
    const atEnd = currentIndex >= maxIndex
    const isExpanded = currentIndex > 0

    useEffect(() => {
        const updateCardsPerView = () => {
            if (window.innerWidth < 768) {
                setCardsPerView(1)
            } else if (window.innerWidth < 1024) {
                setCardsPerView(2)
            } else {
                setCardsPerView(2)
            }
        }

        updateCardsPerView()
        window.addEventListener('resize', updateCardsPerView)
        return () => window.removeEventListener('resize', updateCardsPerView)
    }, [isExpanded])

    // Entry animation when scrolling to section
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                headerContainerRef.current,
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
                sliderWrapperRef.current,
                { x: 200, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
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

    // Zentrale Animation: reagiert auf jeden currentIndex-Wechsel
    // GSAP Animation für Expand/Collapse (nur headerContainer + title, nicht die arrows)
    const animateExpand = (expand: boolean) => {
        if (!headerContainerRef.current || !titleRef.current) return

        const tl = gsap.timeline()

        if (expand) {
            tl.to(headerContainerRef.current, {
                width: '10%',
                duration: 0.6,
                ease: 'power2.out'
            })
            .to(titleRef.current, {
                fontSize: '1.5rem',
                lineHeight: '2rem',
                duration: 0.6,
                ease: 'power2.out'
            }, '<')
        } else {
            tl.to(headerContainerRef.current, {
                width: '30%',
                duration: 0.6,
                ease: 'power2.out'
            })
            .to(titleRef.current, {
                fontSize: '',
                lineHeight: '6rem',
                duration: 0.6,
                ease: 'power2.out'
            }, '<')
        }
    }

    useEffect(() => {
        if (isExpanded !== prevExpandedRef.current) {
            prevExpandedRef.current = isExpanded
            animateExpand(isExpanded)
        }
    }, [isExpanded])

    // Exakte Position einer Karte (statt Durchschnittsbreite über scrollWidth/data.length,
    // die bei unterschiedlich breiten Karten - z.B. durch cardExpanded - ungenau wird)
    const getCardOffset = (index: number): number => {
        const slider = sliderRef.current
        const card = slider?.children[index] as HTMLElement | undefined
        return card?.offsetLeft ?? 0
    }

    // Bei einer Karte pro Ansicht (Mobile) auf die Karte zentrieren, statt sie
    // links bündig an den Container-Rand zu scrollen - sonst "verschluckt" der
    // Scroll das linke Padding und die Karte klebt links, während rechts der
    // volle Abstand zur nächsten Karte sichtbar bleibt.
    const getScrollTarget = (index: number): number => {
        const slider = sliderRef.current
        const card = slider?.children[index] as HTMLElement | undefined
        if (!slider || !card) return 0

        if (cardsPerView === 1) {
            return card.offsetLeft - (slider.clientWidth - card.offsetWidth) / 2
        }

        return card.offsetLeft
    }

    const getNearestCardIndex = (scrollPosition: number): number => {
        const slider = sliderRef.current
        if (!slider) return 0

        let closestIndex = 0
        let closestDistance = Infinity
        for (let i = 0; i < slider.children.length; i++) {
            const distance = Math.abs(getScrollTarget(i) - scrollPosition)
            if (distance < closestDistance) {
                closestDistance = distance
                closestIndex = i
            }
        }
        return closestIndex
    }

    const goToPrevious = () => {
        setCurrentIndex(prev => Math.max(0, prev - 1))
    }

    const goToNext = () => {
        setCurrentIndex(prev => Math.min(maxIndex, prev + 1))
    }

    // Mouse drag handlers
    const handleMouseDown = (e: React.MouseEvent) => {
        if (!sliderRef.current) return
        setIsDragging(true)
        setStartX(e.pageX)
        setScrollLeft(sliderRef.current.scrollLeft)
    }

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !sliderRef.current) return
        e.preventDefault()
        const x = e.pageX
        const walk = (startX - x) * 2
        sliderRef.current.scrollLeft = scrollLeft + walk
    }

    const handleMouseUp = () => {
        if (!sliderRef.current) return
        setIsDragging(false)

        // Snap to nearest card after drag
        const newIndex = getNearestCardIndex(sliderRef.current.scrollLeft)
        const clampedIndex = Math.max(0, Math.min(maxIndex, newIndex))
        setCurrentIndex(clampedIndex)
    }

    const handleMouseLeave = () => {
        if (isDragging) {
            handleMouseUp()
        }
    }

    // Touch handlers
    const handleTouchStart = (e: React.TouchEvent) => {
        if (!sliderRef.current) return
        setStartX(e.touches[0].pageX)
        setScrollLeft(sliderRef.current.scrollLeft)
    }

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!sliderRef.current) return
        const x = e.touches[0].pageX
        const walk = (startX - x) * 2
        sliderRef.current.scrollLeft = scrollLeft + walk
    }

    const handleTouchEnd = () => {
        if (!sliderRef.current) return

        // Snap to nearest card after swipe
        const newIndex = getNearestCardIndex(sliderRef.current.scrollLeft)
        const clampedIndex = Math.max(0, Math.min(maxIndex, newIndex))
        setCurrentIndex(clampedIndex)
    }

    // Sync native scroll (trackpad/wheel) to currentIndex
    useEffect(() => {
        const slider = sliderRef.current
        if (!slider) return

        let scrollTimeout: ReturnType<typeof setTimeout>
        const handleScroll = () => {
            clearTimeout(scrollTimeout)
            scrollTimeout = setTimeout(() => {
                const newIndex = getNearestCardIndex(slider.scrollLeft)
                const clampedIndex = Math.max(0, Math.min(maxIndex, newIndex))
                setCurrentIndex(clampedIndex)
            }, 100)
        }

        slider.addEventListener('scroll', handleScroll)
        return () => {
            slider.removeEventListener('scroll', handleScroll)
            clearTimeout(scrollTimeout)
        }
    }, [data.length, maxIndex])

    // Scroll to index
    useEffect(() => {
        if (!sliderRef.current) return

        // Auf den nächsten Frame warten, damit eine gleichzeitige Breitenänderung
        // der Karten (cardExpanded) bereits im Layout angekommen ist.
        const frame = requestAnimationFrame(() => {
            sliderRef.current?.scrollTo({
                left: getScrollTarget(currentIndex),
                behavior: 'smooth'
            })
        })

        return () => cancelAnimationFrame(frame)
    }, [currentIndex, cardsPerView])

    return (
        <section className={styles.sectionFrame} ref={sectionRef}>
            <div className={styles.sectionSlider}>
                <div className={styles.headerContainer} ref={headerContainerRef}>
                    <div className={styles.arrowControls}>
                        {maxIndex > 0 && (
                            <>
                                <button
                                    className={styles.arrow}
                                    onClick={goToPrevious}
                                    disabled={currentIndex === 0}
                                    aria-label="Vorherige Karten"
                                >
                                    <ChevronLeftIcon width={24} height={24} />
                                </button>
                                <button
                                    className={styles.arrow}
                                    onClick={goToNext}
                                    disabled={currentIndex === maxIndex}
                                    aria-label="Nächste Karten"
                                >
                                    <ChevronRightIcon width={24} height={24} />
                                </button>
                            </>
                        )}
                    </div>
                    <h2 className={styles.title} ref={titleRef}>{title}</h2>
                </div>

                <div className={styles.sliderDiv} ref={sliderWrapperRef}>
                    <div className={styles.sliderWrapper}>
                        {!atStart && <div className={styles.gradientLeft} />}
                        {!atEnd && <div className={styles.gradientRight} />}
                        
                        <div 
                            className={`${styles.slider} ${isDragging ? styles.dragging : ''}`}
                            ref={sliderRef}
                            onMouseDown={handleMouseDown}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseLeave}
                            onTouchStart={handleTouchStart}
                            onTouchMove={handleTouchMove}
                            onTouchEnd={handleTouchEnd}
                        > 
                            {data.map((item, index) => (
                                <div className={styles.card} key={index}>
                                    {cardType === 'immobilie' && (
                                        <CardImmo immobilie={item as ImmobilienProps} onClick={() => router.push(`/immobilien/${(item as ImmobilienProps)["@id"]}`)} />
                                    )}
                                    {cardType === 'reference' && (
                                        <CardImmo immobilie={item as ImmobilienProps} onClick={() => {}} isReference={true} />
                                    )}
                                    {cardType === 'team' && (
                                        <CardTeam employee={item as EmployeeProps} />
                                    )}
                                </div>
                            ))}     
                        </div>
                    </div>

                    {maxIndex > 0 && (
                        <div className={styles.indicators}>
                            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                                <button
                                    key={index}
                                    className={`${styles.indicator} ${
                                        index === currentIndex ? styles.activeIndicator : ''
                                    }`}
                                    onClick={() => setCurrentIndex(index)}
                                    aria-label={`Gehe zu Position ${index + 1}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
                
            </div>
        </section>
    )
}