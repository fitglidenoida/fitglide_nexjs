#!/bin/bash

echo "🧪 TESTING STRAVA OAUTH FLOW"
echo "============================="
echo ""

# Test 1: Check if the OAuth URL is being generated correctly
echo "1. Testing OAuth URL generation..."
echo ""

# Test the OAuth initiation endpoint
OAUTH_RESPONSE=$(curl -s "https://fitglide.in/api/auth/strava?state=test123")

if echo "$OAUTH_RESPONSE" | grep -q "strava.com/oauth/authorize"; then
    echo "✅ OAuth URL generation works"
    echo "   URL contains Strava OAuth endpoint"
else
    echo "❌ OAuth URL generation failed"
    echo "   Response: $OAUTH_RESPONSE"
fi
echo ""

# Test 2: Test callback with mock OAuth parameters
echo "2. Testing callback with mock OAuth parameters..."
echo ""

# Test with realistic OAuth parameters
MOCK_CODE="mock_strava_code_12345"
MOCK_STATE="test123"

CALLBACK_RESPONSE=$(curl -s "https://fitglide.in/callback?code=$MOCK_CODE&state=$MOCK_STATE")

if echo "$CALLBACK_RESPONSE" | grep -q "Processing Strava callback"; then
    echo "✅ Callback route works with OAuth parameters"
    echo "   Returns correct HTML content"
else
    echo "❌ Callback route failed with OAuth parameters"
    echo "   Response:"
    echo "$CALLBACK_RESPONSE" | head -10
fi
echo ""

# Test 3: Check if the callback is making the API call correctly
echo "3. Testing API call from callback..."
echo ""

# Look for the API call in the HTML response
if echo "$CALLBACK_RESPONSE" | grep -q "admin.fitglide.in/api/strava-callback"; then
    echo "✅ Callback contains correct API endpoint"
    echo "   Points to: admin.fitglide.in/api/strava-callback"
else
    echo "❌ Callback missing correct API endpoint"
    echo "   This might be the issue!"
fi
echo ""

# Test 4: Check for JavaScript errors
echo "4. Checking for potential JavaScript issues..."
echo ""

if echo "$CALLBACK_RESPONSE" | grep -q "window.onload = redirectToApp"; then
    echo "✅ JavaScript redirect function is present"
else
    echo "❌ JavaScript redirect function is missing"
fi

if echo "$CALLBACK_RESPONSE" | grep -q "fitglide://callback"; then
    echo "✅ Deep link URL scheme is present"
else
    echo "❌ Deep link URL scheme is missing"
fi
echo ""

# Test 5: Check browser console for errors
echo "5. Manual testing instructions..."
echo ""

echo "🔍 MANUAL TESTING STEPS:"
echo "========================"
echo "1. Open browser and go to: https://fitglide.in/callback?code=test&state=test"
echo "2. Open browser developer tools (F12)"
echo "3. Check Console tab for JavaScript errors"
echo "4. Check Network tab for failed API calls"
echo "5. Look for any CORS or other errors"
echo ""

echo "📋 COMMON ISSUES TO CHECK:"
echo "=========================="
echo "1. CORS errors in browser console"
echo "2. API endpoint not reachable"
echo "3. JavaScript syntax errors"
echo "4. Missing environment variables"
echo "5. Network connectivity issues"
echo ""

echo "🎯 NEXT STEPS:"
echo "=============="
echo "1. Test manually in browser with real OAuth parameters"
echo "2. Check browser console for errors"
echo "3. Verify API endpoint is accessible"
echo "4. Test with iOS app to see full flow"
