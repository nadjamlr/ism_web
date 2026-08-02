// app/api/immoscout/coordinates/route.ts
// Die Listen-Ansicht liefert keine Koordinaten - für die Kartenansicht holen
// wir sie gezielt (parallel) über die Einzelabfrage jeder sichtbaren Immobilie.

// Imports
import { NextRequest, NextResponse } from 'next/server';
import { immoscoutService } from '@/services/immoscout.service';

export async function GET(request: NextRequest) {
  const idsParam = request.nextUrl.searchParams.get('ids');

  if (!idsParam) {
    return NextResponse.json({ error: 'Parameter "ids" fehlt.' }, { status: 400 });
  }

  const ids = idsParam.split(',').map((id) => id.trim()).filter(Boolean);

  const entries = await Promise.all(
    ids.map(async (id) => {
      const detail = await immoscoutService.getPropertyDetail(id);
      return [id, detail?.geoCoordinates ?? null] as const;
    })
  );

  const coordinates = Object.fromEntries(entries.filter(([, coords]) => coords !== null));

  return NextResponse.json(coordinates);
}
