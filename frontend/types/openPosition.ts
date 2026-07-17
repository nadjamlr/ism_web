export type OpenPositionProps = {
    id: string;
    title: string;
    type: string;
    location: string;
    description: string;
    requirements: string[];
    niceToHave: string[];
    startDate: string;
    applicationDocuments: string[];
    contactPerson: string;
    contactEmail: string;
}

export type SectionOpenPositionsProps = {
    heading?: string;
    positions: OpenPositionProps[];
}
