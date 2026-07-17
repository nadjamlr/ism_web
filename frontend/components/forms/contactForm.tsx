// Author: Nadja Müller
// Kontakt Formular

'use client'

// Imports
import { useState } from 'react'
import InputField from "@/components/ui/InputField"
import SelectField from "@/components/ui/SelectField"
import CheckboxField from "@/components/ui/CheckboxField"
import Button from "@/components/ui/Button"
import styles from "./contactForm.module.css"
import { ContactFormProps } from "@/types/contactForm"


export default function ContactForm ({ immoscoutId, exposeLink }: ContactFormProps) {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = () => {

        setSubmitted(true)
    }

    return (
        <div className={styles.contactForm}>
            {immoscoutId && (
                <h4 className={styles.immoscoutId}>ImmoScout ID: {immoscoutId}</h4>
            )}

            {immoscoutId && <input type="hidden" name="immoscoutId" value={immoscoutId} readOnly />}
            {exposeLink && <input type="hidden" name="exposeLink" value={exposeLink} readOnly />}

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
                    label="Straße"
                    name="strasse"
                    showError={submitted}
                />
            </div>

            <div className={styles.row}>
                <InputField
                    label="PLZ"
                    name="plz"
                    showError={submitted}
                />
                <InputField
                    label="Stadt"
                    name="stadt"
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
