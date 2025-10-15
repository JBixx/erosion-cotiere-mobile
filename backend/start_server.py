#!/usr/bin/env python3
"""
Script de démarrage simple du serveur réseau pour Erosion Cotiere Mobile
"""
import subprocess
import sys
import time

def start_server():
    """Démarre le serveur"""
    print("=== DÉMARRAGE DU SERVEUR EROSION COTIERE MOBILE ===")
    print("Le serveur sera accessible sur:")
    print("- http://localhost:8000 (local)")
    print("- http://192.168.100.168:8000 (réseau)")
    print("Documentation API: http://192.168.100.168:8000/docs")
    print("==================================================")
    print("\n🚀 Démarrage du serveur...")
    
    # Démarrer le serveur directement
    subprocess.run([sys.executable, "network_server.py"])

if __name__ == "__main__":
    start_server()