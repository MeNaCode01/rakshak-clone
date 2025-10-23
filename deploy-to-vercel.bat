@echo off
echo ========================================
echo Deploying Rakshak to Vercel
echo ========================================
echo.

cd client

echo [1/4] Building the application...
call npm run build

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Build failed!
    echo Please check the error messages above.
    pause
    exit /b 1
)

echo.
echo [2/4] Build successful!
echo.
echo [3/4] Logging in to Vercel...
call vercel login

echo.
echo [4/4] Deploying to production...
call vercel --prod

echo.
echo ========================================
echo Deployment Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Copy your deployment URL from above
echo 2. Go to https://vercel.com/dashboard
echo 3. Add environment variables:
echo    - VITE_ZEGO_APP_ID
echo    - VITE_ZEGO_SERVER_SECRET
echo 4. Redeploy to apply the variables
echo.
echo Then share your link with anyone!
echo ========================================
pause
