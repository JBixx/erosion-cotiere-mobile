#!/usr/bin/env python3
"""
Simple database setup script for the Erosion Cotiere Mobile app
"""
import os
import psycopg2
from dotenv import load_dotenv

# Load environment variables
load_dotenv("config.env")

def create_database():
    """Create the database if it doesn't exist"""
    try:
        # Connect to PostgreSQL server (not to a specific database)
        conn = psycopg2.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            port=os.getenv('DB_PORT', '5432'),
            user=os.getenv('DB_USER', 'postgres'),
            password=os.getenv('DB_PASSWORD', 'password')
        )
        conn.autocommit = True
        cur = conn.cursor()
        
        # Check if database exists
        cur.execute("SELECT 1 FROM pg_database WHERE datname = %s", (os.getenv('DB_NAME', 'erosion_cotiere_db'),))
        exists = cur.fetchone()
        
        if not exists:
            # Create database
            cur.execute(f"CREATE DATABASE {os.getenv('DB_NAME', 'erosion_cotiere_db')}")
            print(f"Database {os.getenv('DB_NAME', 'erosion_cotiere_db')} created successfully!")
        else:
            print(f"Database {os.getenv('DB_NAME', 'erosion_cotiere_db')} already exists!")
            
        cur.close()
        conn.close()
        
    except Exception as e:
        print(f"Error creating database: {e}")

def create_tables():
    """Create tables using the schema.sql file"""
    try:
        conn = psycopg2.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            port=os.getenv('DB_PORT', '5432'),
            database=os.getenv('DB_NAME', 'erosion_cotiere_db'),
            user=os.getenv('DB_USER', 'postgres'),
            password=os.getenv('DB_PASSWORD', 'password')
        )
        cur = conn.cursor()
        
        # Read and execute schema.sql
        with open('schema.sql', 'r') as f:
            schema_sql = f.read()
            cur.execute(schema_sql)
        
        conn.commit()
        cur.close()
        conn.close()
        print("Tables created successfully!")
        
    except Exception as e:
        print(f"Error creating tables: {e}")

if __name__ == "__main__":
    print("Setting up database...")
    create_database()
    create_tables()
    print("Database setup complete!")
