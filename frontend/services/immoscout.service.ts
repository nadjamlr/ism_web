// services/immoscout.service.ts
// Server-only: nutzt Node-crypto zum Signieren, daher nie in Client Components importieren.

import { ImmoScoutData } from '@/data/content/immoscout-data';
import { ImmoScoutAPIResponse } from '@/types/immoAPIResponse';
import { ImmobilienProps } from '@/types/immobilie';
import { immoscoutRequest } from '@/lib/immoscout-client';
import { normalizeImmobilie, resolveEntryUrls, RawUrlEntry } from '@/lib/normalizeImmobilie';
import { normalizePropertyDetail, PropertyDetail } from '@/lib/normalizePropertyDetail';

const PROPERTIES_URL = 'https://rest.immobilienscout24.de/restapi/api/offer/v1.0/user/me/realestate';

export type PropertyAttachment = {
  id: string;
  title: string;
  url: string;
  isFloorplan: boolean;
  isTitlePicture: boolean;
};

type RawAttachmentItem = {
  '@xsi.type'?: string;
  '@id': string;
  title: string;
  floorplan?: string;
  titlePicture?: string;
  urls?: RawUrlEntry[];
};

// Dieselbe Immobilie taucht im ImmoScout24-Bestand teils mehrfach unter
// verschiedenen Angebots-IDs auf - z.B. ein altes, nie deaktiviertes
// Zweitinserat, oder dasselbe Haus gleichzeitig als Kauf- und Mietangebot.
// Für Website-Besucher sieht das wie dieselbe Karte doppelt aus, daher wird
// pro Adresse nur das zuletzt aktualisierte Angebot behalten.
function dedupeByAddress(items: ImmobilienProps[]): ImmobilienProps[] {
  const byAddress = new Map<string, ImmobilienProps>();

  for (const item of items) {
    const { street, houseNumber, postcode } = item.address;
    const key = street && houseNumber
      ? `${street}|${houseNumber}|${postcode}`.toLowerCase()
      : item['@id'];

    const existing = byAddress.get(key);
    if (!existing || new Date(item['@modification']).getTime() > new Date(existing['@modification']).getTime()) {
      byAddress.set(key, item);
    }
  }

  return Array.from(byAddress.values());
}

export const immoscoutService = {
  async getProperties(): Promise<ImmobilienProps[]> {
    try {
      const data = (await immoscoutRequest(PROPERTIES_URL)) as ImmoScoutAPIResponse;
      const properties = data['realestates.realEstates'].realEstateList.realEstateElement.map(normalizeImmobilie);
      const deduped = dedupeByAddress(properties);
      return await this.withGesamtmiete(deduped);
    } catch (error) {
      console.error('ImmoScout24-API nicht erreichbar, verwende Mock-Daten:', error);
      return ImmoScoutData['realestates.realEstates'].realEstateList.realEstateElement;
    }
  },

  // Auf den Karten soll immer die Gesamtmiete (inkl. Nebenkosten) stehen, nicht
  // die Kaltmiete aus `price.value` der Listen-Ansicht. Die Gesamtmiete steckt
  // nur in der Einzelabfrage, daher wird sie hier pro Mietobjekt nachgeladen
  // und unter `calculatedPrice` abgelegt (von den Karten bevorzugt angezeigt).
  async withGesamtmiete(properties: ImmobilienProps[]): Promise<ImmobilienProps[]> {
    return Promise.all(
      properties.map(async (immo) => {
        if (immo.price?.marketingType !== 'RENT') return immo;

        const detail = await this.getPropertyDetail(immo['@id']);
        if (detail?.gesamtmiete === undefined) return immo;

        return {
          ...immo,
          calculatedPrice: { value: detail.gesamtmiete, currency: immo.price.currency },
        };
      })
    );
  },

  // Die Listen-Ansicht liefert nur die Basisdaten (Titel, Adresse, Titelbild,
  // Preis, Wohnfläche, Zimmerzahl). Beschreibungstexte, Ausstattungsmerkmale,
  // die Miet-Aufschlüsselung (Kaltmiete/Nebenkosten/Gesamtmiete) und die
  // genauen Koordinaten stecken nur in der Einzelabfrage jeder Immobilie.
  async getPropertyDetail(id: string): Promise<PropertyDetail | null> {
    try {
      const data = (await immoscoutRequest(`${PROPERTIES_URL}/${id}`)) as Record<string, unknown>;
      const detail = Object.values(data)[0] as Record<string, unknown> | undefined;

      if (!detail) return null;

      return normalizePropertyDetail(detail);
    } catch (error) {
      console.error(`Details für Immobilie ${id} nicht abrufbar:`, error);
      return null;
    }
  },

  // Fotos (und der Grundriss) stecken nicht in der Immobilie selbst, sondern
  // müssen über den eigenen Anhänge-Unterpfad abgerufen werden.
  async getAttachments(id: string): Promise<PropertyAttachment[]> {
    try {
      const data = (await immoscoutRequest(`${PROPERTIES_URL}/${id}/attachment`)) as {
        'common.attachments'?: [{ attachment?: RawAttachmentItem[] }];
      };
      const attachments = data['common.attachments']?.[0]?.attachment ?? [];

      return attachments
        .filter((att) => att['@xsi.type'] === 'common:Picture')
        .map((att) => ({
          id: att['@id'],
          title: att.title,
          url: resolveEntryUrls(att.urls?.[0] ?? {})[0] ?? '',
          isFloorplan: att.floorplan === 'true',
          isTitlePicture: att.titlePicture === 'true',
        }))
        .filter((att) => att.url);
    } catch (error) {
      console.error(`Anhänge für Immobilie ${id} nicht abrufbar:`, error);
      return [];
    }
  },
};
