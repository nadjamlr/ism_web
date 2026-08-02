import type { ReactNode } from "react";
import { ImmobilienProps } from "./immobilie";

export type SectionImmoSearchProps = {
    immotype: 'kauf' | 'miet' | 'gewerbe';
    immobilien: ImmobilienProps[];
    viewToggle?: ReactNode;
};
