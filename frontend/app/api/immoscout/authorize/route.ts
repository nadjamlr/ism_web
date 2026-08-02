// app/api/immoscout/authorize/route.ts
// Schritt 1 des einmaligen OAuth-Autorisierungsablaufs: holt einen Request-Token
// bei ImmoScout24 und leitet den Nutzer zur Login-/Freigabeseite weiter.

// Imports
import { NextRequest, NextResponse } from 'next/server';
import { oauth } from '@/lib/immoscout-client';

const REQUEST_TOKEN_URL = 'https://rest.immobilienscout24.de/restapi/security/oauth/request_token';
const AUTHORIZE_URL = 'https://rest.immobilienscout24.de/restapi/security/oauth/confirm_access';

export async function GET(request: NextRequest) {
  const callbackUrl = new URL('/api/immoscout/callback', request.url).toString();

  const requestData = {
    url: REQUEST_TOKEN_URL,
    method: 'POST',
    data: { oauth_callback: callbackUrl },
  };

  const authHeader = oauth.toHeader(oauth.authorize(requestData));

  const response = await fetch(REQUEST_TOKEN_URL, {
    method: 'POST',
    headers: {
      ...authHeader,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ oauth_callback: callbackUrl }).toString(),
  });

  const body = await response.text();

  if (!response.ok) {
    return NextResponse.json(
      { error: 'Request-Token konnte nicht geholt werden.', details: body },
      { status: 500 }
    );
  }

  const params = new URLSearchParams(body);
  const requestToken = params.get('oauth_token');
  const requestTokenSecret = params.get('oauth_token_secret');

  if (!requestToken || !requestTokenSecret) {
    return NextResponse.json(
      { error: 'Unerwartete Antwort von ImmoScout24.', details: body },
      { status: 500 }
    );
  }

  const redirect = NextResponse.redirect(`${AUTHORIZE_URL}?oauth_token=${requestToken}`);
  redirect.cookies.set('immoscout_request_token_secret', requestTokenSecret, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 600,
    path: '/',
  });

  return redirect;
}
