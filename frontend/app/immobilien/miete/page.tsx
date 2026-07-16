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
        line1="MIET"
        line2="immobilien" 
        img={HomeHeaderImage}
      />

      <SectionImmoSearch
        immotype="miet"
      />

      <SectionText
        heading="anfragen"
        paragraph1="Haben Sie Interesse an einer unserer Immobilien? Nutzen Sie einfach das Kontaktformular, und wir melden uns schnellstmöglich persönlich bei Ihnen. Wir freuen uns auf Ihre Nachricht."
        paragraph2="Kontakt"
        buttonText1="Mail"
        buttonText2="Anrufen"
      />
      
    </main>
  );
}
