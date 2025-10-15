from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import requests

router = APIRouter()

OLLAMA_API_URL = "http://localhost:11434/api/generate"
OLLAMA_MODEL = "llama3.2:3b"  # léger et optimisé pour la vitesse

class ChatRequest(BaseModel):
    prompt: str

@router.post("/chat")
def chat_with_ai(request: ChatRequest):
    try:
        payload = {
            "model": OLLAMA_MODEL,
            "prompt": request.prompt,
            "stream": False
        }
        response = requests.post(OLLAMA_API_URL, json=payload)

        if response.status_code != 200:
            raise HTTPException(status_code=500, detail=f"Ollama error: {response.text}")

        data = response.json()
        return {"response": data.get("response", "").strip()}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
