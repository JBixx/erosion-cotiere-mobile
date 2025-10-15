#!/usr/bin/env python3
"""
Script de démarrage du serveur réseau pour Erosion Cotiere Mobile
"""
import subprocess
import sys
import time
import requests

def start_server():
    """Démarre le serveur en arrière-plan"""
    print("Démarrage du serveur Erosion Cotiere Mobile...")
    
    # Démarrer le serveur
    process = subprocess.Popen([
        sys.executable, "network_server.py"
    ], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    
    # Attendre que le serveur démarre
    print("Attente du démarrage du serveur...")
    time.sleep(5)
    
    # Tester la connexion
    try:
        response = requests.get("http://localhost:8000", timeout=5)
        if response.status_code == 200:
            print("✅ Serveur démarré avec succès!")
            print(f"📡 API accessible sur: http://192.168.100.168:8000")
            print(f"📚 Documentation: http://192.168.100.168:8000/docs")
            print(f"🔗 Endpoints disponibles:")
            print(f"   - GET  / (health check)")
            print(f"   - POST /login")
            print(f"   - POST /signup")
            print(f"   - GET  /alertes")
            print(f"   - POST /alertes")
            print(f"   - GET  /zones-dangereuses")
            print(f"   - POST /zones-dangereuses")
            print("\n🚀 Le serveur est prêt à recevoir des requêtes!")
            return process
        else:
            print(f"❌ Erreur: Serveur répond avec le code {response.status_code}")
            return None
    except requests.exceptions.RequestException as e:
        print(f"❌ Erreur de connexion: {e}")
        return None

if __name__ == "__main__":
    server_process = start_server()
    if server_process:
        try:
            print("\nAppuyez sur Ctrl+C pour arrêter le serveur...")
            server_process.wait()
        except KeyboardInterrupt:
            print("\nArrêt du serveur...")
            server_process.terminate()
            server_process.wait()
            print("Serveur arrêté.")
    else:
        print("Impossible de démarrer le serveur.")
        sys.exit(1)
