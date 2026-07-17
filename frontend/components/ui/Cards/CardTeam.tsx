// Contact Card Employees
// Author: Nadja Müller


// Imports
import styles from './CardTeam.module.css'
import { CardTeamProps } from '@/types/cardTeam'
import Image from 'next/image'

const DefaultImage = '/teampics/default-profile.jpg'


export default function CardTeam ({ employee }: CardTeamProps) {

  return (
    <div className={styles.cardTeam}>

        <div className={styles.img}>
            <Image
                src={employee.image || DefaultImage}
                alt={`${employee.firstName} ${employee.lastName}`}
                fill
                style={{ objectFit: 'cover' }}
            />
            <div className={styles.overlay}>
                <div className={styles.contactInfo}>
                    <a href={`mailto:${employee.contact.email}`} className={styles.contactItem}>
                        <Image src="/icons/email_icon_red.svg" alt="E-Mail" width={16} height={16} /> <p>{employee.contact.email}</p>
                    </a>
                    <a href={`tel:${employee.contact.phone}`} className={styles.contactItem}>
                        <Image src="/icons/phone_icon_red.svg" alt="Telefon" width={16} height={16} /> <p>{employee.contact.phone}</p>
                    </a>
                </div>
            </div>
        </div>

        <div className={styles.details}>
            <h4>{employee.position}</h4>
            <p className={styles.name}>{employee.firstName} {employee.lastName}</p>
        </div>

    </div>
  )
}
