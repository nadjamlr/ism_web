// Author: Nadja Müller
// Section Position Detail - Company info, role details, requirements, contact

import styles from './SectionPositionDetail.module.css'
import { SectionPositionDetailProps } from '@/types/positionDetail'
import Button from './ui/Button'


export default function SectionPositionDetail({ position }: SectionPositionDetailProps) {
    return (
        <section className={styles.sectionFrame}>
            <div className={styles.sectionPositionDetail}>

                <div className={styles.header}>
                    <div className={styles.tags}>
                        <span className={styles.tag}>{position.type}</span>
                        <span className={styles.tag}>{position.location}</span>
                    </div>
                </div>

                <div className={styles.block}>
                    <h3 className={styles.blockHeading}>Über uns</h3>
                    <p className={styles.text}>
                        Immoservice Müller ist ein familiengeführtes Immobilienunternehmen mit über 25 Jahren Erfahrung
                        in und um München. Als professionelles Team stehen wir für Kompetenz, Vertrauen und persönliche
                        Betreuung – sowohl für unsere Kundinnen und Kunden als auch für unsere Mitarbeitenden.
                    </p>
                </div>

                <div className={styles.block}>
                    <h3 className={styles.blockHeading}>Ihre Aufgaben</h3>
                    <p className={styles.text}>{position.description}</p>
                </div>

                <div className={styles.grid}>
                    <div className={styles.block}>
                        <h3 className={styles.blockHeading}>Das bringen Sie mit</h3>
                        <ul className={styles.list}>
                            {position.requirements.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.block}>
                        <h3 className={styles.blockHeading}>Nice to have</h3>
                        <ul className={styles.list}>
                            {position.niceToHave.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className={styles.grid}>
                    <div className={styles.block}>
                        <h3 className={styles.blockHeading}>Einstiegsdatum</h3>
                        <p className={styles.text}>{position.startDate}</p>
                    </div>

                    <div className={styles.block}>
                        <h3 className={styles.blockHeading}>Bewerbungsunterlagen</h3>
                        <ul className={styles.list}>
                            {position.applicationDocuments.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className={styles.contactBlock}>
                    <h3 className={styles.blockHeading}>Kontakt</h3>
                    <p className={styles.text}>{position.contactPerson}</p>
                    <a href={`mailto:${position.contactEmail}`} className={styles.contactEmail}>
                        {position.contactEmail}
                    </a>
                </div>

                <Button
                    text="Jetzt bewerben"
                    size="lg"
                    externalLink={`mailto:${position.contactEmail}?subject=${encodeURIComponent(`Bewerbung: ${position.title}`)}`}
                />

            </div>
        </section>
    )
}
