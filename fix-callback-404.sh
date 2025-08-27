#!/bin/bash

echo "🔧 FIXING CALLBACK 404 - AUTOMATED SCRIPT"
echo "========================================="
echo ""

# Step 1: Remove any static callback files
echo "1. Removing static callback files..."
if [ -f "public/callback.html" ]; then
    rm public/callback.html
    echo "✅ Removed public/callback.html"
else
    echo "✅ No public/callback.html found"
fi

if [ -f "public/callback-nextjs.html" ]; then
    rm public/callback-nextjs.html
    echo "✅ Removed public/callback-nextjs.html"
else
    echo "✅ No public/callback-nextjs.html found"
fi
echo ""

# Step 2: Verify callback route exists
echo "2. Verifying callback route file..."
if [ -f "app/callback/route.ts" ]; then
    echo "✅ app/callback/route.ts exists"
else
    echo "❌ app/callback/route.ts missing - this is the problem!"
    echo "   Please ensure the file exists in your app folder"
    exit 1
fi
echo ""

# Step 3: Install dependencies if needed
echo "3. Installing dependencies..."
npm install
echo "✅ Dependencies installed"
echo ""

# Step 4: Build the Next.js app
echo "4. Building Next.js app..."
npm run build
if [ $? -eq 0 ]; then
    echo "✅ Build successful"
else
    echo "❌ Build failed - check for errors above"
    exit 1
fi
echo ""

# Step 5: Restart Next.js app
echo "5. Restarting Next.js app..."
if pm2 list | grep -q "fitglide-nextjs"; then
    pm2 restart fitglide-nextjs
    echo "✅ Next.js app restarted"
else
    pm2 start npm --name "fitglide-nextjs" -- start
    echo "✅ Next.js app started"
fi
echo ""

# Step 6: Wait a moment for app to start
echo "6. Waiting for app to start..."
sleep 5
echo ""

# Step 7: Test the callback route
echo "7. Testing callback route..."
RESPONSE=$(curl -s -H "Host: fitglide.in" https://localhost/callback -k)

if echo "$RESPONSE" | grep -q "Processing Strava callback"; then
    echo "✅ SUCCESS: Callback route is now working!"
    echo "   - Route returns correct HTML"
    echo "   - Contains expected content"
    echo "   - 404 error should be resolved"
else
    echo "❌ Still not working. Response:"
    echo "$RESPONSE" | head -10
    echo ""
    echo "🔍 Additional debugging needed:"
    echo "   - Check PM2 logs: pm2 logs fitglide-nextjs"
    echo "   - Check nginx logs: sudo tail -f /var/log/nginx/fitglide.in.error.log"
    echo "   - Verify nginx config: sudo nginx -t"
fi
echo ""

echo "🎯 NEXT STEPS:"
echo "=============="
echo "1. Test in browser: https://fitglide.in/callback"
echo "2. Test Strava OAuth flow in your iOS app"
echo "3. If still broken, run: ./debug-callback-404.sh"
