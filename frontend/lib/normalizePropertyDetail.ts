// lib/normalizePropertyDetail.ts
// Die Einzelabfrage einer Immobilie (.../realestate/{id}) liefert ein komplett
// anderes, je nach Immobilientyp (apartmentRent, apartmentBuy, houseRent, ...)
// unterschiedlich benanntes Schema als die Listen-Ansicht - u.a. flache
// Boolean-Felder als Strings ("true"/"false" bzw. "YES"/"NO"/"NOT_APPLICABLE")
// und eigene Miet-Felder statt eines generischen `price`. Diese Funktion holt
// daraus die Felder, die für die Exposé-Anzeige (Eckdaten, Ausstattung,
// Beschreibungstexte, Lage) fehlen.

export type PropertyDetail = {
  kaltmiete?: number;
  nebenkosten?: number;
  gesamtmiete?: number;
  descriptionNote?: string;
  furnishingNote?: string;
  locationNote?: string;
  otherNote?: string;
  numberOfBedRooms?: number;
  numberOfBathRooms?: number;
  plotArea?: number;
  balcony?: boolean;
  garden?: boolean;
  lift?: boolean;
  cellar?: boolean;
  guestToilet?: boolean;
  parkingSpaceType?: string;
  parkingSpacePrice?: number;
  energyEfficiencyClass?: string;
  thermalCharacteristic?: number;
  energyConsumptionContainsWarmWater?: boolean;
  geoCoordinates?: { latitude: number; longitude: number };
  courtage?: { hasCourtage: string; courtage?: string };
};

function toBool(value: unknown): boolean | undefined {
  if (typeof value !== 'string') return undefined;
  return value === 'true' || value === 'YES';
}

function toNumber(value: unknown): number | undefined {
  return typeof value === 'number' ? value : undefined;
}

function toStr(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

export function normalizePropertyDetail(raw: Record<string, unknown>): PropertyDetail {
  const address = raw.address as { wgs84Coordinate?: { latitude: number; longitude: number } } | undefined;
  const energyCertificate = raw.energyCertificate as { energyEfficiencyClass?: string } | undefined;
  const courtage = raw.courtage as { hasCourtage: string; courtage?: string } | undefined;

  return {
    kaltmiete: toNumber(raw.baseRent),
    nebenkosten: toNumber(raw.serviceCharge),
    gesamtmiete: toNumber(raw.totalRent),
    descriptionNote: toStr(raw.descriptionNote),
    furnishingNote: toStr(raw.furnishingNote),
    locationNote: toStr(raw.locationNote),
    otherNote: toStr(raw.otherNote),
    numberOfBedRooms: toNumber(raw.numberOfBedRooms),
    numberOfBathRooms: toNumber(raw.numberOfBathRooms),
    plotArea: toNumber(raw.plotArea),
    balcony: toBool(raw.balcony),
    garden: toBool(raw.garden),
    lift: toBool(raw.lift),
    cellar: toBool(raw.cellar),
    guestToilet: toBool(raw.guestToilet),
    parkingSpaceType: toStr(raw.parkingSpaceType),
    parkingSpacePrice: toNumber(raw.parkingSpacePrice),
    energyEfficiencyClass: energyCertificate?.energyEfficiencyClass,
    thermalCharacteristic: toNumber(raw.thermalCharacteristic),
    energyConsumptionContainsWarmWater: toBool(raw.energyConsumptionContainsWarmWater),
    geoCoordinates: address?.wgs84Coordinate,
    courtage,
  };
}
