// Service / Verkauf Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/teampics/ISM Immobilien Service Müller-team.jpg";
import SectionSlider from "@/components/SectionSlider";
import SectionText from "@/components/SectionText";
import Employees from "@/data/content/employees.json"
import HistoryImage from "@/public/images/image01.jpg"
import ContactForm from "@/components/forms/contactForm"
import SectionNumbers from "@/components/SectionNumbers";
import Values from '@/data/content/values.json'
import SectionGridofThree from "@/components/SectionGridOfThree";


const dataEmployees = Employees.employees;

const dataValues = Values.Values


export default function AboutPage() {


  return (
    <main className="main">

      <SectionHeader 
        line1="ÜBER"
        line2="ISM Müller" 
        img={HeaderImage}
      />

      <SectionGridofThree
        heading="Unsere Werte"
        data={dataValues}
      />

      <SectionText
        heading="Geschichte"
        paragraph1="Seit über 25 Jahren steht Immoservice Müller für Kompetenz, Vertrauen und persönliche Betreuung im Immobilienbereich. Das professionelle Familienunternehmen wurde von Kerstin Möstl gegründet, die bereits seit 1999 erfolgreich in der Immobilienbranche tätig ist. Mit der Unternehmensgründung im Jahr 2004 legte sie den Grundstein für ein regional stark vernetztes Unternehmen mit fundierter Marktkenntnis in und um München. Nach einer Ausbildung außerhalb des Familienunternehmens trat Sohn Sebastian Müller im Jahr 2021 in das Unternehmen ein. Im Jahr 2025 übernahm er die Geschäftsführung. Als langjähriges Mitglied des Familienunternehmens kennt er sowohl den regionalen Immobilienmarkt als auch die Werte und die Philosophie des Hauses genau. Kerstin Möstl bleibt dem Unternehmen weiterhin als Seniorchefin erhalten und bringt ihre langjährige Erfahrung sowie ihr fundiertes Fachwissen weiterhin aktiv in die tägliche Arbeit ein."
        contentIsImage={true}
        imgPath={HistoryImage}
      />

      <SectionSlider
        cardType="team"
        data={dataEmployees}
        title="Unsere Experten"
      />

      <SectionNumbers
      />

      <SectionText
        heading="Öffnungszeiten"
        paragraph1="Wir sind Montag bis Freitag für Sie erreichbar zu folgenden Telefonzeiten:"
        paragraph2="Mo - Fr: 9:00 - 18:00 Uhr"
      />
      
      <SectionText
        heading="Kontakt"
        paragraph1="Füllen Sie gerne das Kontaktformular aus, um weitere Informationen zu unseren Services zu erhalten oder einen Beratungstermin zu vereinbaren."
        buttonText1="Mail"
        buttonLink1="mailto:info@ism-mueller.de"
        buttonText2="Anrufen"
        buttonLink2="tel:+49 89 90 89 96 96"
        contentLeft={<ContactForm />}
      />

    </main>
  );
}
