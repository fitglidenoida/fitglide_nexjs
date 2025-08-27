import { NextRequest, NextResponse } from 'next/server'

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const code = searchParams.get('code')
    const state = searchParams.get('state')

    if (!code || !state) {
      return new Response(`
        <!DOCTYPE html>
        <html>
        <head><title>Strava Callback Error</title></head>
        <body>
          <p>Error: Missing code or state parameter</p>
        </body>
        </html>
      `, {
        status: 400,
        headers: { 'Content-Type': 'text/html' }
      })
    }

    // Return the exact same HTML as callback.html
    const htmlResponse = `<!DOCTYPE html>
<html>
<head>
<title>Strava Callback</title>
<script>
        async function redirectToApp() {
            try {
                const urlParams = new URLSearchParams(window.location.search);
                const code = urlParams.get('code');
                const state = urlParams.get('state');

                if (!code || !state) {
                    console.error('Missing code or state in URL parameters');
                    document.body.innerHTML = '<p>Error: Missing code or state parameter</p>';
                    return;
                }

                console.log('Received code:', code, 'state:', state); // Debug the received parameters

                // Make a POST request to Strapi to exchange the code for tokens
                const response = await fetch('https://admin.fitglide.in/api/strava-callback', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ code, state })
                });

                if (!response.ok) {
                    throw new Error('Token exchange failed: ' + response.status);
                }

                const data = await response.json();
                console.log('Strapi response:', data); // Debug the response

                // Handle both athlete_id (snake_case) and athleteId (camelCase)
                const { access_token, refresh_token, expires_at } = data;
                const athlete_id = data.athlete_id || data.athleteId; // Handle both naming conventions
                console.log('Parsed values - access_token:', access_token, 'refresh_token:', refresh_token, 'expires_at:', expires_at, 'athlete_id:', athlete_id); // Debug parsed values

                if (!athlete_id || athlete_id === 'undefined') {
                    console.error('athlete_id is missing or undefined in response:', data);
                    throw new Error('athlete_id is missing or undefined');
                }

                // Construct the deep link to redirect to the app
                const redirectUri = 'fitglide://callback?access_token=' + encodeURIComponent(access_token) + '&refresh_token=' + encodeURIComponent(refresh_token) + '&expires_at=' + expires_at + '&athlete_id=' + athlete_id;
                console.log('Attempting redirect to:', redirectUri); // Debug the URI

                // Attempt to auto-redirect with custom URI scheme
                window.location.href = redirectUri;

                // Fallback 1: Try an intent:// URL for Android
                setTimeout(() => {
                    console.log('Custom URI redirect failed, attempting intent:// redirect');
                    const intentUri = 'intent://' + redirectUri.replace('fitglide://', '') + '#Intent;scheme=fitglide;package=com.trailblazewellness.fitglide;end';
                    window.location.href = intentUri;

                    // Fallback 2: If both redirects fail, display a clickable button
                    setTimeout(() => {
                        console.log('Intent redirect failed, showing fallback button');
                        document.body.innerHTML = '<p>Redirect failed. Please click the button below to return to the FitGlide app.</p><button onclick="window.location.href=\\'' + redirectUri + '\\'" style="padding: 10px 20px; font-size: 16px; background-color: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer;">Return to FitGlide</button>';
                    }, 1000);
                }, 1000);
            } catch (error) {
                console.error('Error during token exchange:', error);
                document.body.innerHTML = '<p>Error: ' + error.message + '</p>';
            }
        }

        window.onload = redirectToApp;
    </script>
<meta content="FitGlide is India's own fitness revolution — track workouts, sleep, and meals the Desi way!" name="description"/><link href="https://fitglide.in" rel="canonical"/><meta content="Strava Callback" property="og:title"/><meta content="FitGlide is India's own fitness revolution — track workouts, sleep, and meals the Desi way!" property="og:description"/><meta content="https://fitglide.in" property="og:url"/><meta content="website" property="og:type"/><script>window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-TRMZN780XP');</script></head>
<body>
<p>Processing Strava callback...</p>
</body>
</html>`

    return new Response(htmlResponse, {
      status: 200,
      headers: { 'Content-Type': 'text/html' }
    })

  } catch (error) {
    console.error('Strava callback error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return new Response(`
      <!DOCTYPE html>
      <html>
      <head><title>Strava Callback Error</title></head>
      <body>
        <p>Error: ${errorMessage}</p>
      </body>
      </html>
    `, {
      status: 500,
      headers: { 'Content-Type': 'text/html' }
    })
  }
}
