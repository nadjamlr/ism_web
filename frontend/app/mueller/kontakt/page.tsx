// Service / Verkauf Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/teampics/ISM Immobilien Service Müller-team.jpg";
import SectionText from "@/components/SectionText";
import ContactForm from "@/components/forms/contactForm";

export default function KontaktPage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="KONTAKT"
        line2="Informationen" 
        img={HeaderImage}
      />

      <SectionText
        heading="Öffnungszeiten"
        paragraph1="Wir sind Montag bis Freitag für Sie erreichbar zu folgenden Telefonzeiten:"
        paragraph2="Mo - Fr: 9:00 - 18:00 Uhr"
      />

      <SectionText
        heading="Kontakt"
        paragraph1="Füllen Sie gerne das Kontaktformular aus, um weitere Informationen zu unseren Services zu erhalten oder einen Beratungstermin zu vereinbaren."
        buttonText1="Mail"
        buttonLink1="mailto:info@ism-mueller.de"
        buttonText2="Telefon"
        buttonLink2="tel:+49 89 90 89 96 96"
        contentLeft={<ContactForm />}
      />
      
    </main>
  );
}
