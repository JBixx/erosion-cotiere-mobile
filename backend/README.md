# Erosion Cotiere Mobile - Backend Setup

## Prerequisites
- Python 3.8+
- PostgreSQL
- pip (Python package manager)

## Quick Setup

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Database
Edit `config.env` file with your PostgreSQL credentials:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=erosion_cotiere_db
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
```

### 3. Setup Database
```bash
python setup_db.py
```

### 4. Start Backend Server
```bash
python start_server.py
```

The server will start on `http://localhost:8000`

## API Endpoints

- `POST /signup` - User registration
- `POST /login` - User login
- `GET /` - Health check

## Troubleshooting

### Network Error
If you get "Network Error" in the mobile app:
1. Make sure PostgreSQL is running
2. Make sure the backend server is running on port 8000
3. Check that the database was created successfully
4. For device testing, change the IP address in the mobile app from `localhost` to your computer's IP address

### Database Connection Error
1. Verify PostgreSQL is running: `pg_ctl status`
2. Check your credentials in `config.env`
3. Make sure the database exists: `psql -l`

### Port Already in Use
If port 8000 is busy, change the PORT in `config.env` and restart the server.
