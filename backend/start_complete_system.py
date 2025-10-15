#!/usr/bin/env python3
"""
Script de démarrage complet pour le système Erosion Cotiere Mobile
"""
import subprocess
import sys
import time
import os

def start_database_server():
    """Démarrer le serveur avec base de données"""
    print("🚀 Démarrage du serveur avec base de données PostgreSQL...")
    
    # Vérifier que les variables d'environnement sont définies
    required_vars = ['DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASSWORD']
    missing_vars = []
    
    for var in required_vars:
        if not os.getenv(var):
            missing_vars.append(var)
    
    if missing_vars:
        print(f"❌ Variables d'environnement manquantes: {', '.join(missing_vars)}")
        print("Vérifiez votre fichier config.env")
        return False
    
    try:
        # Démarrer le serveur
        process = subprocess.Popen([
            sys.executable, "database_server.py"
        ], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        
        print("✅ Serveur démarré avec succès!")
        print("📡 API accessible sur: http://192.168.100.168:8000")
        print("📚 Documentation: http://192.168.100.168:8000/docs")
        print("🗄️ Base de données: PostgreSQL")
        
        return process
        
    except Exception as e:
        print(f"❌ Erreur lors du démarrage: {e}")
        return None

def start_network_server():
    """Démarrer le serveur réseau simple (sans base de données)"""
    print("🚀 Démarrage du serveur réseau simple...")
    
    try:
        process = subprocess.Popen([
            sys.executable, "network_server.py"
        ], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        
        print("✅ Serveur réseau démarré!")
        print("📡 API accessible sur: http://192.168.100.168:8000")
        print("⚠️ Mode: Données en mémoire (pas de persistance)")
        
        return process
        
    except Exception as e:
        print(f"❌ Erreur lors du démarrage: {e}")
        return None

def main():
    print("=" * 60)
    print("🌊 EROSION COTIERE MOBILE - DÉMARRAGE")
    print("=" * 60)
    
    print("\nChoisissez le mode de démarrage:")
    print("1. Serveur avec base de données PostgreSQL (recommandé)")
    print("2. Serveur réseau simple (données en mémoire)")
    print("3. Insérer des données de test")
    print("4. Quitter")
    
    choice = input("\nVotre choix (1-4): ").strip()
    
    if choice == "1":
        server_process = start_database_server()
        if server_process:
            try:
                print("\nAppuyez sur Ctrl+C pour arrêter le serveur...")
                server_process.wait()
            except KeyboardInterrupt:
                print("\n🛑 Arrêt du serveur...")
                server_process.terminate()
                server_process.wait()
                print("✅ Serveur arrêté.")
                
    elif choice == "2":
        server_process = start_network_server()
        if server_process:
            try:
                print("\nAppuyez sur Ctrl+C pour arrêter le serveur...")
                server_process.wait()
            except KeyboardInterrupt:
                print("\n🛑 Arrêt du serveur...")
                server_process.terminate()
                server_process.wait()
                print("✅ Serveur arrêté.")
                
    elif choice == "3":
        print("\n📝 Insertion de données de test...")
        subprocess.run([sys.executable, "insert_test_data.py"])
        
    elif choice == "4":
        print("Au revoir!")
        
    else:
        print("❌ Choix invalide!")

if __name__ == "__main__":
    main()
