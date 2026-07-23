// Author: Nadja Müller
// Eckdaten Card


// Imports
import styles from './CardEckdaten.module.css'
import Image from 'next/image'
import { CardEckdatenProps } from '@/types/cardEckdaten'
import EckdatenData from '@/data/content/eckdaten-icons.json'


export default function CardEckdaten ({title, info}: CardEckdatenProps) {
    
    const iconEntry = EckdatenData.EckdatenIcons.find(entry => entry.title === title)

    return (
        <div className={styles.cardEckdaten}>

            <div className={styles.text}>
                <h6>{iconEntry?.label ?? title}</h6>
                <h5>{info}</h5>
            </div>

            {iconEntry && (
                <div className={styles.img}>
                    <Image
                        src={iconEntry.icon}
                        alt={title}
                        width={24}
                        height={24}
                    />
                </div>
            )}

        </div>
    )
}