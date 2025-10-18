# Script de test des endpoints API
# Usage: .\test-api.ps1

$API_BASE = "http://localhost:3000"

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "  TEST API YANGOO" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Test 1: Health Check
Write-Host "[1/5] Test Health Check..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$API_BASE/api/health" -Method GET
    Write-Host "✅ Health: " -ForegroundColor Green -NoNewline
    Write-Host ($response | ConvertTo-Json)
} catch {
    Write-Host "❌ Health Check FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 2: Get Profile
Write-Host "[2/5] Test GET Profile..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$API_BASE/api/profile" -Method GET
    Write-Host "✅ Profile récupéré: " -ForegroundColor Green -NoNewline
    Write-Host ($response | ConvertTo-Json)
} catch {
    Write-Host "❌ GET Profile FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 3: Get History
Write-Host "[3/5] Test GET History..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$API_BASE/api/history" -Method GET
    $count = $response.Count
    Write-Host "✅ Historique récupéré: $count éléments" -ForegroundColor Green
    if ($count -gt 0) {
        Write-Host ($response[0] | ConvertTo-Json)
    }
} catch {
    Write-Host "❌ GET History FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 4: Get Routes
Write-Host "[4/5] Test GET Routes..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$API_BASE/api/routes" -Method GET
    $count = $response.Count
    Write-Host "✅ Routes récupérées: $count éléments" -ForegroundColor Green
    if ($count -gt 0) {
        Write-Host ($response[0] | ConvertTo-Json)
    }
} catch {
    Write-Host "❌ GET Routes FAILED: $_" -ForegroundColor Red
}
Write-Host ""

# Test 5: POST History (ajouter un élément)
Write-Host "[5/5] Test POST History..." -ForegroundColor Yellow
try {
    $body = @{
        adresse = "Test Adresse"
        ville = "Test Ville"
        temps = "Test Temps"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$API_BASE/api/history" -Method POST -Body $body -ContentType "application/json"
    Write-Host "✅ Historique ajouté: " -ForegroundColor Green -NoNewline
    Write-Host ($response | ConvertTo-Json)
} catch {
    Write-Host "❌ POST History FAILED: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "  FIN DES TESTS" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
