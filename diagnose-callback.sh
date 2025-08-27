#!/bin/bash

echo "🔍 FITGLIDE CALLBACK DIAGNOSTIC SCRIPT"
echo "======================================"
echo ""

# Check if Next.js app is running
echo "1. Checking Next.js app status..."
if pm2 list | grep -q "fitglide-nextjs"; then
    echo "✅ Next.js app is registered in PM2"
    pm2 status fitglide-nextjs
else
    echo "❌ Next.js app is NOT running in PM2"
fi
echo ""

# Check if port 3001 is listening
echo "2. Checking if port 3001 is listening..."
if sudo netstat -tlnp | grep -q ":3001"; then
    echo "✅ Port 3001 is listening"
    sudo netstat -tlnp | grep ":3001"
else
    echo "❌ Port 3001 is NOT listening"
fi
echo ""

# Test Next.js directly
echo "3. Testing Next.js directly on localhost:3001..."
if curl -s http://localhost:3001/callback | grep -q "Processing Strava callback"; then
    echo "✅ Next.js callback route is working directly"
else
    echo "❌ Next.js callback route is NOT working directly"
    echo "Response:"
    curl -s http://localhost:3001/callback | head -5
fi
echo ""

# Check nginx status
echo "4. Checking nginx status..."
if sudo systemctl is-active --quiet nginx; then
    echo "✅ Nginx is running"
else
    echo "❌ Nginx is NOT running"
fi
echo ""

# Test nginx configuration
echo "5. Testing nginx configuration..."
if sudo nginx -t 2>/dev/null; then
    echo "✅ Nginx configuration is valid"
else
    echo "❌ Nginx configuration has errors"
    sudo nginx -t
fi
echo ""

# Test callback through nginx
echo "6. Testing callback through nginx..."
if curl -s -H "Host: fitglide.in" https://localhost/callback -k | grep -q "Processing Strava callback"; then
    echo "✅ Callback route works through nginx"
else
    echo "❌ Callback route does NOT work through nginx"
    echo "Response:"
    curl -s -H "Host: fitglide.in" https://localhost/callback -k | head -5
fi
echo ""

# Check recent nginx logs
echo "7. Recent nginx error logs..."
echo "Last 5 error log entries:"
sudo tail -5 /var/log/nginx/fitglide.in.error.log 2>/dev/null || echo "No error log found"
echo ""

echo "8. Recent nginx access logs..."
echo "Last 5 access log entries:"
sudo tail -5 /var/log/nginx/fitglide.in.access.log 2>/dev/null || echo "No access log found"
echo ""

echo "🔧 RECOMMENDED ACTIONS:"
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

# Check nginx config
if ! sudo nginx -t 2>/dev/null; then
    echo "3. Fix nginx configuration:"
    echo "   sudo nano /etc/nginx/sites-available/fitglide.in"
    echo "   sudo nginx -t && sudo systemctl reload nginx"
    echo ""
fi

echo "📞 If issues persist, check the CALLBACK_404_FIX.md file for complete solution."
