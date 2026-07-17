// Author: Nadja Müller
// Image Slider Component

'use client'

// Imports
import styles from './ImageSlider.module.css'
import { ImageSliderProps } from '@/types/imageSlider'
import { useState, useRef, useEffect, TouchEvent, MouseEvent } from 'react'
import Image from 'next/image'
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons'
const DefaultImage = '/images/immo_default.png'


export default function ImageSlider({ images, lightbox = false }: ImageSliderProps) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [lightboxIndex, setLightboxIndex] = useState(0)
    const [failedImages, setFailedImages] = useState<Set<number>>(new Set())
    const [isLightboxOpen, setIsLightboxOpen] = useState(false)
    const touchStartX = useRef<number>(0)
    const touchEndX = useRef<number>(0)

    const validImages = images.filter((_, index) => !failedImages.has(index))

    const handleImageError = (index: number) => {
        setFailedImages(prev => new Set(prev).add(index))
    }

    const goToPrevious = (e?: MouseEvent) => {
        e?.stopPropagation()
        setCurrentIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1))
    }

    const goToNext = (e?: MouseEvent) => {
        e?.stopPropagation()
        setCurrentIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1))
    }

    const openLightbox = () => {
        setLightboxIndex(currentIndex)
        setIsLightboxOpen(true)
    }

    const lightboxPrevious = (e?: MouseEvent) => {
        e?.stopPropagation()
        setLightboxIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1))
    }

    const lightboxNext = (e?: MouseEvent) => {
        e?.stopPropagation()
        setLightboxIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1))
    }

    const handleTouchStart = (e: TouchEvent) => {
        touchStartX.current = e.touches[0].clientX
    }

    const handleTouchMove = (e: TouchEvent) => {
        touchEndX.current = e.touches[0].clientX
    }

    const handleTouchEnd = () => {
        const difference = touchStartX.current - touchEndX.current
        const minSwipeDistance = 50

        if (Math.abs(difference) > minSwipeDistance) {
            if (difference > 0) {
                goToNext()
            } else {
                goToPrevious()
            }
        }
    }

    useEffect(() => {
        if (!isLightboxOpen) return

        document.body.style.overflow = 'hidden'

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsLightboxOpen(false)
            if (e.key === 'ArrowLeft') lightboxPrevious()
            if (e.key === 'ArrowRight') lightboxNext()
        }
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isLightboxOpen, validImages.length])

    return (
        <>
            <div
                className={`${styles.imageSlider} ${lightbox ? styles.clickable : ''}`}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onClick={() => lightbox && openLightbox()}
            >
                <div
                    className={styles.slidesContainer}
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {validImages.length > 0 ? validImages.map((img, index) => (
                        <div className={styles.slide} key={index}>
                            <Image
                                src={img}
                                alt={`Slide ${index + 1}`}
                                fill
                                className={styles.image}
                                style={{ objectFit: 'cover' }}
                                priority={index === 0}
                                onError={() => handleImageError(images.indexOf(img))}
                            />
                        </div>
                    )) : (
                        <div className={styles.slide}>
                            <Image
                                src={DefaultImage}
                                alt="Default Image"
                                fill
                                className={styles.image}
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    )}
                </div>

                {validImages.length > 1 && (
                    <>
                        <button
                            className={`${styles.arrow} ${styles.arrowLeft} ${lightbox ? styles.arrowStacked : ''}`}
                            onClick={goToPrevious}
                            aria-label="Vorheriges Bild"
                        >
                            <ChevronLeftIcon width={24} height={24} />
                        </button>

                        <button
                            className={`${styles.arrow} ${styles.arrowRight} ${lightbox ? styles.arrowStacked : ''}`}
                            onClick={goToNext}
                            aria-label="Nächstes Bild"
                        >
                            <ChevronRightIcon width={24} height={24} />
                        </button>

                        <div className={styles.indicators}>
                            {validImages.map((_, index) => (
                                <button
                                    key={index}
                                    className={`${styles.indicator} ${
                                        index === currentIndex ? styles.activeIndicator : ''
                                    }`}
                                    onClick={(e) => { e.stopPropagation(); setCurrentIndex(index) }}
                                    aria-label={`Gehe zu Bild ${index + 1}`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {lightbox && isLightboxOpen && (
                <div className={styles.lightboxOverlay} onClick={() => setIsLightboxOpen(false)}>
                    <button
                        className={styles.lightboxClose}
                        onClick={(e) => { e.stopPropagation(); setIsLightboxOpen(false) }}
                        aria-label="Schließen"
                    >
                        ×
                    </button>

                    <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.lightboxImageWrapper}>
                            <Image
                                src={validImages[lightboxIndex] || DefaultImage}
                                alt={`Bild ${lightboxIndex + 1}`}
                                fill
                                style={{ objectFit: 'cover', borderRadius: '30px' }}
                            />

                            {validImages.length > 1 && (
                                <>
                                    <button
                                        className={`${styles.lightboxArrow} ${styles.lightboxArrowLeft}`}
                                        onClick={lightboxPrevious}
                                        aria-label="Vorheriges Bild"
                                    >
                                        <ChevronLeftIcon width={28} height={28} />
                                    </button>
                                    <button
                                        className={`${styles.lightboxArrow} ${styles.lightboxArrowRight}`}
                                        onClick={lightboxNext}
                                        aria-label="Nächstes Bild"
                                    >
                                        <ChevronRightIcon width={28} height={28} />
                                    </button>
                                </>
                            )}
                        </div>

                        {validImages.length > 1 && (
                            <div className={styles.lightboxCounter}>
                                {lightboxIndex + 1} / {validImages.length}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    )
}
