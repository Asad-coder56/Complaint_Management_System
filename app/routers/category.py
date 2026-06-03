"""
Category Classification Router — TensorFlow BiLSTM
Endpoint: POST /category/predict
Endpoint: GET  /category/metrics
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import numpy as np
import joblib
import os
import tensorflow as tf
from app.config import TF_CATEGORY_MODEL_DIR, MODELS_DIR

router = APIRouter()

# ── Load TF model and label maps at startup ──────────────────────
_model    = None
_id2label = None
_metrics  = None

def _load():
    global _model, _id2label, _metrics

    if not os.path.exists(TF_CATEGORY_MODEL_DIR):
        raise FileNotFoundError(
            f"TF model not found at '{TF_CATEGORY_MODEL_DIR}'.\n"
            "Run:  python train/train_category_tf.py"
        )

    _model    = tf.keras.models.load_model(TF_CATEGORY_MODEL_DIR)
    _id2label = joblib.load(os.path.join(MODELS_DIR, 'id2label_tf.pkl'))

    metrics_path = os.path.join(MODELS_DIR, 'metrics_tf.pkl')
    if os.path.exists(metrics_path):
        _metrics = joblib.load(metrics_path)

    print(f"[category] TF BiLSTM loaded — {len(_id2label)} classes")

_load()


# ── Schemas ──────────────────────────────────────────────────────
class CategoryRequest(BaseModel):
    text: str

class CategoryPrediction(BaseModel):
    category:   str
    confidence: float

class CategoryResponse(BaseModel):
    predictions: list[CategoryPrediction]


# ── Routes ───────────────────────────────────────────────────────
@router.post("/predict", response_model=CategoryResponse)
def predict_category(req: CategoryRequest):
    if _model is None:
        raise HTTPException(status_code=503, detail="TF model not loaded")

    text = req.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    # Model expects shape (batch, 1) string tensor
    input_tensor = tf.constant([[text]])           # shape (1, 1)
    proba = _model.predict(input_tensor, verbose=0)[0]   # shape (n_classes,)

    # Top-3 predictions
    top_indices = np.argsort(proba)[::-1][:3]
    predictions = []
    for idx in top_indices:
        confidence = float(proba[idx]) * 100
        if confidence > 1.0:
            predictions.append(CategoryPrediction(
                category   = _id2label[int(idx)],
                confidence = round(confidence, 2)
            ))

    return CategoryResponse(predictions=predictions)


@router.get("/metrics")
def get_metrics():
    """Return the latest TF training metrics."""
    if _metrics is None:
        return {"message": "No metrics available. Run train_category_tf.py first."}
    return _metrics