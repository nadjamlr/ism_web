import type { ReactNode } from "react";
import { ImmobilienProps } from "./immobilie";

export type SectionImmoSearch2Props = {
    immotype: 'kauf' | 'miet' | 'gewerbe';
    immobilien: ImmobilienProps[];
    viewToggle?: ReactNode;
};
