#!/bin/bash

echo "🧪 TESTING CALLBACK ROUTE - FITGLIDE.IN"
echo "======================================="
echo ""

# Test the callback route
echo "1. Testing https://fitglide.in/callback..."
echo ""

# Test with curl and check for specific content
RESPONSE=$(curl -s -H "Host: fitglide.in" https://localhost/callback -k)

if echo "$RESPONSE" | grep -q "Processing Strava callback"; then
    echo "✅ SUCCESS: Callback route is working!"
    echo "   - Route returns HTML content"
    echo "   - Contains 'Processing Strava callback' text"
    echo "   - Dynamic route is being served"
else
    echo "❌ FAILED: Callback route still not working"
    echo "   - Response received:"
    echo "$RESPONSE" | head -10
    echo ""
    echo "   - This might mean:"
    echo "     * Static file still exists on server"
    echo "     * Next.js app needs restart"
    echo "     * Build needs to be updated"
fi

echo ""
echo "2. Testing with verbose output..."
echo ""

# Test with verbose output to see what's happening
curl -v -H "Host: fitglide.in" https://localhost/callback -k 2>&1 | head -20

echo ""
echo "3. Quick status check..."
echo ""

# Check if Next.js is running
if pm2 list | grep -q "fitglide-nextjs"; then
    echo "✅ Next.js app is running in PM2"
    pm2 status fitglide-nextjs
else
    echo "❌ Next.js app is NOT running"
fi

echo ""
echo "📋 NEXT STEPS IF STILL BROKEN:"
echo "=============================="
echo "1. Restart Next.js: pm2 restart fitglide-nextjs"
echo "2. Rebuild: npm run build && pm2 restart fitglide-nextjs"
echo "3. Check logs: pm2 logs fitglide-nextjs"
echo "4. Verify no static callback.html exists in public folder"
