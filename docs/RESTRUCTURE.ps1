# Script de restructuration du projet Yangoo
# Sépare le frontend et le backend pour plus de clarté

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "  RESTRUCTURATION PROJET YANGOO" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

$currentDir = Get-Location
$parentDir = Split-Path -Parent $currentDir

Write-Host "📁 Structure actuelle:" -ForegroundColor Yellow
Write-Host "   $currentDir (frontend + backend mélangés)" -ForegroundColor Gray
Write-Host ""

Write-Host "📁 Nouvelle structure proposée:" -ForegroundColor Green
Write-Host "   $parentDir\" -ForegroundColor Gray
Write-Host "   ├── yangoo-client\     (Frontend React Native)" -ForegroundColor Cyan
Write-Host "   └── yangoo-server\     (Backend API)" -ForegroundColor Cyan
Write-Host ""

$confirm = Read-Host "Continuer? (o/n)"
if ($confirm -ne "o" -and $confirm -ne "O") {
    Write-Host "❌ Annulé" -ForegroundColor Red
    exit 0
}

Write-Host ""
Write-Host "🔄 Déplacement des fichiers..." -ForegroundColor Yellow
Write-Host ""

try {
    # Créer le dossier yangoo-client
    Write-Host "[1/6] Création de yangoo-client..." -ForegroundColor Cyan
    $clientPath = Join-Path $parentDir "yangoo-client"
    if (Test-Path $clientPath) {
        Write-Host "   ⚠️  yangoo-client existe déjà, renommage..." -ForegroundColor Yellow
        Move-Item $clientPath "$clientPath.backup.$(Get-Date -Format 'yyyyMMdd_HHmmss')"
    }
    New-Item -Path $clientPath -ItemType Directory | Out-Null
    Write-Host "   ✅ Créé" -ForegroundColor Green

    # Créer le dossier yangoo-server
    Write-Host "[2/6] Création de yangoo-server..." -ForegroundColor Cyan
    $serverPath = Join-Path $parentDir "yangoo-server"
    if (Test-Path $serverPath) {
        Write-Host "   ⚠️  yangoo-server existe déjà, renommage..." -ForegroundColor Yellow
        Move-Item $serverPath "$serverPath.backup.$(Get-Date -Format 'yyyyMMdd_HHmmss')"
    }
    New-Item -Path $serverPath -ItemType Directory | Out-Null
    Write-Host "   ✅ Créé" -ForegroundColor Green

    # Copier le serveur
    Write-Host "[3/6] Copie du backend (server/)..." -ForegroundColor Cyan
    Copy-Item -Path ".\server\*" -Destination $serverPath -Recurse -Force
    Write-Host "   ✅ Backend copié vers yangoo-server\" -ForegroundColor Green

    # Copier le frontend (tout sauf server)
    Write-Host "[4/6] Copie du frontend..." -ForegroundColor Cyan
    Get-ChildItem -Path . | Where-Object { $_.Name -ne "server" -and $_.Name -ne "node_modules" } | ForEach-Object {
        Copy-Item -Path $_.FullName -Destination $clientPath -Recurse -Force
    }
    Write-Host "   ✅ Frontend copié vers yangoo-client\" -ForegroundColor Green

    # Créer README dans yangoo-client
    Write-Host "[5/6] Création de README.md dans yangoo-client..." -ForegroundColor Cyan
    $clientReadme = @"
# Yangoo Client

Application mobile React Native pour Yangoo.

## 🚀 Démarrage

``````powershell
# Installer les dépendances
npm install

# Démarrer Expo
npm start
``````

## 📱 Configuration

Modifier l'URL de l'API dans ``src/config/api.ts``:

``````typescript
export const API_CONFIG = {
  BASE_URL: 'http://192.168.1.175:3000', // Ton IP locale
  ...
}
``````

## 📦 Dépendances principales

- React Native
- Expo
- react-native-maps
- expo-location
- expo-image-picker

## 📚 Documentation

- Guide complet: ../DIAGNOSTIC_API.md
- Connexion API: ../README_CONNEXION_API.md
"@
    Set-Content -Path (Join-Path $clientPath "README.md") -Value $clientReadme -Encoding UTF8
    Write-Host "   ✅ README créé" -ForegroundColor Green

    # Créer .gitignore dans yangoo-client si inexistant
    Write-Host "[6/6] Vérification .gitignore..." -ForegroundColor Cyan
    $clientGitignore = Join-Path $clientPath ".gitignore"
    if (-not (Test-Path $clientGitignore)) {
        Copy-Item -Path ".\.gitignore" -Destination $clientGitignore -ErrorAction SilentlyContinue
    }
    Write-Host "   ✅ Vérifié" -ForegroundColor Green

    Write-Host ""
    Write-Host "===================================" -ForegroundColor Cyan
    Write-Host "  ✅ RESTRUCTURATION TERMINÉE" -ForegroundColor Green
    Write-Host "===================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "📂 Nouvelle structure:" -ForegroundColor Yellow
    Write-Host "   $parentDir\" -ForegroundColor White
    Write-Host "   ├── yangoo-client\     ← Frontend (React Native)" -ForegroundColor Cyan
    Write-Host "   ├── yangoo-server\     ← Backend (API)" -ForegroundColor Cyan
    Write-Host "   └── yangoo\            ← Ancien dossier (à supprimer manuellement)" -ForegroundColor Gray
    Write-Host ""
    Write-Host "🎯 Prochaines étapes:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. Démarrer le backend:" -ForegroundColor White
    Write-Host "   cd $serverPath" -ForegroundColor Gray
    Write-Host "   npm install" -ForegroundColor Gray
    Write-Host "   npm start" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. Démarrer le frontend:" -ForegroundColor White
    Write-Host "   cd $clientPath" -ForegroundColor Gray
    Write-Host "   npm install" -ForegroundColor Gray
    Write-Host "   npm start" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. Supprimer l'ancien dossier (après vérification):" -ForegroundColor White
    Write-Host "   Remove-Item '$currentDir' -Recurse -Force" -ForegroundColor Gray
    Write-Host ""
    Write-Host "⚠️  IMPORTANT: Vérifie que tout fonctionne avant de supprimer l'ancien dossier!" -ForegroundColor Yellow
    Write-Host ""

} catch {
    Write-Host ""
    Write-Host "❌ ERREUR lors de la restructuration:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
    Write-Host "💡 Solution:" -ForegroundColor Yellow
    Write-Host "   - Vérifie que tu as les permissions" -ForegroundColor Gray
    Write-Host "   - Ferme VS Code et autres éditeurs" -ForegroundColor Gray
    Write-Host "   - Relance le script en tant qu'administrateur" -ForegroundColor Gray
    exit 1
}
