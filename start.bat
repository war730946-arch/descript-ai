@echo off
title DescriptAI - AI Product Description Generator
cd /d "%~dp0"

echo ============================================
echo    🚀 DescriptAI - Starting...
echo ============================================
echo.

:: Kill any old processes
taskkill /f /im node.exe >nul 2>&1
timeout /t 3 /nobreak >nul

:: Start Next.js server
echo [1/3] Starting server...
start /B "" "node" "node_modules\next\dist\bin\next" start -p 3000
timeout /t 8 /nobreak >nul

:: Start tunnel
echo [2/3] Creating public tunnel...
start /B "" "node" -e "const lt=require('localtunnel');(async()=>{const t=await lt({port:3000});console.log('');console.log('============================================');console.log('   ✅ DEPLOYED SUCCESSFULLY!');console.log('   🌐 URL: '+t.url);console.log('   📊 ADMIN: '+t.url+'/admin');console.log('   🔑 Password: admin123');console.log('============================================');console.log('');console.log('Keep this window open!');setInterval(()=>{require('http').get(t.url,()=>{}).on('error',()=>{})},60000)})()"
timeout /t 5 /nobreak >nul

echo [3/3] Opening site...
start "" http://localhost:3000

echo.
echo ============================================
echo   Server + Tunnel is running!
echo   Close this window to stop everything.
echo ============================================
echo.

:: Keep window open
pause >nul
