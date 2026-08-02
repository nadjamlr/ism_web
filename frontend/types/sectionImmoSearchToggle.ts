import { ImmobilienProps } from "./immobilie";

export type SectionImmoSearchToggleProps = {
    immotype: 'kauf' | 'miet' | 'gewerbe';
    immobilien: ImmobilienProps[];
};
