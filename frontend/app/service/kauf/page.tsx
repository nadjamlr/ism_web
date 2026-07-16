// Service / Verkauf Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import KaufForm from "@/components/forms/kaufForm";
import SectionFormLinks from "@/components/SectionFormLinks";


export default function VerkaufPage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="Kaufe"
        line2="eine immobilien" 
        img={HeaderImage}
      />

      <SectionText 
        heading="unser service"
        paragraph1="Wir helfen Ihnen, ihre Traumimmobilie zu finden. Von der richtigen Auswahl über die Besichtigung bis zu einer sorgfältigen Kaufabwicklung kümmern wir uns um den kompletten Service."
        buttonText1="Finde deine Traumimmobilie"
      />

      <SectionFormLinks
      />

      <KaufForm
      />
      
    </main>
  );
}
