// Homepage
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HomeHeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import LeftServices from "@/components/ui/LeftComponents/LeftServices";
import SectionSlider from "@/components/SectionSlider";
import { immoscoutService } from "@/services/immoscout.service";
import { References } from "@/data/content/references";
import SectionNumbers from "@/components/SectionNumbers";
import Teamimage from "@/public/teampics/ISM Immobilien Service Müller-team.jpg"
import SectionFormLinks from "@/components/SectionFormLinks";


export default async function Home() {
  const properties = await immoscoutService.getProperties();

  return (
    <main className="main">

      <SectionHeader 
        line1="immoservice"
        line2="müller" 
        img={HomeHeaderImage}
      />

      <SectionText
        heading="Unser Service"
        paragraph1="Als Ihr zuverlässiger Partner im Immobilienverkauf bieten wir Ihnen einen umfassenden Service. Wir übernehmen die Aufnahme Ihrer Wohnung, kümmern uns um die Einholung aller erforderlichen Unterlagen und erstellen eine präzise Verkaufspreisberechnung. Ein professionelles, ansprechendes Exposé wird von uns erstellt, um Ihre Immobilie bestmöglich für den Verkauf oder die Vermietung zu präsentieren."
        contentLeft={<LeftServices services={["Vermietung", "Verkauf", "Verwaltung", "Bewertung", "Beratung"]} />}
        buttonText1="Kontakt"
        buttonLink1="/mueller/kontakt"
      />

      <SectionSlider
        title="Aktuelle Immobilien"
        cardType="immobilie"
        data={properties}
      />

      <SectionNumbers />

      <SectionText
        heading="Über uns"
        paragraph1="Als professionelles Familienunternehmen steht Immoservice Müller seit über 25 Jahren für persönliche Betreuung, Vertrauen und fundierte Marktkenntnis in und um München. Wir begleiten unsere Kundinnen und Kunden zuverlässig bei der Vermietung, dem Verkauf und dem Kauf von Immobilien. Dabei legen wir großen Wert auf individuelle Beratung und eine transparente Abwicklung. Durch unsere regionale Verwurzelung, langjährige Erfahrung und unser persönliches Engagement sorgen wir dafür, dass Ihre Immobilie in den besten Händen ist."
        contentIsImage={true}
        imgPath={Teamimage}
        buttonText1="Mehr"
        buttonLink1="/mueller/ueber-uns"
      />

      <SectionSlider
        title="Referenz Projekte"
        cardType="reference"
        data={References["references"].referenceList.referenceElement}
      />

      <SectionText
        heading="Kontakt"
        paragraph1="Haben Sie Fragen zu einer Immobilie, möchten Ihre Immobilie vermieten oder verkaufen oder interessieren Sie sich für ein Angebot? Wir sind gerne für Sie da. Nutzen Sie einfach das Kontaktformular, und wir melden uns schnellstmöglich persönlich bei Ihnen. Wir freuen uns auf Ihre Nachricht."
        paragraph2="Kontakt"
        buttonText1="Mail"
        buttonLink1="mailto:info@immoservice-mueller.de"
        buttonText2="Anrufen"
        buttonLink2="tel:+491712828009"
        contentIsForms={true}
        formType="contact"
      />

      <SectionFormLinks
      />
      
    </main>
  );
}
