#!/usr/bin/env python3
"""
Script de test pour envoyer des alertes depuis un autre PC
Vers le serveur Erosion Cotiere Mobile
"""
import requests
import json
import time
from datetime import datetime

# Configuration du serveur cible
SERVER_URL = "http://192.168.100.168:8000"

def test_connection():
    """Teste la connexion au serveur"""
    try:
        print(f"🔍 Test de connexion vers {SERVER_URL}...")
        response = requests.get(f"{SERVER_URL}/", timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Connexion réussie!")
            print(f"📡 Serveur: {data.get('message', 'N/A')}")
            print(f"🔢 Version: {data.get('version', 'N/A')}")
            print(f"🌐 IP réseau: {data.get('network_ip', 'N/A')}")
            return True
        else:
            print(f"❌ Erreur HTTP: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Erreur de connexion: {e}")
        return False

def send_test_alert():
    """Envoie une alerte de test"""
    alert_data = {
        "titre": f"Alerte Test - {datetime.now().strftime('%H:%M:%S')}",
        "description": "Ceci est une alerte de test envoyée depuis un autre PC pour vérifier la réception.",
        "niveau_urgence": "élevé",
        "latitude": -4.7781,
        "longitude": 11.8636,
        "zone": "Zone Test Réseau",
        "source": "PC Externe",
        "donnees_meteo": {
            "vent": "10 m/s",
            "houle": "1.5m",
            "temperature": "28°C"
        },
        "donnees_marines": {
            "niveau_mer": "1.0m",
            "courant": "modéré",
            "salinite": "35‰"
        }
    }
    
    try:
        print(f"📤 Envoi d'une alerte de test...")
        response = requests.post(
            f"{SERVER_URL}/alertes",
            json=alert_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        if response.status_code == 200:
            result = response.json()
            print(f"✅ Alerte envoyée avec succès!")
            print(f"🆔 ID de l'alerte: {result.get('id_alerte', 'N/A')}")
            print(f"📝 Titre: {result.get('titre', 'N/A')}")
            print(f"📍 Zone: {result.get('zone', 'N/A')}")
            return result
        else:
            print(f"❌ Erreur lors de l'envoi: {response.status_code}")
            print(f"📄 Réponse: {response.text}")
            return None
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Erreur lors de l'envoi: {e}")
        return None

def get_all_alerts():
    """Récupère toutes les alertes"""
    try:
        print(f"📥 Récupération des alertes...")
        response = requests.get(f"{SERVER_URL}/alertes", timeout=5)
        
        if response.status_code == 200:
            alerts = response.json()
            print(f"✅ {len(alerts)} alertes récupérées")
            
            for alert in alerts:
                print(f"  🚨 {alert['titre']} ({alert['niveau_urgence']}) - {alert['zone']}")
            
            return alerts
        else:
            print(f"❌ Erreur lors de la récupération: {response.status_code}")
            return []
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Erreur lors de la récupération: {e}")
        return []

def main():
    print("=" * 60)
    print("🧪 TEST DE CONNEXION RÉSEAU - EROSION COTIERE MOBILE")
    print("=" * 60)
    print()
    
    # Test 1: Connexion
    if not test_connection():
        print("❌ Impossible de se connecter au serveur. Vérifiez:")
        print("   - Que le serveur est démarré")
        print("   - Que le port 8000 est ouvert")
        print("   - Que vous êtes sur le même réseau")
        return
    
    print()
    
    # Test 2: Envoi d'alerte
    alert = send_test_alert()
    if not alert:
        print("❌ Impossible d'envoyer l'alerte")
        return
    
    print()
    
    # Test 3: Vérification de réception
    time.sleep(1)  # Attendre un peu
    alerts = get_all_alerts()
    
    # Vérifier que notre alerte est bien là
    test_alert_found = any(a['id_alerte'] == alert['id_alerte'] for a in alerts)
    
    print()
    print("=" * 60)
    if test_alert_found:
        print("🎉 SUCCÈS! L'alerte a été reçue et stockée correctement!")
        print("✅ Votre système est prêt à recevoir des alertes depuis d'autres PC")
    else:
        print("❌ ÉCHEC! L'alerte n'a pas été trouvée dans la liste")
    print("=" * 60)

if __name__ == "__main__":
    main()
