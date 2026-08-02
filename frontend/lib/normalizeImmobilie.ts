// lib/normalizeImmobilie.ts
// Die ImmoScout24-REST-API liefert Bild-URLs anders verschachtelt als unsere
// Mock-Daten und Typen es erwarten: statt { "@scale", url: string[] } liefert
// sie { url: [{ "@scale", "@href" }, ...] }. Diese Funktion bringt beides auf
// die von den Komponenten erwartete Form { "@scale", url: string[] }.

import { ImmobilienProps } from '@/types/immobilie';

export type RawUrlItem = string | { '@scale'?: string; '@href'?: string };
export type RawUrlEntry = { '@scale'?: string; url?: RawUrlItem[] };

// ImmoScout24 liefert pro Bild mehrere fest vorskalierte Varianten
// (z.B. 118x118, 210x210), die zuvor 1:1 verwendet wurden - daher wirkten
// Bilder verpixelt, sobald sie größer dargestellt wurden. Wir schneiden den
// "/ORIG"-Pfadteil vor der Skalierungs-Anweisung heraus und laden damit die
// tatsächliche Originaldatei; Next/Image erzeugt daraus selbst passende,
// verkleinerte Varianten für die jeweilige Anzeigegröße.
function toOriginalUrl(href: string): string {
  const match = href.match(/^(.*\/ORIG)(?:\/|$)/);
  return match ? match[1] : href;
}

export function resolveEntryUrls(entry: RawUrlEntry): string[] {
  const items = entry.url ?? [];
  if (items.length === 0) return [];

  if (typeof items[0] === 'string') {
    return items as string[];
  }

  const variant = (items as { '@scale'?: string; '@href'?: string }[]).find((item) => item['@href']);
  return variant?.['@href'] ? [toOriginalUrl(variant['@href'])] : [];
}

function flattenUrls(urls?: RawUrlEntry[]): { '@scale': string; url: string[] }[] {
  if (!urls) return [];

  return urls
    .map((entry) => ({ '@scale': entry['@scale'] ?? 'default', url: resolveEntryUrls(entry) }))
    .filter((group) => group.url.length > 0);
}

// Die Listen-Ansicht liefert `price` nur als { value, currency } - ganz ohne
// `marketingType`. Die Karten unterscheiden Miete/Kauf aber genau daran (u.a.
// für das "mntl."-Suffix), wodurch bislang nie ein Preis angezeigt wurde.
// Der Immobilientyp (z.B. "offerlistelement:OfferApartmentRent") verrät es.
function inferMarketingType(xsiType: string): 'RENT' | 'PURCHASE' {
  return xsiType.includes('Rent') ? 'RENT' : 'PURCHASE';
}

export function normalizeImmobilie(raw: ImmobilienProps): ImmobilienProps {
  return {
    ...raw,
    titlePicture: raw.titlePicture
      ? { ...raw.titlePicture, urls: flattenUrls(raw.titlePicture.urls as unknown as RawUrlEntry[]) }
      : raw.titlePicture,
    attachments: raw.attachments
      ? {
          attachment: raw.attachments.attachment.map((att) => ({
            ...att,
            urls: flattenUrls(att.urls as unknown as RawUrlEntry[]),
          })),
        }
      : raw.attachments,
    price: raw.price
      ? { ...raw.price, marketingType: raw.price.marketingType ?? inferMarketingType(raw['@xsi.type']) }
      : raw.price,
  };
}
