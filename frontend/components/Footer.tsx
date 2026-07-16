// Footer
// Author Nadja Müller

'use client'

import { usePathname } from 'next/navigation'
import styles from './Footer.module.css'
import { FooterProps } from '@/types/footer'
import navHeadings from '@/data/content/NavHeadings.json'
import employeesData from '@/data/content/employees.json'
import Link from 'next/link'
import Image from 'next/image'
import LogoImage from '@/public/images/Logo.png'


export default function Footer({}: FooterProps) {
    const pathname = usePathname()

    // Sebastian aus dem employees Array finden
    const sebastian = employeesData.employees.find(
        emp => emp.firstName === "Sebastian" && emp.lastName === "Müller"
    )

    const handleLogoClick = (e: React.MouseEvent) => {
        if (pathname === '/') {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    return (
        <section className='section'>
            <div className={styles.footer}>
                <div className={styles.top}>

                    <Link href="/" className={styles.logobox} onClick={handleLogoClick}>
                        <div className={styles.logo}>
                            <Image src={LogoImage} alt="ISM Logo" fill />
                        </div>
                        <div className={styles.companyname}>
                            <h1 className={styles.companyline1}>immoservice</h1>
                            <h2 className={styles.companyline2}>Müller</h2>
                        </div>
                    </Link>
                    
                    <div className={styles.navColumns}>
                        {Object.values(navHeadings).map((item, index) => (
                            <div key={index} className={styles.column}>
                                <h3 className={styles.heading}>{item.heading}</h3>
                                {item.subheadings.map((subheading, subIndex) => (
                                    <Link 
                                        key={subIndex} 
                                        href={subheading.link}
                                        className={styles.subheading}
                                    >
                                        <h4>{subheading.label}</h4>
                                    </Link>
                                ))}
                            </div>
                        ))}
                    </div>
                    
                    <div className={styles.contactbox}>
                            {sebastian ? (
                                <>
                                    <Link href="/" className={styles.imageContainer}>
                                        <img src={sebastian.image ?? "/teampics/default-profile.jpg"} alt={`${sebastian.firstName} ${sebastian.lastName}`} width={140} height={140} className={styles.profileimg} />
                                    </Link>

                                    <div className={styles.contact}>
                                        <h4>
                                            {sebastian.position}
                                        </h4>
                                        <h3 className={styles.contactName}>
                                            {sebastian.firstName} {sebastian.lastName}
                                        </h3>
                                        
                                        <div className={styles.contactDetails}>

                                            <div className={styles.detail}>
                                                <Link href={`mailto:${sebastian.contact.email}`} target="_blank" rel="noopener noreferrer">
                                                    <img src="/icons/email-red-icon.svg" alt="Email" width={12} height={12} className={styles.contacticon}/>
                                                </Link>
                                                <a href={`mailto:${sebastian.contact.email}`}>
                                                    <p>{sebastian.contact.email}</p>
                                                </a>
                                            </div>  

                                            <div className={styles.detail}>
                                                <Link href={`tel:${sebastian.contact.phone}`} target="_blank" rel="noopener noreferrer">
                                                    <img src="/icons/phone-red-icon.svg" alt="Phone" width={12} height={12} className={styles.contacticon}/>
                                                </Link>
                                                <a href={`tel:${sebastian.contact.phone}`}>
                                                    <p>{sebastian.contact.phone}</p>
                                                </a>
                                            </div>
                                        
                                        </div>
                                    </div>
                                    

                                </>
                            ) : (
                                <p>Kontakt nicht gefunden</p>
                            )}
                    </div>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.bottom}> 

                    <div className={styles.bottomLinks}>
                        <h4>© 2026 Immoservice Müller</h4>                    
                    
                        <Link href="/impressum" className={styles.imprintLink}>
                            <h4>Impressum</h4>
                        </Link>
                        <Link href="/datenschutz" className={styles.imprintLink}>
                            <h4>Datenschutz</h4>
                        </Link>
                    </div>
                    
                    <div className={styles.socialLinks}>
                        <Link href="https://www.linkedin.com/in/sebastian-m%C3%BCller-5062923b1/" target="_blank" rel="noopener noreferrer">
                            <img src="/icons/linkedin-icon.svg" alt="LinkedIn" width={16} height={16} className={styles.socialicon}/>
                        </Link>
                        <Link href="https://www.instagram.com/ism_immoservice_mueller" target="_blank" rel="noopener noreferrer">
                            <img src="/icons/instagram-icon.svg" alt="Instagram" width={16} height={16} className={styles.socialicon}/>
                        </Link>
                        <Link href="https://www.facebook.com/ism.mueller" target="_blank" rel="noopener noreferrer">
                            <img src="/icons/facebook-icon.svg" alt="Facebook" width={16} height={16} className={styles.socialicon}/>
                        </Link>
                        <Link href="https://www.whatsapp.com/company/ism-mueller" target="_blank" rel="noopener noreferrer">
                            <img src="/icons/whatsapp-icon.svg" alt="WhatsApp" width={16} height={16} className={styles.socialicon}/>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}