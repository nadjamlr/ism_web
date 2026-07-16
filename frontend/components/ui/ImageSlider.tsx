// Author: Nadja Müller
// Image Slider Component

'use client'

// Imports
import styles from './ImageSlider.module.css'
import { ImageSliderProps } from '@/types/imageSlider'
import { useState, useRef, TouchEvent } from 'react'
import Image from 'next/image'
const DefaultImage = '/images/immo_default.png'


const ArrowLeft = '/icons/arrow_left_wht.svg'
const ArrowRight = '/icons/arrow_right_wht.svg'


export default function ImageSlider({ images }: ImageSliderProps) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [failedImages, setFailedImages] = useState<Set<number>>(new Set())
    const touchStartX = useRef<number>(0)
    const touchEndX = useRef<number>(0)

    const validImages = images.filter((_, index) => !failedImages.has(index))

    const handleImageError = (index: number) => {
        setFailedImages(prev => new Set(prev).add(index))
    }

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1))
    }

    const goToNext = () => {
        setCurrentIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1))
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

    return (
        <div
            className={styles.imageSlider}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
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
                        className={`${styles.arrow} ${styles.arrowLeft}`}
                        onClick={goToPrevious}
                        aria-label="Vorheriges Bild"
                    >
                        <Image
                            src={ArrowLeft}
                            alt="Zurück"
                            width={24}
                            height={24}
                        />
                    </button>

                    <button
                        className={`${styles.arrow} ${styles.arrowRight}`}
                        onClick={goToNext}
                        aria-label="Nächstes Bild"
                    >
                        <Image
                            src={ArrowRight}
                            alt="Weiter"
                            width={24}
                            height={24}
                        />
                    </button>

                    <div className={styles.indicators}>
                        {validImages.map((_, index) => (
                            <button
                                key={index}
                                className={`${styles.indicator} ${
                                    index === currentIndex ? styles.activeIndicator : ''
                                }`}
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Gehe zu Bild ${index + 1}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}