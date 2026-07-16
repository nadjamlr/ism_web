import { ImmobilienProps } from "./immobilie";

export type CardImmoProps = {
    immobilie: ImmobilienProps
    onClick: () => void
    isReference?: boolean
}