#!/usr/bin/env python3
"""
Script simple pour tester la réception d'alertes
"""
import requests
import json

def send_alert():
    """Envoie une alerte simple"""
    url = "http://192.168.100.168:8000/alertes"
    
    alert = {
        "titre": "Test Alerte Réseau",
        "description": "Alerte envoyée depuis un autre PC",
        "niveau_urgence": "critique",
        "zone": "Test Zone",
        "source": "PC Externe"
    }
    
    try:
        response = requests.post(url, json=alert)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        return True
    except Exception as e:
        print(f"Erreur: {e}")
        return False

if __name__ == "__main__":
    print("Test d'envoi d'alerte...")
    send_alert()
