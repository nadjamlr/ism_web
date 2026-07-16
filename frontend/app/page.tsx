// Homepage
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HomeHeaderImage from "@/public/images/HomeHeaderImage.png";
import SectionText from "@/components/SectionText";
import LeftServices from "@/components/ui/LeftComponents/LeftServices";
import SectionSlider from "@/components/SectionSlider";
import { ImmoScoutData } from "@/data/content/immoscout-data";
import { References } from "@/data/content/references";
import SectionNumbers from "@/components/SectionNumbers";
import Teamimage from "@/public/teampics/ISM Immobilien Service Müller-team.jpg"
import SectionFormLinks from "@/components/SectionFormLinks";


export default function Home() {
  return (
    <main className="main">

      <SectionHeader 
        line1="immoservice"
        line2="müller" 
        img={HomeHeaderImage}
      />

      <SectionText
        heading="Unser Service"
        paragraph1="Als Ihr zuverlässiger Partner im Immobilienverkauf bieten wir Ihnen einen umfassenden Service. Wir übernehmen die Aufnahme Ihrer Wohnung, kümmern uns um die Einholung aller erforderlichen Unterlagen und erstellen eine präzise Verkaufspreisberechnung. Ein professionelles, ansprechendes Exposé wird von uns erstellt, um Ihre Immobilie bestmöglich zu präsentieren."
        contentLeft={<LeftServices services={["Vermietung", "Verkauf", "Verwaltung", "Bewertung", "Beratung"]} />}
        buttonText1="Kontakt"
        buttonLink1="/mueller/kontakt"
      />

      <SectionSlider
        title="Aktuelle Immobilien"
        cardType="immobilie"
        data={ImmoScoutData["realestates.realEstates"].realEstateList.realEstateElement}
      />

      <SectionNumbers />

      <SectionFormLinks
      />

      <SectionText
        heading="Über uns"
        paragraph1="Lorem ipsum dolor sit amet consectetur. Est scelerisque lorem posuere lorem. Massa quis odio dui faucibus tincidunt id adipiscing. Phasellus orci lectus pretium est vulputate. Neque nisi leo consectetur nisl blandit ullamcorper."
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
        paragraph1="Füllen Sie problemlos das Formular aus, um weitere Details zur Immobilie zu erhalten.
Oder kontaktieren Sie einfach unser Team direkt, um einen Besichtigungstermin zu vereinbaren."
        paragraph2="Kontakt"
        buttonText1="Mail"
        buttonLink1="mailto:info@immoservice-mueller.de"
        buttonText2="Anrufen"
        buttonLink2="tel:+491712828009"
        contentIsForms={true}
        formType="contact"
      />
      
    </main>
  );
}
