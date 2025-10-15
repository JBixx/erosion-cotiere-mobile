# Script PowerShell pour ouvrir le port 8000 pour l'API Erosion Cotiere
# À exécuter en tant qu'administrateur

Write-Host "Configuration du pare-feu pour l'API Erosion Cotiere..." -ForegroundColor Green

# Ouvrir le port 8000 pour les connexions entrantes
try {
    New-NetFirewallRule -DisplayName "Erosion Cotiere API - Port 8000" -Direction Inbound -Protocol TCP -LocalPort 8000 -Action Allow -Profile Any
    Write-Host "✅ Règle de pare-feu créée avec succès pour le port 8000" -ForegroundColor Green
} catch {
    Write-Host "❌ Erreur lors de la création de la règle de pare-feu: $($_.Exception.Message)" -ForegroundColor Red
}

# Vérifier que la règle a été créée
$rule = Get-NetFirewallRule -DisplayName "Erosion Cotiere API - Port 8000" -ErrorAction SilentlyContinue
if ($rule) {
    Write-Host "✅ Règle de pare-feu confirmée:" -ForegroundColor Green
    Write-Host "   - Nom: $($rule.DisplayName)" -ForegroundColor White
    Write-Host "   - Direction: $($rule.Direction)" -ForegroundColor White
    Write-Host "   - Action: $($rule.Action)" -ForegroundColor White
    Write-Host "   - État: $($rule.Enabled)" -ForegroundColor White
} else {
    Write-Host "❌ La règle de pare-feu n'a pas été trouvée" -ForegroundColor Red
}

# Afficher les informations de connexion
Write-Host "`n📡 Informations de connexion:" -ForegroundColor Cyan
Write-Host "   - Adresse IP: 192.168.100.168" -ForegroundColor White
Write-Host "   - Port: 8000" -ForegroundColor White
Write-Host "   - URL: http://192.168.100.168:8000" -ForegroundColor White
Write-Host "   - Documentation: http://192.168.100.168:8000/docs" -ForegroundColor White

Write-Host "`n🚀 Votre API est maintenant accessible depuis d'autres PC du réseau!" -ForegroundColor Green
