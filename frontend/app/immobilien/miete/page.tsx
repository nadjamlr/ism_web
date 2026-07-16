// Immobilien Miet page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HomeHeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import SectionImmoSearch from "@/components/SectionImmoSearch";


export default function ImmobilienMietePage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="miet"
        line2="immobilien" 
        img={HomeHeaderImage}
      />

      <SectionImmoSearch
        immotype="miet"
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
