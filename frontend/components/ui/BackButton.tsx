// Back Button - returns to the previous page in browser history
// Author: Nadja Müller

'use client'

import { useRouter } from 'next/navigation'
import { ChevronLeftIcon } from '@radix-ui/react-icons'
import styles from './BackButton.module.css'

export default function BackButton() {
    const router = useRouter()

    return (
        <div className={styles.sectionFrame}>
            <button
                type="button"
                className={styles.backButton}
                onClick={() => router.back()}
            >
                <ChevronLeftIcon width={18} height={18} />
                Zurück
            </button>
        </div>
    )
}
