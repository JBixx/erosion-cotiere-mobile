from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from passlib.context import CryptContext
from dotenv import load_dotenv
from pydantic import BaseModel, EmailStr
import os
from ai_chat import router as ai_chat_router

# Load environment variables
load_dotenv("config.env")

# FastAPI app
app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database setup
DATABASE_URL = f"postgresql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# User model
class User(Base):
    __tablename__ = "utilisateurs"

    id_utilisateur = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    nom_complet = Column(String)
    mot_de_passe_chiffre = Column(String)

# Pydantic model for signup request
class SignupRequest(BaseModel):
    email: EmailStr
    password: str
    username: str

# Pydantic model for login request
class LoginRequest(BaseModel):
    email: str
    password: str

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Include the AI chat router
app.include_router(ai_chat_router, prefix="/api")

# Routes
@app.post("/signup")
def signup(request: SignupRequest, db: Session = Depends(get_db)):
    if not request.email or not request.password:
        raise HTTPException(status_code=400, detail="Email et mot de passe sont obligatoires.")

    hashed_password = pwd_context.hash(request.password)

    try:
        new_user = User(email=request.email, nom_complet=request.username, mot_de_passe_chiffre=hashed_password)
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        return {"message": "Compte créé avec succès !", "redirect": "/dashboard"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def read_root():
    return {"message": "Bienvenue dans l'API FastAPI !"}

@app.post("/login")
def login(request: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == request.email).first()
    if not user or not pwd_context.verify(request.password, user.mot_de_passe_chiffre):
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect.")

    return {"message": "Connexion réussie", "redirect": "/dashboard", "user": {"email": user.email, "nom_complet": user.nom_complet}}