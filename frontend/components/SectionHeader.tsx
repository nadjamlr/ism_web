// Author: Nadja Müller
// Header Component Page


// Imports
import { HeaderProps } from '@/types/header';
import styles from './SectionHeader.module.css'
import Image from 'next/image';


export default function SectionHeader({line1, line2, img}: HeaderProps) {

    return (
        <section className={styles.sectionFrame}>   
            <div className={styles.header}>
                <div className={`${styles.textbox} ${!img ? styles.textboxFull : ''}`}>
                    <h1 className={styles.line1}>
                        {line1} 
                    </h1>
                    <h2 className={styles.line2}>
                        {line2}
                    </h2>
                </div>
                {img && (
                    <div className={styles.imageWrapper}>
                        <Image src={img} alt="Header Image" className={styles.headerImage}/>
                    </div>
                )}
            </div>
        </section>
    )
}