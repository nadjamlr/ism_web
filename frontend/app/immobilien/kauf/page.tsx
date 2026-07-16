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
        line1="KAUF"
        line2="immobilien" 
        img={HeaderImage}
      />

      <SectionImmoSearch2
        immotype="kauf"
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
