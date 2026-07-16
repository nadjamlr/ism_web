// app/api/immoscout/properties/route.ts


// Imports
import { NextResponse } from 'next/server';
import { immoscoutRequest } from '@/lib/immoscout-client';


export async function GET() {
  try {
    const url = 'https://rest.immobilienscout24.de/restapi/api/offer/v1.0/user/me/realestate';
    const data = await immoscoutRequest(url);
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('ImmoScout API Error:', error);
    return NextResponse.json(
      { error: 'Fehler beim Abrufen der Immobilien' },
      { status: 500 }
    );
  }
}