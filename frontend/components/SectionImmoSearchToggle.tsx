// Author: Nadja Müller
// Toggle between grid (SectionImmoSearch2) and map (SectionImmoSearch) view

'use client'

import { useState } from 'react'
import { Map as MapIcon } from 'lucide-react'
import { LayoutGrid as GridIcon } from 'lucide-react'
import styles from './SectionImmoSearchToggle.module.css'
import { SectionImmoSearchToggleProps } from '@/types/sectionImmoSearchToggle'
import SectionImmoSearch from './SectionImmoSearchMap'
import SectionImmoSearch2 from './SectionImmoSearchRaster'


export default function SectionImmoSearchToggle({ immotype, immobilien }: SectionImmoSearchToggleProps) {
    const [view, setView] = useState<'grid' | 'map'>('grid')

    const viewToggle = (
        <div className={styles.toggle}>
            <button
                type="button"
                className={`${styles.toggleButton} ${view === 'grid' ? styles.active : ''}`}
                onClick={() => setView('grid')}
                aria-label="Rasteransicht"
                aria-pressed={view === 'grid'}
            >
                <GridIcon size={18} />
            </button>
            <button
                type="button"
                className={`${styles.toggleButton} ${view === 'map' ? styles.active : ''}`}
                onClick={() => setView('map')}
                aria-label="Kartenansicht"
                aria-pressed={view === 'map'}
            >
                <MapIcon size={18} />
            </button>
        </div>
    )

    return view === 'grid' ? (
        <SectionImmoSearch2 immotype={immotype} immobilien={immobilien} viewToggle={viewToggle} />
    ) : (
        <SectionImmoSearch immotype={immotype} immobilien={immobilien} viewToggle={viewToggle} />
    )
}
