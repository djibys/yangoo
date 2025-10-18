# Script pour ajouter des données de test dans l'API
# Usage: .\add-test-data.ps1

$API_BASE = "http://192.168.1.175:3000"

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "  AJOUT DE DONNÉES DE TEST" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Test connexion
Write-Host "[1/4] Vérification connexion serveur..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "$API_BASE/api/health" -Method GET
    Write-Host "✅ Serveur OK" -ForegroundColor Green
} catch {
    Write-Host "❌ ERREUR: Serveur inaccessible sur $API_BASE" -ForegroundColor Red
    Write-Host "   Vérifie que le serveur tourne: cd server && npm start" -ForegroundColor Yellow
    exit 1
}
Write-Host ""

# Ajouter profil
Write-Host "[2/4] Création profil..." -ForegroundColor Yellow
try {
    $profileBody = @{
        name = "Utilisateur Test"
        phone = "+221771234567"
        pin = "1234"
    } | ConvertTo-Json

    $profile = Invoke-RestMethod -Uri "$API_BASE/api/profile" -Method PUT -Body $profileBody -ContentType "application/json"
    Write-Host "✅ Profil créé: $($profile.name)" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Profil: $_" -ForegroundColor Yellow
}
Write-Host ""

# Ajouter historique
Write-Host "[3/4] Ajout historique (3 éléments)..." -ForegroundColor Yellow
$historyItems = @(
    @{ adresse = "Place de l'Indépendance"; ville = "Plateau, Dakar"; temps = "Il y a 2h" },
    @{ adresse = "Marché Sandaga"; ville = "Médina, Dakar"; temps = "Hier" },
    @{ adresse = "Aéroport International Blaise Diagne"; ville = "Diass"; temps = "Il y a 3 jours" }
)

$addedHistory = 0
foreach ($item in $historyItems) {
    try {
        $body = $item | ConvertTo-Json
        $result = Invoke-RestMethod -Uri "$API_BASE/api/history" -Method POST -Body $body -ContentType "application/json"
        $addedHistory++
    } catch {
        Write-Host "⚠️  Erreur ajout historique: $_" -ForegroundColor Yellow
    }
}
Write-Host "✅ $addedHistory historiques ajoutés" -ForegroundColor Green
Write-Host ""

# Ajouter routes
Write-Host "[4/4] Ajout routes sauvegardées (3 éléments)..." -ForegroundColor Yellow
$routes = @(
    @{ from = "Thiaroye Sur Mer"; to = "Université Cheikh Anta Diop" },
    @{ from = "Guédiawaye"; to = "Place de l'Obélisque" },
    @{ from = "Parcelles Assainies"; to = "Marché Kermel" }
)

$addedRoutes = 0
foreach ($route in $routes) {
    try {
        $body = $route | ConvertTo-Json
        $result = Invoke-RestMethod -Uri "$API_BASE/api/routes" -Method POST -Body $body -ContentType "application/json"
        $addedRoutes++
    } catch {
        Write-Host "⚠️  Erreur ajout route: $_" -ForegroundColor Yellow
    }
}
Write-Host "✅ $addedRoutes routes ajoutées" -ForegroundColor Green
Write-Host ""

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "  RÉSUMÉ" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host "✅ Profil: OK" -ForegroundColor Green
Write-Host "✅ Historique: $addedHistory éléments" -ForegroundColor Green
Write-Host "✅ Routes: $addedRoutes éléments" -ForegroundColor Green
Write-Host ""
Write-Host "🔄 Recharge l'app pour voir les données" -ForegroundColor Yellow
Write-Host ""
