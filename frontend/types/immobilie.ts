
// Einzelne Immobilie von ImmoScout24
export type ImmobilienProps = {
  "@id": string
  "@modification": string
  "@creation": string
  "@publishDate": string
  "@xsi.type": string // z.B. "common:ApartmentRent", "common:HouseBuy"
  
  // Basis-Informationen
  title: string
  address: {
    street?: string
    houseNumber?: string
    postcode: string
    city: string
    quarter?: string
    geoCoordinates: {
      latitude: number
      longitude: number
    }
  }
  
  // Preis
  price?: {
    value: number
    currency: string
    marketingType: string
    priceIntervalType?: string // "MONTH", "YEAR"
  }
  calculatedPrice?: {
    value: number
    currency: string
  }
  deposit?: {
    value: number
    currency: string
  }
  parkingSpacePrice?: {
    value: number
    currency: string
  }
  pricePerSqm?: number

  // Flächen & Zimmer
  livingSpace?: number
  numberOfRooms?: number
  numberOfBedRooms?: number
  numberOfBathRooms?: number
  plotArea?: number // Grundstücksfläche
  
  // Beschreibungen
  descriptionNote?: string
  furnishingNote?: string
  locationNote?: string
  otherNote?: string
  
  // Bilder
  titlePicture?: {
    "@id": string
    urls: Array<{
      "@scale": string
      url: string[]
    }>
  }
  attachments?: {
    attachment: Array<{
      "@id": string
      title: string
      urls: Array<{
        "@scale": string
        url: string[]
      }>
    }>
  }
  
  // Ausstattung
  lift?: boolean
  cellar?: boolean
  balcony?: boolean
  garden?: boolean
  guestToilet?: boolean
  parkingSpaceType?: string
  
  // Energie
  energyPerformanceCertificate?: {
    energyConsumptionContainsWarmWater: boolean
    thermalCharacteristic?: number
    energyEfficiencyClass?: string
  }
  
  // Kontakt
  contactDetails?: {
    salutation?: string
    firstname?: string
    lastname?: string
    company?: string
    email?: string
    phoneNumber?: string
  }
  
  // Status
  courtage?: {
    hasCourtage: string
    courtage?: string
  }
}