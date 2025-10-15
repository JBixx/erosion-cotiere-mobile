# Script PowerShell pour tester la connexion depuis un autre PC
# Vers le serveur Erosion Cotiere Mobile

$serverUrl = "http://192.168.100.168:8000"

Write-Host "=" * 50 -ForegroundColor Cyan
Write-Host "🧪 TEST CONNEXION RÉSEAU" -ForegroundColor Cyan
Write-Host "=" * 50 -ForegroundColor Cyan
Write-Host ""

# Test 1: Connexion
Write-Host "🔍 Test de connexion..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "$serverUrl/test-connection" -Method GET -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        $data = $response.Content | ConvertFrom-Json
        Write-Host "✅ $($data.message)" -ForegroundColor Green
        Write-Host "🕐 Timestamp: $($data.timestamp)" -ForegroundColor White
        $connectionOk = $true
    } else {
        Write-Host "❌ Erreur HTTP: $($response.StatusCode)" -ForegroundColor Red
        $connectionOk = $false
    }
} catch {
    Write-Host "❌ Erreur de connexion: $($_.Exception.Message)" -ForegroundColor Red
    $connectionOk = $false
}

if ($connectionOk) {
    Write-Host ""
    
    # Test 2: Envoi d'alerte
    Write-Host "📤 Envoi d'une alerte de test..." -ForegroundColor Yellow
    
    $alertData = @{
        titre = "Test Alerte PowerShell - $(Get-Date -Format 'HH:mm:ss')"
        description = "Test d'envoi d'alerte depuis PowerShell"
        niveau_urgence = "critique"
        zone = "Zone Test PowerShell"
        source = "PC Externe PowerShell"
        latitude = -4.7781
        longitude = 11.8636
    } | ConvertTo-Json
    
    try {
        $response = Invoke-WebRequest -Uri "$serverUrl/alertes" -Method POST -Body $alertData -ContentType "application/json" -TimeoutSec 10
        
        if ($response.StatusCode -eq 200) {
            $result = $response.Content | ConvertFrom-Json
            Write-Host "✅ Alerte envoyée avec succès!" -ForegroundColor Green
            Write-Host "🆔 ID: $($result.id_alerte)" -ForegroundColor White
            Write-Host "📝 Titre: $($result.titre)" -ForegroundColor White
            $alertSent = $true
        } else {
            Write-Host "❌ Erreur: $($response.StatusCode)" -ForegroundColor Red
            Write-Host "📄 Réponse: $($response.Content)" -ForegroundColor Red
            $alertSent = $false
        }
    } catch {
        Write-Host "❌ Erreur lors de l'envoi: $($_.Exception.Message)" -ForegroundColor Red
        $alertSent = $false
    }
    
    if ($alertSent) {
        Write-Host ""
        
        # Test 3: Récupération des alertes
        Write-Host "📥 Récupération des alertes..." -ForegroundColor Yellow
        
        try {
            $response = Invoke-WebRequest -Uri "$serverUrl/alertes" -Method GET -TimeoutSec 5
            
            if ($response.StatusCode -eq 200) {
                $alerts = $response.Content | ConvertFrom-Json
                Write-Host "✅ $($alerts.Count) alertes trouvées:" -ForegroundColor Green
                
                foreach ($alert in $alerts) {
                    Write-Host "  🚨 $($alert.titre) ($($alert.niveau_urgence)) - $($alert.zone)" -ForegroundColor White
                }
            } else {
                Write-Host "❌ Erreur: $($response.StatusCode)" -ForegroundColor Red
            }
        } catch {
            Write-Host "❌ Erreur lors de la récupération: $($_.Exception.Message)" -ForegroundColor Red
        }
        
        Write-Host ""
        Write-Host "🎉 Test terminé avec succès!" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "=" * 50 -ForegroundColor Cyan
