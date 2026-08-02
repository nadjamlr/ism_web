// Author: Nadja Müller
// Immobiliencard on Map itself


// Imports
import styles from './CardInMap.module.css'
import { CardInMapProps } from '@/types/cardInMap'
import Image from 'next/image'


export default function CardInMap({ immobilie }: CardInMapProps) {
    return (
        <div className={styles.mapImmobilie}>
            <div className={styles.imageContainer}>
                <Image
                    src={immobilie.titlePicture?.urls?.[0]?.url?.[0] || '/images/immo_default.png'}
                    alt={immobilie.title}
                    width={100}
                    height={80}
                    style={{ objectFit: 'cover' }}
                />
            </div>

            <div className={styles.content}>
                <h6 className={styles.title}>{immobilie.title}</h6>
                
                <div className={styles.details}>
                    <div className={styles.detail}>
                        <span className={styles.icon}>□</span>
                        <span>{immobilie.livingSpace} m²</span>
                    </div>
                    <div className={styles.detail}>
                        <span className={styles.icon}>🛏</span>
                        <span>{immobilie.numberOfRooms}</span>
                    </div>
                    <div className={styles.detail}>
                        <span className={styles.icon}>🚿</span>
                        <span>{immobilie.numberOfBathRooms}</span>
                    </div>
                </div>
                <p className={styles.price}>{immobilie.calculatedPrice?.value ?? immobilie.price?.value ?? 'Preis auf Anfrage'} €</p>
            </div>
            
        
        </div>
    )
}