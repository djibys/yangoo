# Script de test des endpoints API (depuis le serveur)
# Usage: .\test-endpoints.ps1

$API_BASE = "http://localhost:3000"

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "  TEST ENDPOINTS YANGOO API" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Test 1: Health Check
Write-Host "[1/6] Test Health Check..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$API_BASE/api/health" -Method GET
    Write-Host "✅ Health OK: " -ForegroundColor Green -NoNewline
    Write-Host ($response | ConvertTo-Json -Compress)
} catch {
    Write-Host "❌ FAILED: $_" -ForegroundColor Red
    Write-Host "   Le serveur est-il démarré? (npm start)" -ForegroundColor Yellow
    exit 1
}
Write-Host ""

# Test 2: GET Profile
Write-Host "[2/6] Test GET Profile..." -ForegroundColor Yellow
try {
    $userProfile = Invoke-RestMethod -Uri "$API_BASE/api/profile" -Method GET
    Write-Host "✅ Profile: " -ForegroundColor Green -NoNewline
    Write-Host "Name=$($userProfile.name), Phone=$($userProfile.phone), PIN=$($userProfile.pin)"
} catch {
    Write-Host "❌ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 3: PUT Profile
Write-Host "[3/6] Test PUT Profile..." -ForegroundColor Yellow
try {
    $body = @{
        name = "Test User Updated"
        phone = "+221771234567"
        pin = "1234"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$API_BASE/api/profile" -Method PUT -Body $body -ContentType "application/json"
    Write-Host "✅ Profile updated: " -ForegroundColor Green -NoNewline
    Write-Host ($response.name)
} catch {
    Write-Host "❌ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 4: GET History
Write-Host "[4/6] Test GET History..." -ForegroundColor Yellow
try {
    $histories = Invoke-RestMethod -Uri "$API_BASE/api/history" -Method GET
    Write-Host "✅ History count: $($histories.Count)" -ForegroundColor Green
    if ($histories.Count -gt 0) {
        Write-Host "   Premier: $($histories[0].adresse) → $($histories[0].ville)" -ForegroundColor Gray
    }
} catch {
    Write-Host "❌ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 5: POST History
Write-Host "[5/6] Test POST History..." -ForegroundColor Yellow
try {
    $body = @{
        adresse = "Test Location"
        ville = "Test City"
        temps = "Maintenant"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$API_BASE/api/history" -Method POST -Body $body -ContentType "application/json"
    Write-Host "✅ History added: ID=$($response._id)" -ForegroundColor Green
} catch {
    Write-Host "❌ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 6: GET Routes
Write-Host "[6/6] Test GET Routes..." -ForegroundColor Yellow
try {
    $routes = Invoke-RestMethod -Uri "$API_BASE/api/routes" -Method GET
    Write-Host "✅ Routes count: $($routes.Count)" -ForegroundColor Green
    if ($routes.Count -gt 0) {
        Write-Host "   Première: $($routes[0].from) → $($routes[0].to)" -ForegroundColor Gray
    }
} catch {
    Write-Host "❌ FAILED: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "  TESTS TERMINÉS" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 Pour seed la DB:" -ForegroundColor Yellow
Write-Host "   npm run seed" -ForegroundColor White
Write-Host ""
