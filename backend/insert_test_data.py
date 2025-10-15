#!/usr/bin/env python3
"""
Script pour insérer des données de test dans la base de données PostgreSQL
"""
import psycopg2
from dotenv import load_dotenv
import os
from datetime import datetime
import json

# Load environment variables
load_dotenv("config.env")

def get_db_connection():
    """Connexion à la base de données"""
    return psycopg2.connect(
        host=os.getenv('DB_HOST', 'localhost'),
        port=os.getenv('DB_PORT', '5432'),
        database=os.getenv('DB_NAME', 'erosion_db'),
        user=os.getenv('DB_USER', 'postgres'),
        password=os.getenv('DB_PASSWORD', 'password')
    )

def insert_test_data():
    """Insérer des données de test"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        print("🗄️ Connexion à la base de données réussie")
        
        # Données de test pour les alertes
        alertes_test = [
            {
                "titre": "Érosion critique détectée - Zone Centre",
                "description": "Accélération importante de l'érosion côtière dans la zone centrale de Pointe-Noire. Surveillance renforcée recommandée.",
                "niveau_urgence": "critique",
                "latitude": -4.7781,
                "longitude": 11.8636,
                "zone": "Pointe-Noire Centre",
                "source": "Système de surveillance IoT",
                "donnees_meteo": {
                    "vent": "15 m/s",
                    "houle": "2.5m",
                    "temperature": "32°C",
                    "humidite": "85%",
                    "pluie": True
                },
                "donnees_marines": {
                    "niveau_mer": "1.2m",
                    "courant": "fort",
                    "salinite": "35‰",
                    "temperature_eau": "28°C"
                }
            },
            {
                "titre": "Zone à risque élevé - Port",
                "description": "Détection d'une zone d'érosion accélérée près du port de Pointe-Noire. Mesures préventives nécessaires.",
                "niveau_urgence": "élevé",
                "latitude": -4.7850,
                "longitude": 11.8700,
                "zone": "Port de Pointe-Noire",
                "source": "Capteurs Arduino",
                "donnees_meteo": {
                    "vent": "12 m/s",
                    "houle": "1.8m",
                    "temperature": "30°C",
                    "humidite": "78%",
                    "pluie": False
                },
                "donnees_marines": {
                    "niveau_mer": "0.9m",
                    "courant": "modéré",
                    "salinite": "34‰",
                    "temperature_eau": "27°C"
                }
            },
            {
                "titre": "Surveillance renforcée - Zone Sud",
                "description": "Zone nécessitant une surveillance renforcée suite aux conditions météorologiques défavorables.",
                "niveau_urgence": "élevé",
                "latitude": -4.7900,
                "longitude": 11.8500,
                "zone": "Pointe-Noire Sud",
                "source": "Station météo",
                "donnees_meteo": {
                    "vent": "18 m/s",
                    "houle": "3.0m",
                    "temperature": "29°C",
                    "humidite": "90%",
                    "pluie": True
                },
                "donnees_marines": {
                    "niveau_mer": "1.5m",
                    "courant": "très fort",
                    "salinite": "36‰",
                    "temperature_eau": "26°C"
                }
            }
        ]
        
        # Données de test pour les zones dangereuses
        zones_test = [
            {
                "nom_zone": "Zone Critique Pointe-Noire Centre",
                "description": "Zone d'érosion critique nécessitant une surveillance 24h/24",
                "latitude": -4.7781,
                "longitude": 11.8636,
                "rayon_km": 2.0,
                "niveau_risque": "critique",
                "type_risque": "Érosion côtière accélérée"
            },
            {
                "nom_zone": "Zone Port - Risque Élevé",
                "description": "Zone portuaire avec risque d'érosion élevé",
                "latitude": -4.7850,
                "longitude": 11.8700,
                "rayon_km": 1.5,
                "niveau_risque": "élevé",
                "type_risque": "Érosion portuaire"
            },
            {
                "nom_zone": "Zone Sud - Surveillance",
                "description": "Zone nécessitant une surveillance renforcée",
                "latitude": -4.7900,
                "longitude": 11.8500,
                "rayon_km": 1.0,
                "niveau_risque": "modéré",
                "type_risque": "Érosion côtière modérée"
            }
        ]
        
        # Insérer les alertes
        print("📝 Insertion des alertes de test...")
        for alerte in alertes_test:
            cur.execute("""
                INSERT INTO alertes (titre, description, niveau_urgence, latitude, longitude, zone, source, donnees_meteo, donnees_marines, date_creation, statut)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """, (
                alerte["titre"],
                alerte["description"],
                alerte["niveau_urgence"],
                alerte["latitude"],
                alerte["longitude"],
                alerte["zone"],
                alerte["source"],
                json.dumps(alerte["donnees_meteo"]),
                json.dumps(alerte["donnees_marines"]),
                datetime.now(),
                "active"
            ))
        
        # Insérer les zones dangereuses
        print("📍 Insertion des zones dangereuses de test...")
        for zone in zones_test:
            cur.execute("""
                INSERT INTO zones_dangereuses (nom_zone, description, latitude, longitude, rayon_km, niveau_risque, type_risque, date_creation, actif)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
            """, (
                zone["nom_zone"],
                zone["description"],
                zone["latitude"],
                zone["longitude"],
                zone["rayon_km"],
                zone["niveau_risque"],
                zone["type_risque"],
                datetime.now(),
                True
            ))
        
        conn.commit()
        print("✅ Données de test insérées avec succès!")
        
        # Vérifier les données insérées
        cur.execute("SELECT COUNT(*) FROM alertes")
        alertes_count = cur.fetchone()[0]
        
        cur.execute("SELECT COUNT(*) FROM zones_dangereuses")
        zones_count = cur.fetchone()[0]
        
        print(f"📊 Résumé:")
        print(f"   - Alertes: {alertes_count}")
        print(f"   - Zones dangereuses: {zones_count}")
        
        cur.close()
        conn.close()
        
    except Exception as e:
        print(f"❌ Erreur lors de l'insertion: {e}")
        if 'conn' in locals():
            conn.rollback()
            conn.close()

def clear_test_data():
    """Supprimer les données de test"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        print("🗑️ Suppression des données de test...")
        
        cur.execute("DELETE FROM alertes WHERE source IN ('Système de surveillance IoT', 'Capteurs Arduino', 'Station météo')")
        cur.execute("DELETE FROM zones_dangereuses WHERE nom_zone LIKE '%Test%' OR nom_zone LIKE '%Zone Critique%'")
        
        conn.commit()
        print("✅ Données de test supprimées!")
        
        cur.close()
        conn.close()
        
    except Exception as e:
        print(f"❌ Erreur lors de la suppression: {e}")

if __name__ == "__main__":
    print("=" * 60)
    print("🧪 SCRIPT D'INSERTION DE DONNÉES DE TEST")
    print("=" * 60)
    
    choice = input("Que voulez-vous faire?\n1. Insérer des données de test\n2. Supprimer les données de test\n3. Quitter\nChoix (1-3): ")
    
    if choice == "1":
        insert_test_data()
    elif choice == "2":
        clear_test_data()
    elif choice == "3":
        print("Au revoir!")
    else:
        print("Choix invalide!")
    
    print("=" * 60)
