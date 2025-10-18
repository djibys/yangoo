# Script pour obtenir l'IP locale à utiliser dans l'app

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "  CONFIGURATION IP POUR L'APP" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Obtenir toutes les interfaces réseau
$interfaces = Get-NetIPAddress -AddressFamily IPv4 | Where-Object {
    $_.IPAddress -ne "127.0.0.1" -and
    $_.PrefixOrigin -eq "Dhcp" -or $_.PrefixOrigin -eq "Manual"
}

if ($interfaces.Count -eq 0) {
    Write-Host "❌ Aucune interface réseau trouvée" -ForegroundColor Red
    Write-Host ""
    Write-Host "Utilise localhost pour émulateur:" -ForegroundColor Yellow
    Write-Host "  http://localhost:3000" -ForegroundColor White
    exit
}

Write-Host "🔍 Interfaces réseau détectées:" -ForegroundColor Green
Write-Host ""

$index = 1
foreach ($interface in $interfaces) {
    $adapter = Get-NetAdapter -InterfaceIndex $interface.InterfaceIndex
    Write-Host "[$index] $($adapter.Name)" -ForegroundColor Cyan
    Write-Host "    IP: $($interface.IPAddress)" -ForegroundColor White
    Write-Host "    Statut: $($adapter.Status)" -ForegroundColor $(if ($adapter.Status -eq "Up") { "Green" } else { "Red" })
    Write-Host ""
    $index++
}

# Trouver l'interface WiFi active
$wifiInterface = $interfaces | Where-Object {
    $adapter = Get-NetAdapter -InterfaceIndex $_.InterfaceIndex
    $adapter.Name -like "*Wi-Fi*" -and $adapter.Status -eq "Up"
} | Select-Object -First 1

if ($wifiInterface) {
    $recommendedIP = $wifiInterface.IPAddress
    Write-Host "✅ IP RECOMMANDÉE (WiFi actif): " -ForegroundColor Green -NoNewline
    Write-Host "$recommendedIP" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "📝 Pour tester sur appareil physique:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Édite src/config/api.ts:" -ForegroundColor White
    Write-Host "   export const API_CONFIG = {" -ForegroundColor Gray
    Write-Host "     BASE_URL: 'http://$recommendedIP:3000'," -ForegroundColor Yellow
    Write-Host "     ..." -ForegroundColor Gray
    Write-Host "   }" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. Redémarre l'app:" -ForegroundColor White
    Write-Host "   npx expo start --clear" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. Assure-toi que:" -ForegroundColor White
    Write-Host "   - Le téléphone et le PC sont sur le même WiFi" -ForegroundColor Gray
    Write-Host "   - Le serveur tourne: cd server && npm start" -ForegroundColor Gray
    Write-Host ""
} else {
    Write-Host "⚠️  Aucune interface WiFi active détectée" -ForegroundColor Yellow
    Write-Host ""
    if ($interfaces.Count -gt 0) {
        $firstIP = $interfaces[0].IPAddress
        Write-Host "💡 IP suggérée: $firstIP" -ForegroundColor Cyan
    }
}

Write-Host "📱 Pour émulateur/simulateur:" -ForegroundColor Cyan
Write-Host "   Utilise: http://localhost:3000" -ForegroundColor White
Write-Host ""

Write-Host "===================================" -ForegroundColor Cyan
