// lib/immoscout-data.ts

export const ImmoScoutData = {
  "realestates.realEstates": {
    "@numberOfHits": "5",
    "@pageNumber": "1",
    "realEstateList": {
      "realEstateElement": [
        {
          "@id": "123456789",
          "@modification": "2024-02-03T14:30:00.000Z",
          "@creation": "2024-01-15T09:00:00.000Z",
          "@publishDate": "2024-01-15T12:00:00.000Z",
          "@xsi.type": "common:ApartmentRent",
          "title": "Moderne 3-Zimmer Wohnung im Herzen Schwabings",
          "address": {
            "street": "Ismaninger Straße",
            "houseNumber": "45",
            "postcode": "81675",
            "city": "München",
            "quarter": "Bogenhausen",
            "geoCoordinates": {
              "latitude": 48.1503,
              "longitude": 11.6088
            }
          },
          "price": {
            "value": 2540,
            "currency": "EUR",
            "marketingType": "RENT",
            "priceIntervalType": "MONTH"
          },
          "deposit": {
            "value": 7620,
            "currency": "EUR"
          },
          "parkingSpacePrice": {
            "value": 80,
            "currency": "EUR"
          },
          "pricePerSqm": 24.19,
          "livingSpace": 105,
          "numberOfRooms": 3,
          "numberOfBedRooms": 2,
          "numberOfBathRooms": 1,
          "descriptionNote": "Moderne 3-Zimmer-Wohnung in ruhiger Lage von Bogenhausen. Die Wohnung verfügt über einen großzügigen Balkon mit Südausrichtung und bietet durch die bodentiefen Fenster viel Tageslicht. Die offene Küche ist hochwertig ausgestattet.",
          "furnishingNote": "Einbauküche, Echtholzparkett, Fußbodenheizung, elektrische Rollläden",
          "locationNote": "Ruhige Wohnlage mit ausgezeichneter Infrastruktur. U-Bahn in 5 Gehminuten, Englischer Garten in der Nähe.",
          "titlePicture": {
            "@id": "pic123",
            "urls": [
              {
                "@scale": "SCALE_WHITE_LARGE",
                "url": ["/images/image01.jpg", "/images/image02.jpg", "/images/image03.jpg"]
              }
            ]
          },
          "attachments": {
            "attachment": [
              {
                "@id": "att1",
                "title": "Wohnzimmer",
                "urls": [{ "@scale": "SCALE_WHITE_LARGE", "url": ["/public/images/immo1.jpg"] }]
              },
              {
                "@id": "att2",
                "title": "Grundriss",
                "urls": [{ "@scale": "SCALE_WHITE_LARGE", "url": ["/images/image01.jpg"] }]
              }
            ]
          },
          "lift": true,
          "cellar": true,
          "balcony": true,
          "garden": false,
          "guestToilet": false,
          "parkingSpaceType": "GARAGE",
          "energyPerformanceCertificate": {
            "energyConsumptionContainsWarmWater": true,
            "thermalCharacteristic": 85,
            "energyEfficiencyClass": "B"
          },
          "contactDetails": {
            "salutation": "MALE",
            "firstname": "Sebastian",
            "lastname": "Müller",
            "company": "Immoservice Müller",
            "email": "info@ism-mueller.de",
            "phoneNumber": "+49 151 23456789"
          }
        },
        {
          "@id": "234567890",
          "@modification": "2024-02-02T10:15:00.000Z",
          "@creation": "2024-01-20T11:00:00.000Z",
          "@publishDate": "2024-01-20T14:00:00.000Z",
          "@xsi.type": "common:HouseBuy",
          "title": "Reihenhaus",
          "address": {
            "street": "Münchener Straße",
            "houseNumber": "128",
            "postcode": "85591",
            "city": "Vaterstetten",
            "quarter": "Vaterstetten",
            "geoCoordinates": {
              "latitude": 48.1063,
              "longitude": 11.7781
            }
          },
          "price": {
            "value": 895000,
            "currency": "EUR",
            "marketingType": "PURCHASE"
          },
          "livingSpace": 195,
          "numberOfRooms": 5,
          "numberOfBedRooms": 4,
          "numberOfBathRooms": 2,
          "plotArea": 250,
          "descriptionNote": "Modernes Reihenhaus in familienfreundlicher Lage von Vaterstetten. Das Haus wurde 2020 kernsaniert und bietet auf drei Etagen großzügigen Wohnraum. Der sonnige Garten mit Terrasse lädt zum Entspannen ein.",
          "furnishingNote": "Neue Einbauküche, Parkett und Fliesen, Smart-Home-System, Photovoltaik-Anlage",
          "locationNote": "Ruhige Siedlung, S-Bahn München in 10 Minuten, Grundschule fußläufig erreichbar",
          "titlePicture": {
            "@id": "pic234",
            "urls": [
              {
                "@scale": "SCALE_WHITE_LARGE",
                "url": ["/images/immo2.jpg"]
              }
            ]
          },
          "lift": false,
          "cellar": true,
          "balcony": false,
          "garden": true,
          "guestToilet": true,
          "parkingSpaceType": "CARPORT",
          "energyPerformanceCertificate": {
            "energyConsumptionContainsWarmWater": true,
            "thermalCharacteristic": 45,
            "energyEfficiencyClass": "A+"
          },
          "contactDetails": {
            "salutation": "MALE",
            "firstname": "Sebastian",
            "lastname": "Müller",
            "company": "Immoservice Müller",
            "email": "info@ism-mueller.de",
            "phoneNumber": "+49 151 23456789"
          }
        },
        {
          "@id": "345678901",
          "@modification": "2024-02-01T16:45:00.000Z",
          "@creation": "2024-01-18T13:30:00.000Z",
          "@publishDate": "2024-01-18T15:00:00.000Z",
          "@xsi.type": "common:HouseBuy",
          "title": "Designer-Villa",
          "address": {
            "street": "Erdinger Straße",
            "houseNumber": "72",
            "postcode": "85570",
            "city": "Markt Schwaben",
            "quarter": "Markt Schwaben",
            "geoCoordinates": {
              "latitude": 48.1917,
              "longitude": 11.8708
            }
          },
          "price": {
            "value": 1850000,
            "currency": "EUR",
            "marketingType": "PURCHASE"
          },
          "livingSpace": 345,
          "numberOfRooms": 7,
          "numberOfBedRooms": 5,
          "numberOfBathRooms": 4,
          "plotArea": 1200,
          "descriptionNote": "Exklusive Architekten-Villa in bevorzugter Wohnlage. Die Villa überzeugt durch ihre hochwertige Ausstattung, großzügige Raumaufteilung und den parkähnlichen Garten mit beheiztem Pool. Perfekt für gehobene Ansprüche.",
          "furnishingNote": "Designer-Küche, Marmorbäder, Klimaanlage, Kamin, Sauna, Weinkeller, Hausautomation",
          "locationNote": "Exklusive Villen-Siedlung, dennoch zentrale Lage mit allen Einkaufsmöglichkeiten",
          "otherNote": "Baujahr 2018, barrierefreier Zugang, Elektro-Ladestation",
          "titlePicture": {
            "@id": "pic345",
            "urls": [
              {
                "@scale": "SCALE_WHITE_LARGE",
                "url": ["/images/immo3.jpg"]
              }
            ]
          },
          "lift": false,
          "cellar": true,
          "balcony": true,
          "garden": true,
          "guestToilet": true,
          "parkingSpaceType": "DUPLEX",
          "energyPerformanceCertificate": {
            "energyConsumptionContainsWarmWater": true,
            "thermalCharacteristic": 38,
            "energyEfficiencyClass": "A+"
          },
          "contactDetails": {
            "salutation": "MALE",
            "firstname": "Sebastian",
            "lastname": "Müller",
            "company": "Immoservice Müller",
            "email": "info@ism-mueller.de",
            "phoneNumber": "+49 151 23456789"
          }
        },
        {
          "@id": "456789012",
          "@modification": "2024-02-04T09:20:00.000Z",
          "@creation": "2024-01-25T10:00:00.000Z",
          "@publishDate": "2024-01-25T12:00:00.000Z",
          "@xsi.type": "common:ApartmentRent",
          "title": "2-Zimmer Wohnung",
          "address": {
            "street": "Rosenheimer Straße",
            "houseNumber": "234",
            "postcode": "81669",
            "city": "München",
            "quarter": "Haidhausen",
            "geoCoordinates": {
              "latitude": 48.1278,
              "longitude": 11.6045
            }
          },
          "price": {
            "value": 1680,
            "currency": "EUR",
            "marketingType": "RENT",
            "priceIntervalType": "MONTH"
          },
          "livingSpace": 68,
          "numberOfRooms": 2,
          "numberOfBedRooms": 1,
          "numberOfBathRooms": 1,
          "descriptionNote": "Charmante 2-Zimmer-Altbauwohnung im beliebten Haidhausen. Hohe Decken, Stuck und Dielenboden verleihen der Wohnung einen besonderen Charakter. Die Küche wurde modern renoviert.",
          "furnishingNote": "Neue Einbauküche, Dielenboden, Stuck, Wannenbad",
          "locationNote": "Zentrale Lage mit vielen Cafés und Restaurants, Ostbahnhof in 5 Minuten",
          "titlePicture": {
            "@id": "pic456",
            "urls": [
              {
                "@scale": "SCALE_WHITE_LARGE",
                "url": ["/images/immo4.jpg"]
              }
            ]
          },
          "lift": false,
          "cellar": true,
          "balcony": false,
          "garden": false,
          "guestToilet": false,
          "parkingSpaceType": "NONE",
          "energyPerformanceCertificate": {
            "energyConsumptionContainsWarmWater": true,
            "thermalCharacteristic": 145,
            "energyEfficiencyClass": "D"
          },
          "contactDetails": {
            "salutation": "MALE",
            "firstname": "Sebastian",
            "lastname": "Müller",
            "company": "Immoservice Müller",
            "email": "info@ism-mueller.de",
            "phoneNumber": "+49 151 23456789"
          }
        },
        {
          "@id": "567890123",
          "@modification": "2024-01-30T11:00:00.000Z",
          "@creation": "2024-01-22T08:45:00.000Z",
          "@publishDate": "2024-01-22T10:00:00.000Z",
          "@xsi.type": "common:HouseBuy",
          "title": "Einfamilienhaus",
          "address": {
            "street": "Wasserburger Straße",
            "houseNumber": "89",
            "postcode": "85604",
            "city": "Zorneding",
            "quarter": "Zorneding",
            "geoCoordinates": {
              "latitude": 48.0808,
              "longitude": 11.8247
            }
          },
          "price": {
            "value": 1150000,
            "currency": "EUR",
            "marketingType": "PURCHASE"
          },
          "livingSpace": 185,
          "numberOfRooms": 6,
          "numberOfBedRooms": 4,
          "numberOfBathRooms": 2,
          "plotArea": 680,
          "descriptionNote": "Gepflegtes Einfamilienhaus in ruhiger Wohnlage von Zorneding. Das Haus bietet viel Platz für die ganze Familie und wurde kontinuierlich modernisiert. Der große Garten ist ideal für Kinder.",
          "furnishingNote": "Einbauküche, teilweise Parkett, Gäste-WC, Kellerräume, Doppelgarage",
          "locationNote": "Familienfreundliche Umgebung, S-Bahn nach München in 30 Minuten, alle Schulen vor Ort",
          "otherNote": "Baujahr 2005, gepflegter Zustand, Gasheizung",
          "titlePicture": {
            "@id": "pic567",
            "urls": [
              {
                "@scale": "SCALE_WHITE_LARGE",
                "url": ["/images/immo5.jpg"]
              }
            ]
          },
          "lift": false,
          "cellar": true,
          "balcony": true,
          "garden": true,
          "guestToilet": true,
          "parkingSpaceType": "GARAGE",
          "energyPerformanceCertificate": {
            "energyConsumptionContainsWarmWater": true,
            "thermalCharacteristic": 92,
            "energyEfficiencyClass": "C"
          },
          "contactDetails": {
            "salutation": "MALE",
            "firstname": "Sebastian",
            "lastname": "Müller",
            "company": "Immoservice Müller",
            "email": "info@ism-mueller.de",
            "phoneNumber": "+49 151 23456789"
          }
        }
      ]
    }
  }
}