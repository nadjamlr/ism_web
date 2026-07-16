// Service / Vermietung Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import SectionFormLinks from "@/components/SectionFormLinks";
import SectionGridofThree from "@/components/SectionGridOfThree";
import Services from "@/data/content/services.json"

const dataServices = Services.Services

export default function VermietungPage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="Vermiete"
        line2="deine Immobilie" 
        img={HeaderImage}
      />

      <SectionText
        heading="Heading"
        paragraph1="Du brauchst Hilfe bei der Vermietung deiner Immobilie? Dann bist du hier genau richtig. Lorem ipsum"
      />

      <SectionGridofThree
        heading="unsere service"
        data={dataServices}
      />

      <SectionFormLinks
        heading="Forms"
        paragraph="Sie wollen"
      />

      
    </main>
  );
}
