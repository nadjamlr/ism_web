// Author: Nadja Müller
// Kauf Formular auf Kauf-Page

'use client'

// Imports
import { useState } from 'react'
import InputField from "@/components/ui/InputField"
import SelectField from "@/components/ui/SelectField"
import CheckboxField from "@/components/ui/CheckboxField"
import Button from "@/components/ui/Button"
import styles from "./contactForm.module.css"
import { send } from 'process'


export default function KaufForm () {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = () => {
        
        setSubmitted(true)
    }

    return (
        <div className={styles.contactForm}>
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
                <InputField
                    label="Mobil"
                    name="mobil"
                    type="tel"
                    showError={submitted}
                />
            </div>

            <div className={styles.row}>
                <InputField
                    label="Standort"
                    name="standort"
                    showError={submitted}
                />
            </div>
            
            <div className={styles.row}>
                <SelectField
                    label="Immobilientyp"
                    name="immobilientyp"
                    options={['Wohnung', 'Haus', 'Gewerbefläche', 'Keine Angabe']}
                    required
                    showError={submitted}
                />
            </div>

            <div className={styles.row}>
                <InputField
                    label="Größe in m²"
                    name="m²"
                    type="number"
                    required
                    showError={submitted}
                />
            </div>

            <div className={styles.row}>
                <InputField
                    label="Nachricht"
                    name="nachricht"
                    multiline
                    required
                    showError={submitted}
                />
            </div>

            <div className={styles.row}>
                <CheckboxField
                    label="Ich stimme der Verarbeitung meiner personenbezogenen Daten gemäß der Datenschutzerklärung zu. Meine Daten werden ausschließlich zur Bearbeitung meiner Anfrage verwendet und nicht an Dritte weitergegeben."
                    name="datenschutz"
                    required
                    showError={submitted}
                />
            </div>

            <div className={styles.row}>
                <CheckboxField
                    label="Ich verlange ausdrücklich, dass der Immobilienmakler vor Ablauf der Widerrufsfrist mit der Ausführung des Maklervertrags beginnt, und bestätige, dass ich bei vollständiger Vertragserfüllung mein Widerrufsrecht verliere."
                    name="Widerrufsbelehrung"
                    required
                    showError={submitted}
                />
            </div>

            <div className={styles.row}>
                <Button
                    text="Absenden"
                    color="red"
                    size="md"
                    onClick={handleSubmit}
                />
            </div>
        </div>
    )
}
