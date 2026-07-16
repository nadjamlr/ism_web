// Service / Verkauf Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/teampics/ISM Immobilien Service Müller-team.jpg";
import SectionText from "@/components/SectionText";
import ContactForm from "@/components/forms/contactForm";
import SectionOpenPositions from "@/components/SectionOpenPositions"
import OpenPositions from "@/data/content/OpenPosition.json";
import SectionGridofThree from "@/components/SectionGridOfThree";
import Values from "@/data/content/values.json"


const dataValues = Values.Values


export default function KontaktPage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="Karriere"
        line2="bei ISM" 
        img={HeaderImage}
      />

      <SectionGridofThree
        heading="Unsere Werte"
        data={dataValues}
      />

      <SectionOpenPositions
        positions={OpenPositions.OpenPositions}
      />

      <SectionText
        heading="Kontakt"
        paragraph1="Du hast noch nicht das richtige gefunden oder du hast generelle Fragen? DAnn kontaktiere uns ganz einfach über das Kontaktformular oder telefonisch oder per Mail:"
        contentLeft={<ContactForm/>}
      />
      
    </main>
  );
}
