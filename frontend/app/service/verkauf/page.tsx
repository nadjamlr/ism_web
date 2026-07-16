// Service / Verkauf Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import SectionFormLinks from "@/components/SectionFormLinks";
import SectionGridofThree from "@/components/SectionGridOfThree";
import Services from "@/data/content/services.json"
import ContactForm from "@/components/forms/contactForm";
import SectionSlider from "@/components/SectionSlider";
import { References } from "@/data/content/references";

const dataServices = Services.Services


export default function VerkaufPage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="Verkaufe"
        line2="deine Immobilie" 
        img={HeaderImage}
      />

      <SectionText
        heading="Heading"
        paragraph1="Du brauchst Hilfe bei dem Verkauf deiner Immobilie? Dann bist du hier genau richtig. Lorem ipsum"
      />

      <SectionGridofThree
        heading="Unsere Services"
        data={dataServices}
      />

      <SectionSlider
        title="Referenz Objekte"
        cardType="reference"
        data={References["references"].referenceList.referenceElement}
      />

      <SectionFormLinks
      />

      <SectionText
        heading="Kontakt"
        paragraph1="Kontaktieren Sie uns jetzt"
        contentLeft={<ContactForm/>}
      />
      
    </main>
  );
}
