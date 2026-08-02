// Author: Nadja Müller
// Header Component Page

'use client'

// Imports
import { HeaderExposeProps } from '@/types/headerExpose';
import styles from './SectionHeaderExpose.module.css'
import ImageSlider from './ui/ImageSlider';
import Button from './ui/Button';
import BackButton from './ui/BackButton';
import DownloadIcon from '@/public/icons/download-button-icon-blk.svg'
import FloorPlanIcon from '@/public/icons/floor-pla-button-icon-blk.png'
import LocationIcon from '@/public/icons/location-button-icon-red.svg'
import ImmoScoutLinkIcon from '@/public/icons/immoscout-link-icon-red.svg'


export default function SectionHeaderExpose({line1, line2, images, gesamtmiete, kaltmiete, nk, pricePerSqm, deposit, parkingCost, floorPlan, immoscoutId, address}: HeaderExposeProps) {

    const imageSrcs: string[] = images.map(img => typeof img === 'string' ? img : img.src);

    const fullAddress = [address.street, address.houseNumber].filter(Boolean).join(' ') + `, ${address.postcode} ${address.city}`
    const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`


    return (
        <section className={styles.sectionFrame}>
            <div className={styles.headerExpose}>
                <div className={styles.backButtonOverlay}>
                    <BackButton />
                </div>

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
                        <div className={styles.detailColumn}>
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
                            <div className={styles.detailRow}>
                                <div className={styles.detailHeading}>
                                    <h3>Gesamtmiete:</h3>
                                </div>
                                <h5>{gesamtmiete} €</h5>
                            </div>
                        </div>

                        {(pricePerSqm !== undefined || deposit !== undefined || parkingCost !== undefined) && (
                            <div className={styles.detailColumn}>
                                {pricePerSqm !== undefined && (
                                    <div className={styles.detailRow}>
                                        <div className={styles.detailHeading}>
                                            <h3>Preis pro m²:</h3>
                                        </div>
                                        <h5>{pricePerSqm.toLocaleString('de-DE', { maximumFractionDigits: 2 })} €</h5>
                                    </div>
                                )}
                                {deposit !== undefined && (
                                    <div className={styles.detailRow}>
                                        <div className={styles.detailHeading}>
                                            <h3>Kaution:</h3>
                                        </div>
                                        <h5>{deposit.toLocaleString('de-DE')} €</h5>
                                    </div>
                                )}
                                {parkingCost !== undefined && (
                                    <div className={styles.detailRow}>
                                        <div className={styles.detailHeading}>
                                            <h3>Stellplatz:</h3>
                                        </div>
                                        <h5>{parkingCost.toLocaleString('de-DE')} €</h5>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className={styles.iconLinks}>
                        <Button
                            icon={LocationIcon}
                            externalLink={mapsLink}
                        />
                        {floorPlan && (
                            <Button
                                icon={FloorPlanIcon}
                                externalLink={floorPlan}
                            />
                        )}
                        <Button
                            icon={DownloadIcon}
                            onClick={() => window.print()}
                        />
                        {immoscoutId && (
                            <Button
                                icon={ImmoScoutLinkIcon}
                                externalLink={`https://www.immobilienscout24.de/expose/${immoscoutId}#/`}
                            />
                        )}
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