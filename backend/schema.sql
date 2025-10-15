-- SQL schema for the database
-- 15/10/2025
-- Erosion Cotiere Mobile

-- Database: erosion_db


CREATE TABLE IF NOT EXISTS utilisateurs (
    id_utilisateur SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    nom_complet VARCHAR(255),
    mot_de_passe_chiffre VARCHAR(255) NOT NULL,
    date_creation TIMESTAMPTZ DEFAULT now(),
    date_derniere_connexion TIMESTAMPTZ,
    actif BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS alertes (
    id_alerte SERIAL PRIMARY KEY,
    titre VARCHAR(255) NOT NULL,
    description TEXT,
    niveau_urgence VARCHAR(20) NOT NULL CHECK (niveau_urgence IN ('élevé', 'critique')),
    latitude NUMERIC(10, 8),
    longitude NUMERIC(11, 8),
    zone VARCHAR(255),
    date_creation TIMESTAMPTZ DEFAULT now(),
    date_mise_a_jour TIMESTAMPTZ DEFAULT now(),
    statut VARCHAR(20) DEFAULT 'active' CHECK (statut IN ('active', 'resolue', 'archivée')),
    source VARCHAR(100),
    donnees_meteo JSONB,
    donnees_marines JSONB
);

CREATE TABLE IF NOT EXISTS zones_dangereuses (
    id_zone SERIAL PRIMARY KEY,
    nom_zone VARCHAR(255) NOT NULL,
    description TEXT,
    latitude NUMERIC(10, 8) NOT NULL,
    longitude NUMERIC(11, 8) NOT NULL,
    rayon_km NUMERIC(8, 2) DEFAULT 1.0,
    niveau_risque VARCHAR(20) NOT NULL CHECK (niveau_risque IN ('faible', 'modéré', 'élevé', 'critique')),
    type_risque VARCHAR(100),
    date_creation TIMESTAMPTZ DEFAULT now(),
    date_mise_a_jour TIMESTAMPTZ DEFAULT now(),
    actif BOOLEAN DEFAULT true
);

CREATE INDEX IF NOT EXISTS idx_utilisateurs_email
    ON utilisateurs (email);

CREATE INDEX IF NOT EXISTS idx_alertes_statut
    ON alertes (statut);

CREATE INDEX IF NOT EXISTS idx_alertes_niveau_urgence
    ON alertes (niveau_urgence);

CREATE INDEX IF NOT EXISTS idx_zones_dangereuses_actif
    ON zones_dangereuses (actif);