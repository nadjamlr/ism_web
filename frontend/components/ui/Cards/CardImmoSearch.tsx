// Immo Search Card for Immobilien pages
// Author: Nadja Müller


'use client'


// Imports
import styles from './CardImmoSearch.module.css'
import Image from 'next/image'
import { CardImmoSearchProps } from '@/types/cardImmoSearch'
import { useState } from 'react'
import ImageSlider from '../ImageSlider'


export default function CardImmoSearch({immobilie, isSelected, onClick}: CardImmoSearchProps) {

    const [isExpanded, setIsExpanded] = useState(false)

    const handleClick = () => {
        onClick()
        setIsExpanded(!isExpanded)
    }

    return (
        <div 
            className={`${styles.cardImmoSearch} ${isSelected ? styles.selected : ''} ${isExpanded ? styles.expanded : ''}`}
            onClick={handleClick}
            >

            <div className={styles.cardImage}>
                <ImageSlider images={(immobilie.titlePicture?.urls[0]?.url || []).filter(Boolean)} />
            </div>

            <div className={styles.info}>
                <h3 className={styles.title}>{immobilie.title}</h3>

                <div className={styles.details}>

                   <div className={styles.detail}>
                        <Image src="/icons/location-card-icon.svg" alt="Ort" width={16} height={16} />
                        <span>{immobilie.address.city}</span>
                   </div>

                   <div className={styles.detail}>
                        <Image src="/icons/qm-card-icon.svg" alt="Quadratmeter" width={16} height={16} />
                        <span>{immobilie.livingSpace} m²</span>
                    </div>

                   <div className={styles.detail}>
                        <Image src="/icons/beds-card-icon.svg" alt="Schlafzimmer" width={16} height={16} />
                        <span>{immobilie.numberOfRooms} Schlafzimmer</span>
                   </div>
                   <div className={styles.detail}>
                        <Image src="/icons/baths-card-icon.svg" alt="Bäder" width={16} height={16} />
                        <span>{immobilie.numberOfBathRooms} Bäder</span>
                   </div>
                </div>
                

                {/* Expandierter Bereich */}
                {isExpanded && (
                    <div className={styles.expandedContent}>
                        <p className={styles.description}>{immobilie.descriptionNote}</p>
                        
                        <div className={styles.additionalInfo}>
                            <h4>Weitere Details</h4>
                            <ul>
                                <li>Wohnfläche: {immobilie.livingSpace} m²</li>
                                <li>Zimmer: {immobilie.numberOfRooms}</li>
                                <li>Badezimmer: {immobilie.numberOfBathRooms}</li>
                                <li>Lage: {immobilie.address.city}</li>
                            </ul>
                        </div>

                        <button className={styles.contactButton}>
                            Kontakt aufnehmen
                        </button>
                    </div>
                )}
                
                <div className={styles.priceInfo}>
                    {immobilie.price?.marketingType === "RENT" && (
                        <p className={styles.price}>{immobilie.price?.value?.toLocaleString('de-DE') || "Auf Anfrage"} € / Monat</p>
                    )}
                    {immobilie.price?.marketingType === "PURCHASE" && (
                        <p className={styles.price}>{immobilie.price?.value?.toLocaleString('de-DE') || "Auf Anfrage"} €</p>
                    )}
                </div>
    
            </div>
            
        </div>
    )
}