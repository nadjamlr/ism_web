// Custom Leaflet Zoom Controls
// Author: Nadja Müller

'use client'

import { useMap } from 'react-leaflet'
import styles from './SearchMap.module.css'

export default function MapZoomControls() {
    const map = useMap()

    return (
        <div className={styles.zoomControls}>
            <button
                type="button"
                className={styles.zoomButton}
                onClick={() => map.zoomIn()}
                aria-label="Vergrößern"
            >
                +
            </button>
            <button
                type="button"
                className={styles.zoomButton}
                onClick={() => map.zoomOut()}
                aria-label="Verkleinern"
            >
                −
            </button>
        </div>
    )
}
