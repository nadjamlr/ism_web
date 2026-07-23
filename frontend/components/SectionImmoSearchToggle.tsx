// Author: Nadja Müller
// Toggle between grid (SectionImmoSearch2) and map (SectionImmoSearch) view

'use client'

import { useState } from 'react'
import { ViewGridIcon, DrawingPinIcon } from '@radix-ui/react-icons'
import styles from './SectionImmoSearchToggle.module.css'
import { SectionImmoSearchToggleProps } from '@/types/sectionImmoSearchToggle'
import SectionImmoSearch from './SectionImmoSearchMap'
import SectionImmoSearch2 from './SectionImmoSearchRaster'


export default function SectionImmoSearchToggle({ immotype }: SectionImmoSearchToggleProps) {
    const [view, setView] = useState<'grid' | 'map'>('grid')

    return (
        <>
            <div className={styles.sectionFrame}>
                <div className={styles.toggle}>
                    <button
                        type="button"
                        className={`${styles.toggleButton} ${view === 'grid' ? styles.active : ''}`}
                        onClick={() => setView('grid')}
                        aria-pressed={view === 'grid'}
                    >
                        <ViewGridIcon width={18} height={18} />
                        Raster
                    </button>
                    <button
                        type="button"
                        className={`${styles.toggleButton} ${view === 'map' ? styles.active : ''}`}
                        onClick={() => setView('map')}
                        aria-pressed={view === 'map'}
                    >
                        <DrawingPinIcon width={18} height={18} />
                        Karte
                    </button>
                </div>
            </div>

            {view === 'grid' ? (
                <SectionImmoSearch2 immotype={immotype} />
            ) : (
                <SectionImmoSearch immotype={immotype} />
            )}
        </>
    )
}
