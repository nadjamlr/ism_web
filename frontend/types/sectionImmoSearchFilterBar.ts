import type { ReactNode } from "react";
import { ImmoFilters } from "./immoFilters";

export type SectionImmoSearchFilterBarProps = {
    filters: ImmoFilters;
    updateFilter: <K extends keyof ImmoFilters>(key: K, value: ImmoFilters[K]) => void;
    clearFilter: (key: keyof ImmoFilters) => void;
    clearAllFilters: () => void;
    hasActiveFilters: boolean;
    resultCount: number;
    viewToggle?: ReactNode;
};
