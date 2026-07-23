// Author: Nadja Müller
// Text Right Section

'use client'

// Imports
import { useRef, useEffect } from 'react'
import { SectionTextProps } from '@/types/sectionText'
import styles from './SectionText.module.css'
import Button from './ui/Button'
import Image from 'next/image'
import ContactForm from './forms/contactForm'
import BewertungForm from './forms/bewertungForm'
import KaufForm from './forms/kaufForm'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)


export default function SectionText({heading, paragraph1, paragraph2, contentLeft, contentIsImage, imgPath, contentIsForms, formType, buttonText1, buttonLink1, buttonText2, buttonLink2, immoscoutId, exposeLink}: SectionTextProps) {
    const sectionRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const leftRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                textRef.current,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 50%',
                        toggleActions: 'play none none none',
                    },
                }
            )

            gsap.fromTo(
                leftRef.current,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: 0.25,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 50%',
                        toggleActions: 'play none none none',
                    },
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className='section'>
            <div className={styles.sectionText} ref={sectionRef}>

                <div className={styles.contentLeft} ref={leftRef}>
                    {contentIsImage && imgPath ? (
                        <div className={styles.image}>
                            <Image
                                src={imgPath}
                                alt={heading}
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    ) : contentIsForms && formType ==="contact" ? (
                        <div className={styles.form}>
                            <ContactForm immoscoutId={immoscoutId} exposeLink={exposeLink} />
                        </div>
                    ) : contentIsForms && formType === "bewertung" ? (
                        <div className={styles.form}>
                            <BewertungForm>

                            </BewertungForm>
                        </div>
                    ) : contentIsForms && formType === "kauf" ? (
                        <div className={styles.form}>
                            <KaufForm />
                        </div>
                    ) : (
                        contentLeft
                    )}
                </div>

                <div className={styles.textRight} ref={textRef}>
                    <h2 className={styles.heading}>
                        {heading}
                    </h2>

                    <div className={styles.paragraphs}>
                        <p className={styles.paragraph1}>
                            {paragraph1}
                        </p>
                        {paragraph2 && (
                            <p className={styles.paragraph2}>
                                {paragraph2}
                            </p>
                        )}
                        <div className={styles.buttons}>
                            {buttonText1 && (
                                <Button text={buttonText1}
                                    {...(buttonLink1?.match(/^(mailto:|tel:|http)/) ? { externalLink: buttonLink1 } : { page: buttonLink1 })}
                                />
                            )}
                            {buttonText2 && (
                                <Button text={buttonText2}
                                    {...(buttonLink2?.match(/^(mailto:|tel:|http)/) ? { externalLink: buttonLink2 } : { page: buttonLink2 })}
                                />
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
