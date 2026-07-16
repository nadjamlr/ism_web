// Homepage
// Author: Nadja Müller


// Imports
import BewertungForm from "@/components/forms/bewertungForm";
import SectionHeader from "@/components/SectionHeader";
import HomeHeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";


export default function BewertungPage() {
  return (
    <main className="main">

      <SectionHeader
        line1="Wir bewerten"
        line2="Ihre Immobilie"
        img={HomeHeaderImage}
      />

      <BewertungForm
      />

      <SectionText
        heading="Noch Fragen?"
        paragraph1="Haben Sie weitere Fragen zur Immobilienbewertung oder wünschen Sie eine persönliche Erstberatung? Dann kontaktieren Sie uns gerne über das Kontaktformular, per E-Mail oder telefonisch."
        buttonText1="Mail"
        buttonLink1="mailto:info@ism-mueller.de"
        buttonText2="Telefon"
        buttonLink2="tel:+491712828009"
      />
      
    </main>
  );
}
