#!/usr/bin/env python3
"""
Script de test simple pour envoyer des alertes depuis un autre PC
Vers le serveur Erosion Cotiere Mobile sur 192.168.100.168:8000
"""
import requests
import json
from datetime import datetime

# Configuration
SERVER_URL = "http://192.168.100.168:8000"

def test_connection():
    """Teste la connexion au serveur"""
    try:
        print("🔍 Test de connexion...")
        response = requests.get(f"{SERVER_URL}/test-connection", timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ {data['message']}")
            print(f"🕐 Timestamp: {data['timestamp']}")
            return True
        else:
            print(f"❌ Erreur HTTP: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def send_alert():
    """Envoie une alerte de test"""
    alert_data = {
        "titre": f"Alerte Test - {datetime.now().strftime('%H:%M:%S')}",
        "description": "Test d'envoi d'alerte depuis un PC externe",
        "niveau_urgence": "critique",
        "zone": "Zone Test Réseau",
        "source": "PC Externe",
        "latitude": -4.7781,
        "longitude": 11.8636
    }
    
    try:
        print("📤 Envoi de l'alerte...")
        response = requests.post(
            f"{SERVER_URL}/alertes",
            json=alert_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        if response.status_code == 200:
            result = response.json()
            print(f"✅ Alerte envoyée avec succès!")
            print(f"🆔 ID: {result['id_alerte']}")
            print(f"📝 Titre: {result['titre']}")
            return True
        else:
            print(f"❌ Erreur: {response.status_code}")
            print(f"📄 Réponse: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def get_alerts():
    """Récupère toutes les alertes"""
    try:
        print("📥 Récupération des alertes...")
        response = requests.get(f"{SERVER_URL}/alertes", timeout=5)
        
        if response.status_code == 200:
            alerts = response.json()
            print(f"✅ {len(alerts)} alertes trouvées:")
            
            for alert in alerts:
                print(f"  🚨 {alert['titre']} ({alert['niveau_urgence']}) - {alert['zone']}")
            
            return alerts
        else:
            print(f"❌ Erreur: {response.status_code}")
            return []
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return []

if __name__ == "__main__":
    print("=" * 50)
    print("🧪 TEST CONNEXION RÉSEAU")
    print("=" * 50)
    
    # Test 1: Connexion
    if test_connection():
        print()
        
        # Test 2: Envoi d'alerte
        if send_alert():
            print()
            
            # Test 3: Vérification
            get_alerts()
            
            print()
            print("🎉 Test terminé avec succès!")
        else:
            print("❌ Échec de l'envoi d'alerte")
    else:
        print("❌ Impossible de se connecter au serveur")
    
    print("=" * 50)
