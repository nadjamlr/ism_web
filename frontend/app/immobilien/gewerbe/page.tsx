// Immobilien Gewerbe page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import SectionImmoSearchToggle from "@/components/SectionImmoSearchToggle";
import { immoscoutService } from "@/services/immoscout.service";


export default async function ImmobilienGewerbePage() {
  const immobilien = await immoscoutService.getProperties();

  return (
    <main className="main">

      <SectionHeader
        line1="GEWERBE"
        line2="Immobilien"
        img={HeaderImage}
      />

      <SectionImmoSearchToggle
        immotype="gewerbe"
        immobilien={immobilien}
      />

      <SectionText
        heading="anfragen"
        paragraph1="Haben Sie Interesse an einer unserer Immobilien? Nutzen Sie einfach das Kontaktformular, und wir melden uns schnellstmöglich persönlich bei Ihnen. Wir freuen uns auf Ihre Nachricht."
        paragraph2="Kontakt"
        buttonText1="Mail"
        buttonLink1="mailto:info@ism-mueller.de"
        buttonText2="Anrufen"
        buttonLink2="tel:+49 89 90 89 96 96"
      />
      
    </main>
  );
}
