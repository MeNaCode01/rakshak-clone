# ngrok Setup Script for Windows
Write-Host "🚀 Setting up ngrok for external access..." -ForegroundColor Green

# Check if ngrok binary exists
$ngrokPath = ".\ngrok.exe"

if (Test-Path $ngrokPath) {
    Write-Host "✅ ngrok binary found!" -ForegroundColor Green
    & $ngrokPath version
} else {
    Write-Host "📥 ngrok binary not found. Let's download it..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please follow these steps:" -ForegroundColor Cyan
    Write-Host "1. Go to: https://ngrok.com/download" -ForegroundColor White
    Write-Host "2. Download the Windows version (ZIP file)" -ForegroundColor White
    Write-Host "3. Extract ngrok.exe to this folder: $PWD" -ForegroundColor White
    Write-Host "4. Run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "OR use this direct link:" -ForegroundColor Cyan
    Write-Host "https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-windows-amd64.zip" -ForegroundColor White
    Write-Host ""
    
    # Ask if user wants to open download page
    $response = Read-Host "Open ngrok download page in browser? (Y/N)"
    if ($response -eq "Y" -or $response -eq "y") {
        Start-Process "https://ngrok.com/download"
    }
    
    exit
}

Write-Host ""
Write-Host "✅ ngrok is ready!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Start your dev server in a new terminal:" -ForegroundColor White
Write-Host "   cd client && npm run dev" -ForegroundColor Yellow
Write-Host ""
Write-Host "2. Then run ngrok:" -ForegroundColor White
Write-Host "   .\ngrok.exe http 5173" -ForegroundColor Yellow
Write-Host ""
Write-Host "3. Copy the HTTPS URL and share with participants!" -ForegroundColor White
