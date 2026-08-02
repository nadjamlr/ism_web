// Immobilien Expose page
// Author: Nadja Müller


// Imports
import SectionHeaderExpose from "@/components/SectionHeaderExpose";
import { immoscoutService } from "@/services/immoscout.service";
import SectionSlider from "@/components/SectionSlider";
import SectionText from "@/components/SectionText";
import { ImmobilienProps } from "@/types/immobilie";
import { notFound } from "next/navigation";
import Eckdaten from "@/components/ui/Eckdaten";
import SearchMap from "@/components/ui/SearchMap";
import { EckdatenItem } from "@/types/eckdaten";


export default async function ExposePage({params}
  : {
    params: Promise<{exposeId: string}>;
  }) {

    const exposeId = (await params).exposeId;

    const allImmobilien = await immoscoutService.getProperties();

    const immobilie = allImmobilien.find(
      (item: ImmobilienProps) => item["@id"] === exposeId
    );

    if (!immobilie) {
      notFound();
    }

    const detail = await immoscoutService.getPropertyDetail(exposeId);
    const attachments = await immoscoutService.getAttachments(exposeId);

    const galleryImages = attachments.length > 0
      ? attachments.filter((att) => !att.isFloorplan).map((att) => att.url)
      : immobilie.titlePicture?.urls[0]?.url ?? [];

    const floorPlanUrl = attachments.find((att) => att.isFloorplan)?.url;

    const weitereImmobilien = allImmobilien.filter(
      (item: ImmobilienProps) => item["@id"] !== exposeId
    );

    const priceDisplay = immobilie.price
      ? immobilie.price.priceIntervalType === "MONTH"
        ? `${immobilie.price.value.toLocaleString("de-DE")} € / Monat`
        : `${immobilie.price.value.toLocaleString("de-DE")} €`
      : "Auf Anfrage";

    // Wohnfläche, Zimmerzahl und Preis liefert schon die Listen-Ansicht -
    // Schlafzimmer, Badezimmer, Grundstück, Ausstattung usw. kommen nur aus
    // der Einzelabfrage (`detail`).
    const numberOfBedRooms = detail?.numberOfBedRooms ?? immobilie.numberOfBedRooms;
    const numberOfBathRooms = detail?.numberOfBathRooms ?? immobilie.numberOfBathRooms;
    const plotArea = detail?.plotArea ?? immobilie.plotArea;
    const balcony = detail?.balcony ?? immobilie.balcony;
    const garden = detail?.garden ?? immobilie.garden;
    const lift = detail?.lift ?? immobilie.lift;
    const cellar = detail?.cellar ?? immobilie.cellar;
    const guestToilet = detail?.guestToilet ?? immobilie.guestToilet;
    const parkingSpaceType = detail?.parkingSpaceType ?? immobilie.parkingSpaceType;
    const energyEfficiencyClass = detail?.energyEfficiencyClass ?? immobilie.energyPerformanceCertificate?.energyEfficiencyClass;
    const thermalCharacteristic = detail?.thermalCharacteristic ?? immobilie.energyPerformanceCertificate?.thermalCharacteristic;
    const descriptionNote = detail?.descriptionNote ?? immobilie.descriptionNote;
    const furnishingNote = detail?.furnishingNote ?? immobilie.furnishingNote;
    const locationNote = detail?.locationNote ?? immobilie.locationNote;
    const otherNote = detail?.otherNote ?? immobilie.otherNote;

    const eckdaten = [
      immobilie.livingSpace ? `Wohnfläche: ${immobilie.livingSpace} m²` : null,
      plotArea ? `Grundstück: ${plotArea} m²` : null,
      immobilie.numberOfRooms ? `Zimmer: ${immobilie.numberOfRooms}` : null,
      numberOfBedRooms ? `Schlafzimmer: ${numberOfBedRooms}` : null,
      numberOfBathRooms ? `Badezimmer: ${numberOfBathRooms}` : null,
      `Preis: ${priceDisplay}`,
      immobilie.address.street ? `Adresse: ${immobilie.address.street} ${immobilie.address.houseNumber || ""}, ${immobilie.address.postcode} ${immobilie.address.city}` : `Ort: ${immobilie.address.postcode} ${immobilie.address.city}`,
    ].filter(Boolean).join("\n");

    const eckdatenCardDetails = [
      immobilie.livingSpace ? { title: "size", info: `${immobilie.livingSpace} m²` } : null,
      immobilie.numberOfRooms ? { title: "rooms", info: `${immobilie.numberOfRooms}` } : null,
      numberOfBedRooms ? { title: "bedrooms", info: `${numberOfBedRooms}` } : null,
      numberOfBathRooms ? { title: "bathrooms", info: `${numberOfBathRooms}` } : null,
      balcony || garden ? { title: "outdoor", info: [balcony && "Balkon", garden && "Garten"].filter(Boolean).join(", ") } : null,
      parkingSpaceType && parkingSpaceType !== "NONE" ? { title: "parking", info: parkingSpaceType } : null,
      energyEfficiencyClass ? { title: "energyclass", info: energyEfficiencyClass } : null,
      thermalCharacteristic ? { title: "energyconsumption", info: `${thermalCharacteristic} kWh/(m²·a)` } : null,
    ].filter(Boolean) as EckdatenItem[]


    // Bevorzugt den von der API gelieferten m²-Preis, berechnet ihn sonst selbst.
    const pricePerSqm = immobilie.pricePerSqm ?? (immobilie.price?.value && immobilie.livingSpace
      ? immobilie.price.value / immobilie.livingSpace
      : undefined);

    const ausstattung = [
      furnishingNote,
      balcony ? "Balkon" : null,
      garden ? "Garten" : null,
      lift ? "Aufzug" : null,
      cellar ? "Keller" : null,
      guestToilet ? "Gäste-WC" : null,
      parkingSpaceType && parkingSpaceType !== "NONE" ? `Stellplatz: ${parkingSpaceType}` : null,
      energyEfficiencyClass ? `Energieeffizienzklasse: ${energyEfficiencyClass}` : null,
    ].filter(Boolean).join("\n");

    const immobilieMitKoordinaten = detail?.geoCoordinates
      ? { ...immobilie, address: { ...immobilie.address, geoCoordinates: detail.geoCoordinates } }
      : immobilie;

  return (
    <main className="main">

      <SectionHeaderExpose
        line1={immobilie.title}
        line2={immobilie.address.city}
        images={galleryImages}
        gesamtmiete={detail?.gesamtmiete ?? immobilie.price?.value ?? 0}
        kaltmiete={detail?.kaltmiete ?? immobilie.price?.value ?? 0}
        nk={detail?.nebenkosten ?? 0}
        address={immobilie.address}
        floorPlan={floorPlanUrl}
        immoscoutId={immobilie["@id"]}
        pricePerSqm={pricePerSqm}
        deposit={immobilie.deposit?.value}
        parkingCost={detail?.parkingSpacePrice ?? immobilie.parkingSpacePrice?.value}
      />

      <SectionText
        heading="Eckdaten"
        paragraph1={eckdaten}
        contentLeft={<Eckdaten eckdatenList={eckdatenCardDetails} />}
      />

      {descriptionNote && (
        <SectionText
          heading="Beschreibung"
          paragraph1={descriptionNote}
          contentIsImage={true}
          imgPath={galleryImages[0]}
        />
      )}

      {ausstattung && (
        <SectionText
          heading="Ausstattung"
          paragraph1={ausstattung}
        />
      )}

      {locationNote && (
        <SectionText
          heading="Lage"
          paragraph1={locationNote}
          contentLeft={<SearchMap immobilien={[immobilieMitKoordinaten]} />}
        />
      )}

      {otherNote && (
        <SectionText
          heading="Sonstiges"
          paragraph1={otherNote}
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
