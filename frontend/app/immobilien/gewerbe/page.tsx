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
        line1="GEWERBE"
        line2="immobilien" 
        img={HeaderImage}
      />

      <SectionImmoSearch
        immotype="gewerbe"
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
