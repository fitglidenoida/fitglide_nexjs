#!/bin/bash

echo "🔍 COMPREHENSIVE CALLBACK 404 DEBUGGING"
echo "======================================="
echo ""

# Check current directory
echo "1. Current directory and files:"
pwd
ls -la
echo ""

# Check if app/callback/route.ts exists
echo "2. Checking callback route file:"
if [ -f "app/callback/route.ts" ]; then
    echo "✅ app/callback/route.ts exists"
    echo "   File size: $(ls -lh app/callback/route.ts | awk '{print $5}')"
    echo "   First few lines:"
    head -5 app/callback/route.ts
else
    echo "❌ app/callback/route.ts does NOT exist"
fi
echo ""

# Check if public/callback.html still exists
echo "3. Checking for static callback files:"
if [ -f "public/callback.html" ]; then
    echo "❌ public/callback.html still exists (this will cause conflicts)"
else
    echo "✅ public/callback.html does not exist (good)"
fi

if [ -f "public/callback-nextjs.html" ]; then
    echo "❌ public/callback-nextjs.html still exists"
else
    echo "✅ public/callback-nextjs.html does not exist (good)"
fi
echo ""

# Check Next.js app status
echo "4. Next.js app status:"
if pm2 list | grep -q "fitglide-nextjs"; then
    echo "✅ Next.js app is registered in PM2"
    pm2 status fitglide-nextjs
else
    echo "❌ Next.js app is NOT running in PM2"
fi
echo ""

# Check if port 3001 is listening
echo "5. Port 3001 status:"
if sudo netstat -tlnp | grep -q ":3001"; then
    echo "✅ Port 3001 is listening"
    sudo netstat -tlnp | grep ":3001"
else
    echo "❌ Port 3001 is NOT listening"
fi
echo ""

# Test Next.js directly
echo "6. Testing Next.js directly on localhost:3001:"
if curl -s http://localhost:3001/callback | grep -q "Processing Strava callback"; then
    echo "✅ Next.js callback route works directly"
else
    echo "❌ Next.js callback route does NOT work directly"
    echo "   Response:"
    curl -s http://localhost:3001/callback | head -5
fi
echo ""

# Check nginx status
echo "7. Nginx status:"
if sudo systemctl is-active --quiet nginx; then
    echo "✅ Nginx is running"
else
    echo "❌ Nginx is NOT running"
fi
echo ""

# Test nginx configuration
echo "8. Nginx configuration test:"
if sudo nginx -t 2>/dev/null; then
    echo "✅ Nginx configuration is valid"
else
    echo "❌ Nginx configuration has errors:"
    sudo nginx -t
fi
echo ""

# Test callback through nginx
echo "9. Testing callback through nginx:"
RESPONSE=$(curl -s -H "Host: fitglide.in" https://localhost/callback -k)
if echo "$RESPONSE" | grep -q "Processing Strava callback"; then
    echo "✅ Callback route works through nginx"
else
    echo "❌ Callback route does NOT work through nginx"
    echo "   Response:"
    echo "$RESPONSE" | head -10
fi
echo ""

# Check recent nginx logs
echo "10. Recent nginx error logs:"
echo "Last 10 error log entries:"
sudo tail -10 /var/log/nginx/fitglide.in.error.log 2>/dev/null || echo "No error log found"
echo ""

echo "11. Recent nginx access logs:"
echo "Last 10 access log entries:"
sudo tail -10 /var/log/nginx/fitglide.in.access.log 2>/dev/null || echo "No access log found"
echo ""

# Check Next.js logs
echo "12. Next.js app logs:"
echo "Last 20 log entries:"
pm2 logs fitglide-nextjs --lines 20 2>/dev/null || echo "No logs available"
echo ""

echo "🔧 IMMEDIATE FIX STEPS:"
echo "======================"

# Check if Next.js is running
if ! pm2 list | grep -q "fitglide-nextjs"; then
    echo "1. Start Next.js app:"
    echo "   cd /home/fitglide/fitglide-nextjs"
    echo "   pm2 start npm --name 'fitglide-nextjs' -- start"
    echo ""
fi

# Check if port 3001 is listening
if ! sudo netstat -tlnp | grep -q ":3001"; then
    echo "2. Next.js is not listening on port 3001. Check PM2 logs:"
    echo "   pm2 logs fitglide-nextjs"
    echo ""
fi

# Check if static files exist
if [ -f "public/callback.html" ]; then
    echo "3. Remove static callback file:"
    echo "   rm public/callback.html"
    echo ""
fi

echo "4. Rebuild and restart Next.js:"
echo "   npm run build"
echo "   pm2 restart fitglide-nextjs"
echo ""

echo "5. Test again:"
echo "   curl -H 'Host: fitglide.in' https://localhost/callback -k"
echo ""
