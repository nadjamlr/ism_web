// Author: Nadja Müller
// Header Component Page


// Imports
import { HeaderExposeProps } from '@/types/headerExpose';
import styles from './SectionHeaderExpose.module.css'
import ImageSlider from './ui/ImageSlider';
import Button from './ui/Button';
import DownloadIcon from '@/public/icons/download-button-icon-blk.svg'
import FloorPlanIcon from '@/public/icons/floor-pla-button-icon-blk.png'
import LocationIcon from '@/public/icons/location-button-icon-red.svg'


export default function SectionHeaderExpose({line1, line2, images, gesamtmiete, kaltmiete, nk, floorPlan}: HeaderExposeProps) {

    const imageSrcs: string[] = images.map(img => typeof img === 'string' ? img : img.src);
        

    return (
        <section className={styles.sectionFrame}>   
            <div className={styles.headerExpose}>
                <div className={styles.textbox}>

                    <div className={styles.headingBox}>
                        <h3 className={styles.line1}>
                            {line1} 
                        </h3>
                        <h2 className={styles.line2}>
                            {line2}
                        </h2>
                    </div>

                    <div className={styles.detailBox}>
                        <div className={styles.detailRow}>
                            <div className={styles.detailHeading}>
                                <h3>Gesamtmiete:</h3>
                            </div>
                            <h5>{gesamtmiete} €</h5>
                        </div>
                        <div className={styles.detailRow}>
                            <div className={styles.detailHeading}>
                                <h3>Kaltmiete:</h3>
                            </div>
                            <h5>{kaltmiete} €</h5>
                        </div>
                        <div className={styles.detailRow}>
                            <div className={styles.detailHeading}>
                                <h3>Nebenkosten:</h3>
                            </div>
                            <h5>{nk} €</h5>
                        </div>
                    </div>     

                    <div className={styles.iconLinks}>
                        <Button
                            icon={LocationIcon}
                            externalLink='https://www.google.com/maps'
                        />
                        <Button
                            icon={FloorPlanIcon}
                            externalLink={floorPlan}
                        />
                        <Button
                            icon={DownloadIcon}
                        />
                    </div>               

                </div>
                <div className={styles.imageWrapper}>
                    <ImageSlider
                        images={imageSrcs}
                        lightbox
                    />
                </div>
            </div>
        </section>
    )
}