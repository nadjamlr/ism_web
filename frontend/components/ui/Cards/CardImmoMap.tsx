// Immo Search Card for Immobilien pages
// Author: Nadja Müller


'use client'


// Imports
import styles from './CardImmoMap.module.css'
import Image from 'next/image'
import Link from 'next/link'
import { CardImmoSearchProps } from '@/types/cardImmoSearch'
import ImageSlider from '../ImageSlider'


export default function CardImmoSearch({ immobilie, isSelected = false, compact = false }: CardImmoSearchProps) {

    const iconSize = compact ? 12 : 16

    return (
        <Link
            href={`/immobilien/${immobilie['@id']}`}
            className={`${styles.cardImmoSearch} ${compact ? styles.compact : ''} ${isSelected ? styles.selected : ''}`}
        >

            <div className={styles.cardImage}>
                <ImageSlider images={(immobilie.titlePicture?.urls[0]?.url || []).filter(Boolean)} />
            </div>

            <div className={styles.info}>
                <h3 className={styles.title}>{immobilie.title}</h3>

                <div className={styles.details}>

                   <div className={styles.detail}>
                        <Image src="/icons/location-card-icon.svg" alt="Ort" width={iconSize} height={iconSize} />
                        <span>{immobilie.address.city}</span>
                   </div>

                   <div className={styles.detail}>
                        <Image src="/icons/qm-card-icon.svg" alt="Quadratmeter" width={iconSize} height={iconSize} />
                        <span>{immobilie.livingSpace} m²</span>
                    </div>

                   <div className={styles.detail}>
                        <Image src="/icons/beds-card-icon.svg" alt="Schlafzimmer" width={iconSize} height={iconSize} />
                        <span>{immobilie.numberOfRooms} Schlafzimmer</span>
                   </div>
                   <div className={styles.detail}>
                        <Image src="/icons/baths-card-icon.svg" alt="Bäder" width={iconSize} height={iconSize} />
                        <span>{immobilie.numberOfBathRooms} {immobilie.numberOfBathRooms === 1 ? 'Bad' : 'Bäder'}</span>
                   </div>
                </div>

                <div className={styles.priceInfo}>
                    {immobilie.price?.marketingType === "RENT" && (
                        <p className={styles.price}>{(immobilie.calculatedPrice?.value ?? immobilie.price?.value)?.toLocaleString('de-DE') || "Auf Anfrage"} € / Monat</p>
                    )}
                    {immobilie.price?.marketingType === "PURCHASE" && (
                        <p className={styles.price}>{immobilie.price?.value?.toLocaleString('de-DE') || "Auf Anfrage"} €</p>
                    )}
                </div>

            </div>

        </Link>
    )
}
