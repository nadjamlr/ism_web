// Immobilien Gewerbe page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import SectionImmoSearch from "@/components/SectionImmoSearch";


export default function ImmobilienGewerbePage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="gewerbe"
        line2="immobilien" 
        img={HeaderImage}
      />

      <SectionImmoSearch
        immotype="gewerbe"
      />

      <SectionText
        heading="anfragen"
        paragraph1="Füllen Sie problemlos das Formular aus, um weitere Details zur Immobilie zu erhalten.
Oder kontaktieren Sie einfach unser Team direkt, um einen Besichtigungstermin zu vereinbaren."
        paragraph2="Kontakt"
        buttonText1="Mail"
        buttonText2="Anrufen"
      />
      
    </main>
  );
}
