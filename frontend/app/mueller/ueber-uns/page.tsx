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
        line1="Über"
        line2="ISM Müller" 
        img={HeaderImage}
      />

      <SectionGridofThree
        heading="Unsere Werte"
        data={dataValues}
      />

      <SectionText
        heading="Geschichte"
        paragraph1="Seit der Gründung unseres Unternehmens durch Frau Kerstin Möstl im Jahr 2004 blicken wir auf eine langjährige Erfolgsgeschichte zurück. Frau Möstl, die bereits seit 1999 in der Immobilienbranche tätig ist, hat sich durch ihre Expertise und ihre Leidenschaft für Immobilien einen Namen gemacht. Als Seniorchefin wird sie auch weiterhin mit ihrem fundierten Wissen und ihrer langjährigen Erfahrung aktiv an der Seite unseres Teams stehen, um Ihnen mit Rat und Tat zur Seite zu stehen."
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
        paragraph1="Füllen Sie problemlos das Formular aus, um weitere Details zur Immobilie zu erhalten.
Oder kontaktieren Sie einfach unser Team direkt, um einen Besichtigungstermin zu vereinbaren."
        paragraph2="Kontakt"
        buttonText1="Mail"
        buttonText2="Anrufen"
        contentLeft={<ContactForm />}
      />

    </main>
  );
}
