// Immo Search Card for Immobilien pages
// Author: Nadja Müller


'use client'


// Imports
import styles from './CardImmo.module.css'
import Image from 'next/image'
import { CardImmoProps } from '@/types/cardImmo'
import { useState } from 'react'
import ImageSlider from '../ImageSlider'


export default function CardImmo({immobilie, onClick, isReference=false}: CardImmoProps) {

    const handleClick = () => {
        onClick()
    }
 
    return (
        <div 
            className={styles.cardImmo}
            onClick={handleClick}
            >

            <div className={styles.cardImage}>
                <ImageSlider images={(immobilie.titlePicture?.urls[0]?.url || []).filter(Boolean)} />
            </div>

            <div className={styles.info}>

                <div className={styles.location}>
                    <Image src="/icons/location-card-icon.svg" alt="Ort" width={16} height={16} />
                    <span>{immobilie.address.city}</span>
                </div>

                <h3 className={styles.title}>{immobilie.title}</h3>

                <div className={styles.details}>

                   <div className={styles.detail}>
                        <Image src="/icons/size-card-icon.png" alt="Quadratmeter" width={16} height={16} />
                        <span>{immobilie.livingSpace} m²</span>
                    </div>

                   <div className={styles.detail}>
                        <Image src="/icons/rooms-card-icon.png" alt="Zimmer" width={16} height={16} />
                        <span>{immobilie.numberOfRooms} Zimmer</span>
                   </div>
                   <div className={styles.detail}>
                        <Image src="/icons/price-card-icon.svg" alt="Preis" width={16} height={16} />
                        {isReference === false && (
                            <div className={styles.priceInfo}>
                                {immobilie.price?.marketingType === "RENT" && (
                                    <span className={styles.price}>{immobilie.price?.value?.toLocaleString('de-DE') || "Auf Anfrage"} € mntl.</span>
                                )}
                                {immobilie.price?.marketingType === "PURCHASE" && (
                                    <span className={styles.price}>{immobilie.price?.value?.toLocaleString('de-DE') || "Auf Anfrage"} €</span>
                                )}
                            </div>)
                        }
                        {isReference === true && (
                            <div className={styles.priceInfo}>
                                {immobilie.price?.marketingType === "RENT" && (
                                    <span className={styles.price}> Mietobjekt</span>
                                )}
                                {immobilie.price?.marketingType === "PURCHASE" && (
                                    <span className={styles.price}> Kaufobjekt</span>
                                )}
                            </div>
                        )}
                   </div>
                </div>
                
            </div>
            
        </div>
    )
}