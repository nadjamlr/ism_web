import { ImmobilienProps } from './immobilie'

// Raw ImmoScout24 API Response
export interface ImmoScoutAPIResponse {
  "realestates.realEstates": {
    "@numberOfHits": string
    "@pageNumber": string
    realEstateList: {
      realEstateElement: ImmobilienProps[]
    }
  }
}