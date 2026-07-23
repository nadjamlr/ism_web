// Service / Verkauf Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import SectionServiceItem from "@/components/SectionServiceItem";
import SectionFormLinks from "@/components/SectionFormLinks";
import ServicesData from "@/data/content/services-kauf.json";
import SectionSlider from "@/components/SectionSlider";
import { References } from "@/data/content/references";


const dataServices = ServicesData.Services;

export default function VerkaufPage() {
  return (
    <main className="main">

      <SectionHeader
        line1="KAUF"
        line2="von Immobilien"
        img={HeaderImage}
      />

      <SectionText
        heading="Unser Service"
        paragraph1="Ob als Wohnimmobilie zur Eigennutzung oder als Kapitalanlage – der Kauf einer Immobilie ist eine wichtige Entscheidung und ein bedeutender Schritt in Ihre Zukunft. Bei Immoservice Müller begleiten wir Sie persönlich und zuverlässig auf dem Weg zu Ihrer passenden Immobilie. Mit unserer fundierten Marktkenntnis in und um München und einem sorgfältig ausgewählten Angebot unterstützen wir Sie dabei, die richtige Entscheidung zu treffen."
      />

      <SectionSlider
        title="Referenz Objekte"
        cardType="reference"
        data={References["references"].referenceList.referenceElement}
      />

      {dataServices.map((service, index) => (
        <SectionServiceItem
          key={service.title}
          index={index + 1}
          title={service.title}
          description={service.description}
        />
      ))}

      <SectionFormLinks
      />

      <SectionText
        heading="Anfragen"
        paragraph1="Sie möchten eine Immobilie kaufen? Füllen Sie einfach das Formular aus, und wir melden uns schnellstmöglich persönlich bei Ihnen. Wir freuen uns auf Ihre Nachricht."
        paragraph2="Kontakt"
        buttonText1="Mail"
        buttonLink1="mailto:info@ism-mueller.de"
        buttonText2="Telefon"
        buttonLink2="tel:+49 89 90 89 96 96"
        contentIsForms={true}
        formType="kauf"
      />

    </main>
  );
}
