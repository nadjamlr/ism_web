export type OpenPositionProps = {
    title: string;
    type: string;
    location: string;
    description: string;
}

export type SectionOpenPositionsProps = {
    heading?: string;
    positions: OpenPositionProps[];
}
