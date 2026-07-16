import { StaticImageData } from "next/image";

export type HeaderExposeProps = {
    line1: string;
    line2: string;
    images: string[] | StaticImageData[]
    gesamtmiete: number;
    kaltmiete: number;
    nk: number;
    floorPlan?: string;
}