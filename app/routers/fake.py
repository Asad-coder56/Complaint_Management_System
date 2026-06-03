"""
Fake Complaint Detection Router — TensorFlow Dense NN
Endpoint: POST /fake/detect
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import numpy as np
import joblib
import os
import tensorflow as tf
from app.config import TF_FAKE_MODEL_DIR

router = APIRouter()

# ── Load TF model at startup ─────────────────────────────────────
_model = None

def _load():
    global _model

    if not os.path.exists(TF_FAKE_MODEL_DIR):
        raise FileNotFoundError(
            f"TF model not found at '{TF_FAKE_MODEL_DIR}'.\n"
            "Run:  python train/train_fake_tf.py"
        )

    _model = tf.keras.models.load_model(TF_FAKE_MODEL_DIR)
    print("[fake] TF Dense NN loaded — binary classifier (real=0 / fake=1)")

_load()


# ── Schemas ──────────────────────────────────────────────────────
class FakeRequest(BaseModel):
    text: str

class FakeResponse(BaseModel):
    risk:  str    # low / medium / high
    score: float  # probability of being fake (0–100)


# ── Route ────────────────────────────────────────────────────────
@router.post("/detect", response_model=FakeResponse)
def detect_fake(req: FakeRequest):
    if _model is None:
        raise HTTPException(status_code=503, detail="TF model not loaded")

    text = req.text.strip()

    # Model expects shape (batch, 1) string tensor
    input_tensor = tf.constant([[text]])                          # (1, 1)
    proba = float(_model.predict(input_tensor, verbose=0)[0][0]) # sigmoid output

    score = round(proba * 100, 2)

    if score < 30:
        risk = "low"
    elif score < 60:
        risk = "medium"
    else:
        risk = "high"

    return FakeResponse(risk=risk, score=score)