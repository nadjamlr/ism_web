// services/immoscout.service.ts
import { ImmoScoutData } from '@/data/content/immoscout-data';

const USE_MOCK_DATA = true; // ← Hier umschalten zwischen Mock und echter API

export const immoscoutService = {
  async getProperties() {
    if (USE_MOCK_DATA) {
      // Mock-Daten verwenden
      return ImmoScoutData["realestates.realEstates"].realEstateList.realEstateElement;
    } else {
      // Echte API verwenden (wenn Credentials vorhanden)
      try {
        const response = await fetch('/api/immoscout/properties');
        if (!response.ok) throw new Error('API Fehler');
        return response.json();
      } catch (error) {
        console.error('API-Fehler, verwende Mock-Daten:', error);
        // Fallback zu Mock-Daten
        return ImmoScoutData["realestates.realEstates"].realEstateList.realEstateElement;
      }
    }
  },
};