// Author: Nadja Müller
// Bewertungs Formular

'use client'

// Imports
import { useState } from 'react'
import InputField from "@/components/ui/InputField"
import SelectField from "@/components/ui/SelectField"
import CheckboxField from "@/components/ui/CheckboxField"
import Button from "@/components/ui/Button"
import styles from "./bewertungForm.module.css"


export default function BewertungForm () {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = () => {
        setSubmitted(true)
    }

    return (
        <section className={styles.sectionFrame}>
            <div className={styles.bewertungForm}>

                {/* Immobilien-Details */}
                <h3>Angaben zur Immobilie</h3>

                <div className={styles.row}>
                    <SelectField
                        label="Immobilienart"
                        name="immobilienart"
                        options={['Wohnung', 'Einfamilienhaus', 'Mehrfamilienhaus', 'Doppelhaushälfte', 'Reihenhaus', 'Grundstück', 'Gewerbe']}
                        required
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <InputField
                        label="Straße & Hausnummer"
                        name="adresse"
                        required
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <InputField
                        label="PLZ"
                        name="plz"
                        required
                        showError={submitted}
                    />
                    <InputField
                        label="Ort"
                        name="ort"
                        required
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <InputField
                        label="Wohnfläche (m²)"
                        name="wohnflaeche"
                        required
                        showError={submitted}
                    />
                    <InputField
                        label="Grundstücksfläche (m²)"
                        name="grundstuecksflaeche"
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <InputField
                        label="Anzahl Zimmer"
                        name="zimmer"
                        required
                        showError={submitted}
                    />
                    <InputField
                        label="Baujahr"
                        name="baujahr"
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <SelectField
                        label="Zustand"
                        name="zustand"
                        options={['Erstbezug', 'Neuwertig', 'Modernisiert', 'Gepflegt', 'Renovierungsbedürftig']}
                        showError={submitted}
                    />
                    <SelectField
                        label="Ausstattung"
                        name="ausstattung"
                        options={['Einfach', 'Normal', 'Gehoben', 'Luxus']}
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <InputField
                        label="Zusätzliche Informationen"
                        name="zusatzinfo"
                        multiline
                        showError={submitted}
                    />
                </div>

                {/* Kontaktdaten */}
                <h3>Ihre Kontaktdaten</h3>

                <div className={styles.row}>
                    <SelectField
                        label="Anrede"
                        name="anrede"
                        options={['Herr', 'Frau', 'Divers', 'Keine Angabe']}
                        required
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <InputField
                        label="Vorname"
                        name="vorname"
                        required
                        showError={submitted}
                    />
                    <InputField
                        label="Nachname"
                        name="nachname"
                        required
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <InputField
                        label="E-Mail"
                        name="email"
                        type="email"
                        required
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <InputField
                        label="Telefon"
                        name="telefon"
                        type="tel"
                        showError={submitted}
                    />
                </div>

                {/* DSGVO & Absenden */}
                <div className={styles.row}>
                    <CheckboxField
                        label="Ich stimme der Verarbeitung meiner personenbezogenen Daten gemäß der Datenschutzerklärung zu. Meine Daten werden ausschließlich zur Bearbeitung meiner Anfrage verwendet und nicht an Dritte weitergegeben."
                        name="datenschutz"
                        required
                        showError={submitted}
                    />
                </div>

                <div className={styles.row}>
                    <Button
                        text="Bewertung anfordern"
                        color="red"
                        size="md"
                        onClick={handleSubmit}
                    />
                </div>
            </div>
       </section> 
    )
}
