// Button component Standard
// Author: Nadja Müller


// Imports
import { ButtonProps } from '@/types/button'
import styles from './Button.module.css'
import Image from 'next/image'
import Link from 'next/link'


export default function Button({
    text,
    icon,
    onClick,
    externalLink,
    page,
    className = '',
    color,
    size = 'md',
    disabled = false,
    type = 'button'
}: ButtonProps) {

    const buttonClasses = `${styles.button} ${color ? styles[color] : ''} ${size ? styles[size] : ''} ${className} ${disabled ? styles.disabled : ''}`

    const content = icon && text ? (
        // Icon mit Text
        <>
            <span className={styles.icon}>
                <Image src={icon} alt="" width={24} height={24} />
            </span>
            <span className={styles.text}>{text}</span>
        </>
    ) : icon ? (
        // Nur Icon
        <span className={styles.icon}>
            <Image src={icon} alt={text || 'Button'} width={24} height={24} />
        </span>
    ) : (
        // Nur Text
        <span className={styles.text}>{text}</span>
    )

    // Externer Link → neuer Tab
    if (externalLink && !disabled) {
        return (
            <a
                href={externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses}
            >
                {content}
            </a>
        )
    }

    // Interne Page → Next.js Link
    if (page && !disabled) {
        return (
            <Link href={page} className={buttonClasses}>
                {content}
            </Link>
        )
    }

    // Fallback → onClick Handler
    return (
        <button
            type={type}
            className={buttonClasses}
            onClick={!disabled && onClick ? onClick : undefined}
            disabled={disabled}
        >
            {content}
        </button>
    )
}