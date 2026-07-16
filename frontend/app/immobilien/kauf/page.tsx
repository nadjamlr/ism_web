// Immobilien Kauf page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import SectionImmoSearch2 from "@/components/SectionImmoSearch2";


export default function ImmobilienKaufPage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="kauf"
        line2="immobilien" 
        img={HeaderImage}
      />

      <SectionImmoSearch2
        immotype="kauf"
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
