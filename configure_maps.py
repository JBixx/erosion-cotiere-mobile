#!/usr/bin/env python3
"""
Script pour configurer react-native-maps correctement
"""
import subprocess
import sys
import os

def configure_react_native_maps():
    """Configure react-native-maps pour Android et iOS"""
    print("🗺️ Configuration de react-native-maps...")
    
    # Vérifier si nous sommes dans un projet React Native
    if not os.path.exists('package.json'):
        print("❌ Ce script doit être exécuté dans le répertoire racine du projet React Native")
        return False
    
    try:
        print("📦 Installation des dépendances...")
        
        # Installer react-native-maps
        subprocess.run(['npm', 'install', 'react-native-maps'], check=True)
        
        # Pour Android
        print("🤖 Configuration Android...")
        android_commands = [
            'npx react-native unlink react-native-maps',
            'npx react-native link react-native-maps',
        ]
        
        for cmd in android_commands:
            print(f"Exécution: {cmd}")
            subprocess.run(cmd.split(), check=True)
        
        print("✅ Configuration terminée!")
        print("\n📋 Étapes supplémentaires requises:")
        print("1. Ajouter la clé API Google Maps dans android/app/src/main/AndroidManifest.xml")
        print("2. Redémarrer le serveur Metro: npx react-native start --reset-cache")
        print("3. Rebuilder l'app: npx react-native run-android")
        
        return True
        
    except subprocess.CalledProcessError as e:
        print(f"❌ Erreur lors de la configuration: {e}")
        return False
    except Exception as e:
        print(f"❌ Erreur inattendue: {e}")
        return False

def create_android_manifest_config():
    """Créer la configuration AndroidManifest.xml"""
    manifest_content = '''<!-- Ajouter dans android/app/src/main/AndroidManifest.xml -->
<application>
    <!-- Clé API Google Maps -->
    <meta-data
        android:name="com.google.android.geo.API_KEY"
        android:value="VOTRE_CLE_API_GOOGLE_MAPS" />
</application>

<!-- Permissions requises -->
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.INTERNET" />'''
    
    with open('android_manifest_config.txt', 'w', encoding='utf-8') as f:
        f.write(manifest_content)
    
    print("📄 Configuration AndroidManifest.xml créée dans android_manifest_config.txt")

if __name__ == "__main__":
    print("=" * 60)
    print("🗺️ CONFIGURATION REACT-NATIVE-MAPS")
    print("=" * 60)
    
    choice = input("Que voulez-vous faire?\n1. Configurer react-native-maps\n2. Créer la config AndroidManifest\n3. Quitter\nChoix (1-3): ")
    
    if choice == "1":
        configure_react_native_maps()
    elif choice == "2":
        create_android_manifest_config()
    elif choice == "3":
        print("Au revoir!")
    else:
        print("Choix invalide!")
    
    print("=" * 60)
