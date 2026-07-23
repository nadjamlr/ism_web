// Service / Vermietung Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import SectionFormLinks from "@/components/SectionFormLinks";
import SectionServiceItem from "@/components/SectionServiceItem";
import Services from "@/data/content/services-vermietung.json"
import SectionSlider from "@/components/SectionSlider";
import { References } from "@/data/content/references";
import ContactForm from "@/components/forms/contactForm";

const dataServices = Services.Services

export default function VermietungPage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="VERMIETUNG"
        line2="von Immobilien" 
        img={HeaderImage}
      />

      <SectionText
        heading="Unser Service"
        paragraph1="Bei Immoservice Müller unterstützen wir Sie professionell und persönlich bei der Vermietung Ihrer Immobilie vom ersten Beratungsgespräch bis zur erfolgreichen Schlüsselübergabe. Wir wählen Interessenten gezielt aus, prüfen potenzielle Mieter sorgfältig auf Seriosität und Bonität und beraten Sie kompetent bei der finalen Entscheidung. Unser Ziel ist es, den Vermietungsprozess für Sie effizient, transparent und stressfrei zu gestalten."
      />

      <SectionSlider
        title="Referenz Objekte"
        cardType="reference"
        data={References["references"].referenceList.referenceElement}
      />      

      {dataServices.map((service, index) => (
        <SectionServiceItem
          key={service.title}
          index={index + 1}
          title={service.title}
          description={service.description}
        />
      ))}

      <SectionFormLinks />

      <SectionText
        heading="Kontakt"
        paragraph1="Kontaktieren Sie uns jetzt"
        contentLeft={<ContactForm/>}
      />
      
    </main>
  );
}
