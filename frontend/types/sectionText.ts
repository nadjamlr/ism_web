import { StaticImageData } from "next/image";

export type SectionTextProps = {
    heading: string;
    paragraph1: string;
    paragraph2?: string;
    contentLeft?: React.ReactNode;
    contentIsImage?: boolean;
    imgPath?: string | StaticImageData;
    contentIsForms?: boolean;
    formType?: "contact" | "bewertung" | "kauf";
    immoscoutId?: string;
    exposeLink?: string;
    buttonText1?: string;
    buttonLink1?: string;
    buttonText2?: string;
    buttonLink2?: string;
}