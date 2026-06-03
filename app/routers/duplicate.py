from fastapi import APIRouter
from pydantic import BaseModel
import faiss
import numpy as np
import joblib
import os
from app.config import MODELS_DIR

router = APIRouter()

# Load models at startup
index = faiss.read_index(os.path.join(MODELS_DIR, 'duplicate.index'))
texts = joblib.load(os.path.join(MODELS_DIR, 'duplicate_texts.pkl'))
from sentence_transformers import SentenceTransformer
embedding_model = SentenceTransformer('all-MiniLM-L6-v2')


class DuplicateRequest(BaseModel):
    text: str
    top_k: int = 5

class DuplicateItem(BaseModel):
    text: str
    similarity: float

class DuplicateResponse(BaseModel):
    similar: list[DuplicateItem]

@router.post("/find", response_model=DuplicateResponse)
def find_duplicates(req: DuplicateRequest):
    # Compute embedding for input
    emb = embedding_model.encode([req.text])
    faiss.normalize_L2(emb)
    distances, indices = index.search(emb, req.top_k)
    results = []
    for dist, idx in zip(distances[0], indices[0]):
        if idx < len(texts):
            # Convert distance (cosine similarity) to percentage
            sim = float(dist) * 100
            results.append(DuplicateItem(text=texts[idx], similarity=round(sim, 2)))
    return DuplicateResponse(similar=results)

class AddRequest(BaseModel):
    text: str

@router.post("/add")
def add_duplicate(req: AddRequest):
    global texts, index
    emb = embedding_model.encode([req.text])
    faiss.normalize_L2(emb)
    index.add(emb)
    texts.append(req.text)
    
    # Save the updated index and texts
    faiss.write_index(index, os.path.join(MODELS_DIR, 'duplicate.index'))
    joblib.dump(texts, os.path.join(MODELS_DIR, 'duplicate_texts.pkl'))
    
    return {"message": "Added successfully", "total_items": len(texts)}
