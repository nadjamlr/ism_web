import { StaticImageData } from "next/image";

export type HeaderExposeProps = {
    line1: string;
    line2: string;
    images: string[] | StaticImageData[]
    gesamtmiete: number;
    kaltmiete: number;
    nk: number;
    pricePerSqm?: number;
    deposit?: number;
    parkingCost?: number;
    floorPlan?: string;
    immoscoutId?: string;
    address: {
        street?: string;
        houseNumber?: string;
        postcode: string;
        city: string;
    };
}