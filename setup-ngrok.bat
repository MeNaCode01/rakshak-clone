@echo off
echo ========================================
echo ngrok Setup for External Video Access
echo ========================================
echo.

REM Check if ngrok.exe exists in current directory
if exist "ngrok.exe" (
    echo [OK] ngrok.exe found!
    ngrok.exe version
    echo.
    echo ========================================
    echo Ready to start ngrok!
    echo ========================================
    echo.
    echo Step 1: Make sure your dev server is running
    echo    Open a NEW terminal and run:
    echo    cd client
    echo    npm run dev
    echo.
    echo Step 2: Start ngrok (in this terminal):
    echo    ngrok.exe http 5173
    echo.
    echo Step 3: Copy the HTTPS URL and share it!
    echo ========================================
    pause
) else (
    echo [!] ngrok.exe not found in current directory
    echo.
    echo Download ngrok:
    echo 1. Visit: https://ngrok.com/download
    echo 2. Click "Download for Windows"
    echo 3. Extract ngrok.exe to this folder:
    echo    %CD%
    echo 4. Run this script again
    echo.
    echo Opening download page...
    start https://ngrok.com/download
    echo.
    pause
)
