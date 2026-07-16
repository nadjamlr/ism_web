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
        paragraph1="Besichtigungen & Objektberatung: Wir organisieren Besichtigungstermine und beraten Sie vor Ort in den Immobilien in Bezug auf Ihre Wünsche und Vorstellungen. 
Verhandlungsunterstützung: Wir begleiten Sie bei Preisverhandlungen und helfen dabei, faire Konditionen für Käufer und Verkäufer zu erzielen.
Vorbereitung von Kaufverträgen: Wir besorgen alle notwendigen Unterlagen und bereiten die Kaufverträge vor, sodass alle rechtlichen Schritte professionell und korrekt abgewickelt werden.
Abnahme und Übergabe der Immobilie: Wir begleiten Sie zuverlässig bei der Abnahme und Übergabe. Dabei prüfen wir alle Details und klären offene Fragen, damit Sie Ihre Immobilie in einwandfreiem Zustand erhalten.
Persönlicher Ansprechpartner: Von der ersten Anfrage bis zur Schlüsselübergabe stehen wir Ihnen als feste Ansprechpartner persönlich und zuverlässig zur Seite."
        buttonText1="Finde deine Traumimmobilie"
      />

      <SectionFormLinks
      />

      <KaufForm
      />
      
    </main>
  );
}
