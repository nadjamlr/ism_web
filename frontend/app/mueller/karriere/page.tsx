// Service / Verkauf Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import HeaderImage from "@/public/teampics/ISM Immobilien Service Müller-team.jpg";
import SectionText from "@/components/SectionText";
import ContactForm from "@/components/forms/contactForm";
import SectionOpenPositions from "@/components/SectionOpenPositions"
import OpenPositions from "@/data/content/OpenPosition.json";
import SectionGridofThree from "@/components/SectionGridOfThree";
import TeamValues from "@/data/content/team_values.json"


const dataTeamValues = TeamValues.TeamValues

export default function KontaktPage() {
  return (
    <main className="main">

      <SectionHeader 
        line1="KARRIERE"
        line2="bei ISM" 
        img={HeaderImage}
      />

      <SectionGridofThree
        heading="Unsere Werte"
        data={dataTeamValues}
      />

      <SectionOpenPositions
        positions={OpenPositions.OpenPositions}
      />

      <SectionText
        heading="Kontakt"
        paragraph1="Möchten Sie sich bei uns bewerben oder haben Sie Fragen zu offenen Stellen? Dann kontaktieren Sie uns einfach über das Kontaktformular, per E-Mail oder telefonisch. Wir freuen uns auch über Initiativbewerbungen!"
        contentLeft={<ContactForm/>}
      />
      
    </main>
  );
}
