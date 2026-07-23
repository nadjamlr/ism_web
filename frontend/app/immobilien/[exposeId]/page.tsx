// Immobilien Expose page
// Author: Nadja Müller


// Imports
import SectionHeaderExpose from "@/components/SectionHeaderExpose";
import { ImmoScoutData } from "@/data/content/immoscout-data";
import SectionSlider from "@/components/SectionSlider";
import SectionText from "@/components/SectionText";
import { ImmobilienProps } from "@/types/immobilie";
import { notFound } from "next/navigation";
import Eckdaten from "@/components/ui/Eckdaten";
import SearchMap from "@/components/ui/SearchMap";
import BackButton from "@/components/ui/BackButton";
import { EckdatenItem } from "@/types/eckdaten";


export default async function ExposePage({params}
  : {
    params: Promise<{exposeId: string}>;
  }) {

    const exposeId = (await params).exposeId;

    const allImmobilien = ImmoScoutData["realestates.realEstates"].realEstateList.realEstateElement;

    const immobilie = allImmobilien.find(
      (item: ImmobilienProps) => item["@id"] === exposeId
    );

    if (!immobilie) {
      notFound();
    }

    const weitereImmobilien = allImmobilien.filter(
      (item: ImmobilienProps) => item["@id"] !== exposeId
    );

    const priceDisplay = immobilie.price
      ? immobilie.price.priceIntervalType === "MONTH"
        ? `${immobilie.price.value.toLocaleString("de-DE")} € / Monat`
        : `${immobilie.price.value.toLocaleString("de-DE")} €`
      : "Auf Anfrage";

    const eckdaten = [
      immobilie.livingSpace ? `Wohnfläche: ${immobilie.livingSpace} m²` : null,
      immobilie.plotArea ? `Grundstück: ${immobilie.plotArea} m²` : null,
      immobilie.numberOfRooms ? `Zimmer: ${immobilie.numberOfRooms}` : null,
      immobilie.numberOfBedRooms ? `Schlafzimmer: ${immobilie.numberOfBedRooms}` : null,
      immobilie.numberOfBathRooms ? `Badezimmer: ${immobilie.numberOfBathRooms}` : null,
      `Preis: ${priceDisplay}`,
      immobilie.address.street ? `Adresse: ${immobilie.address.street} ${immobilie.address.houseNumber || ""}, ${immobilie.address.postcode} ${immobilie.address.city}` : `Ort: ${immobilie.address.postcode} ${immobilie.address.city}`,
    ].filter(Boolean).join("\n");

    const eckdatenCardDetails = [
      immobilie.livingSpace ? { title: "size", info: `${immobilie.livingSpace} m²` } : null,
      immobilie.numberOfRooms ? { title: "rooms", info: `${immobilie.numberOfRooms}` } : null,
      immobilie.numberOfBedRooms ? { title: "bedrooms", info: `${immobilie.numberOfBedRooms}` } : null,
      immobilie.numberOfBathRooms ? { title: "bathrooms", info: `${immobilie.numberOfBathRooms}` } : null,
      immobilie.balcony || immobilie.garden ? { title: "outdoor", info: [immobilie.balcony && "Balkon", immobilie.garden && "Garten"].filter(Boolean).join(", ") } : null,
      immobilie.parkingSpaceType && immobilie.parkingSpaceType !== "NONE" ? { title: "parking", info: immobilie.parkingSpaceType } : null,
      immobilie.energyPerformanceCertificate?.energyEfficiencyClass ? { title: "energyclass", info: immobilie.energyPerformanceCertificate.energyEfficiencyClass } : null,
      immobilie.energyPerformanceCertificate?.thermalCharacteristic ? { title: "energyconsumption", info: `${immobilie.energyPerformanceCertificate.thermalCharacteristic} kWh/(m²·a)` } : null,
    ].filter(Boolean) as EckdatenItem[]


    const floorPlanAttachment = immobilie.attachments?.attachment.find((att) =>
      att.title.toLowerCase().includes("grundriss") || att.title.toLowerCase().includes("floorplan")
    );
    const floorPlanUrl = floorPlanAttachment?.urls?.[0]?.url?.[0];

    // Bevorzugt den von der API gelieferten m²-Preis, berechnet ihn sonst selbst.
    const pricePerSqm = immobilie.pricePerSqm ?? (immobilie.price?.value && immobilie.livingSpace
      ? immobilie.price.value / immobilie.livingSpace
      : undefined);

    const ausstattung = [
      immobilie.furnishingNote,
      immobilie.balcony ? "Balkon" : null,
      immobilie.garden ? "Garten" : null,
      immobilie.lift ? "Aufzug" : null,
      immobilie.cellar ? "Keller" : null,
      immobilie.guestToilet ? "Gäste-WC" : null,
      immobilie.parkingSpaceType && immobilie.parkingSpaceType !== "NONE" ? `Stellplatz: ${immobilie.parkingSpaceType}` : null,
      immobilie.energyPerformanceCertificate?.energyEfficiencyClass ? `Energieeffizienzklasse: ${immobilie.energyPerformanceCertificate.energyEfficiencyClass}` : null,
    ].filter(Boolean).join("\n");

  return (
    <main className="main">

      <BackButton />

      <SectionHeaderExpose
        line1={immobilie.title}
        line2={immobilie.address.city}
        images={immobilie.titlePicture?.urls[0]?.url}
        gesamtmiete={immobilie.price.value}
        kaltmiete={immobilie.price.value}
        nk={immobilie.price.value}
        address={immobilie.address}
        floorPlan={floorPlanUrl}
        immoscoutId={immobilie["@id"]}
        pricePerSqm={pricePerSqm}
        deposit={immobilie.deposit?.value}
        parkingCost={immobilie.parkingSpacePrice?.value}
      />

      <SectionText
        heading="Eckdaten"
        paragraph1={eckdaten}
        contentLeft={<Eckdaten eckdatenList={eckdatenCardDetails} />}
      />

      {immobilie.descriptionNote && (
        <SectionText
          heading="Beschreibung"
          paragraph1={immobilie.descriptionNote}
          contentIsImage={true}
          imgPath={immobilie.titlePicture?.urls?.[0]?.url?.[0]}
        />
      )}

      {immobilie.locationNote && (
        <SectionText
          heading="Lage"
          paragraph1={immobilie.locationNote}
          contentLeft={<SearchMap immobilien={[immobilie]} />}
        />
      )}

      {ausstattung && (
        <SectionText
          heading="Ausstattung"
          paragraph1={ausstattung}
        />
      )}

      {immobilie.otherNote && (
        <SectionText
          heading="Sonstiges"
          paragraph1={immobilie.otherNote}
        />
      )}

      <SectionText
        heading="Anfragen"
        paragraph1="Haben Sie Interesse an einer unserer Immobilien? Nutzen Sie einfach das Kontaktformular, und wir melden uns schnellstmöglich persönlich bei Ihnen. Wir freuen uns auf Ihre Nachricht."
        paragraph2="Kontakt"
        buttonText1="Mail"
        buttonLink1="mailto:info@ism-mueller.de"
        buttonText2="Telefon"
        buttonLink2="tel:+49 89 90 89 96 96"
        contentIsForms={true}
        formType="contact"
        immoscoutId={immobilie["@id"]}
        exposeLink={`/immobilien/${exposeId}`}
      />

      {weitereImmobilien.length > 0 && (
        <SectionSlider
          cardType="immobilie"
          title="Weitere Immobilien"
          data={weitereImmobilien}
        />
      )}

    </main>
  );
}
