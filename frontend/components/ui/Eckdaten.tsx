// Author: Nadja Müller
// Eckdaten UI for Expose Page


// Imports
import CardEckdaten from "./Cards/CardEckdaten";
import styles from './Eckdaten.module.css'
import { EckdatenProps } from '@/types/eckdaten'


export default function Eckdaten({eckdatenList}: EckdatenProps) {
    return (
        <div className={styles.eckdaten}>
            {eckdatenList.map((item, index) => (
                <CardEckdaten
                    key={index}
                    title={item.title}
                    info={item.info}
                />
            ))}
        </div>
    )
}