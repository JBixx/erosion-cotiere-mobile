#!/usr/bin/env python3
"""
Script de démarrage du serveur unifié
"""
import subprocess
import sys
import os
from pathlib import Path

def start_unified_server():
    """Démarre le serveur unifié avec uvicorn"""
    
    # Vérifier que nous sommes dans le bon répertoire
    backend_dir = Path(__file__).parent
    os.chdir(backend_dir)
    
    print("🚀 DÉMARRAGE DU SERVEUR UNIFIÉ")
    print("=" * 50)
    
    # Vérifier les fichiers requis
    required_files = ["unified_server.py", "config.env"]
    for file in required_files:
        if not Path(file).exists():
            print(f"❌ Fichier manquant: {file}")
            return False
    
    # Vérifier l'environnement virtuel
    venv_python = Path("venv/Scripts/python.exe")
    if not venv_python.exists():
        print("❌ Environnement virtuel non trouvé")
        print("💡 Exécutez: python -m venv venv")
        return False
    
    try:
        print("📦 Vérification des dépendances...")
        
        # Installer les dépendances si nécessaire
        subprocess.run([
            str(venv_python), "-m", "pip", "install", 
            "fastapi", "uvicorn", "sqlalchemy", "psycopg2-binary", 
            "python-dotenv", "passlib[bcrypt]", "pydantic[email]"
        ], check=True, capture_output=True)
        
        print("✅ Dépendances installées")
        
        # Démarrer le serveur
        print("🌐 Démarrage du serveur...")
        print("📍 URL: http://192.168.100.168:8000")
        print("🔗 Documentation: http://192.168.100.168:8000/docs")
        print("⏹️  Arrêter avec Ctrl+C")
        print("=" * 50)
        
        subprocess.run([
            str(venv_python), "-m", "uvicorn", 
            "unified_server:app", 
            "--host", "0.0.0.0", 
            "--port", "8000", 
            "--reload"
        ])
        
    except subprocess.CalledProcessError as e:
        print(f"❌ Erreur lors du démarrage: {e}")
        return False
    except KeyboardInterrupt:
        print("\n🛑 Serveur arrêté par l'utilisateur")
        return True
    except Exception as e:
        print(f"❌ Erreur inattendue: {e}")
        return False

if __name__ == "__main__":
    success = start_unified_server()
    if not success:
        sys.exit(1)
