import { ImmobilienProps } from "./immobilie";

export type CardImmoSearchProps = {
    immobilie: ImmobilienProps;
    isSelected: boolean;
    onClick: () => void;
};