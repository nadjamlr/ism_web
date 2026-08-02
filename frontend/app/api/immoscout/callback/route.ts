// app/api/immoscout/callback/route.ts
// Schritt 2 des einmaligen OAuth-Autorisierungsablaufs: ImmoScout24 leitet
// hierher zurück, nachdem der Nutzer die Freigabe im Browser bestätigt hat.
// Tauscht den Request-Token gegen den dauerhaften Access-Token.

// Imports
import { NextRequest, NextResponse } from 'next/server';
import { oauth } from '@/lib/immoscout-client';

const ACCESS_TOKEN_URL = 'https://rest.immobilienscout24.de/restapi/security/oauth/access_token';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const oauthToken = searchParams.get('oauth_token');
  const oauthVerifier = searchParams.get('oauth_verifier');
  const state = searchParams.get('state');

  if (state === 'rejected') {
    return NextResponse.json(
      { error: 'Die Freigabe wurde bei ImmoScout24 abgelehnt.' },
      { status: 400 }
    );
  }

  const requestTokenSecret = request.cookies.get('immoscout_request_token_secret')?.value;

  if (!oauthToken || !oauthVerifier || !requestTokenSecret) {
    return NextResponse.json(
      { error: 'Es fehlen Parameter für den Token-Austausch. Bitte den Ablauf über /api/immoscout/authorize erneut starten.' },
      { status: 400 }
    );
  }

  const token = { key: oauthToken, secret: requestTokenSecret };

  const requestData = {
    url: ACCESS_TOKEN_URL,
    method: 'POST',
    data: { oauth_verifier: oauthVerifier },
  };

  const authHeader = oauth.toHeader(oauth.authorize(requestData, token));

  const response = await fetch(ACCESS_TOKEN_URL, {
    method: 'POST',
    headers: {
      ...authHeader,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ oauth_verifier: oauthVerifier }).toString(),
  });

  const body = await response.text();

  if (!response.ok) {
    return NextResponse.json(
      { error: 'Access-Token-Austausch fehlgeschlagen.', details: body },
      { status: 500 }
    );
  }

  const params = new URLSearchParams(body);
  const accessToken = params.get('oauth_token');
  const accessTokenSecret = params.get('oauth_token_secret');

  const result = NextResponse.json({
    message: 'Erfolgreich mit ImmoScout24 verbunden. Bitte die beiden Werte unten an Claude weitergeben, damit sie in die .env.local eingetragen werden.',
    IMMOSCOUT_ACCESS_TOKEN: accessToken,
    IMMOSCOUT_ACCESS_TOKEN_SECRET: accessTokenSecret,
  });

  result.cookies.delete('immoscout_request_token_secret');

  return result;
}
