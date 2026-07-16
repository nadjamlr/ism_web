// Slider Props
// Author: Nadja Müller


// Imports
import { ImmobilienProps } from "./immobilie"
import { EmployeeProps } from "./employee"


export type SectionSliderProps = {
    cardType: 'team' | 'reference' | 'immobilie'
    data: ImmobilienProps[] | EmployeeProps[]
    title: string
}