// Service / Verkauf Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import SectionFormLinks from "@/components/SectionFormLinks";
import SectionServiceItem from "@/components/SectionServiceItem";
import Services from "@/data/content/services-verkauf.json"
import ContactForm from "@/components/forms/contactForm";
import SectionSlider from "@/components/SectionSlider";
import { References } from "@/data/content/references";

const dataServices = Services.Services


export default function VerkaufPage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="VERKAUF"
        line2="von Immobilien" 
        img={HeaderImage}
      />

      <SectionText
        heading="Unser Service"
        paragraph1="Bei Immoservice Müller unterstützen wir Sie umfassend und persönlich beim Verkauf Ihrer Immobilie – vom ersten Beratungsgespräch bis zum erfolgreichen Abschluss. Unser Ziel ist es, den Verkauf für Sie effizient, transparent und marktgerecht zu gestalten."
      />

      <SectionSlider
        title="Referenz Objekte"
        cardType="reference"
        data={References["references"].referenceList.referenceElement}
      />

      <section className="servicesSection">
        {dataServices.map((service, index) => (
          <SectionServiceItem
            key={service.title}
            index={index + 1}
            title={service.title}
            description={service.description}
          />
        ))}
      </section>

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
