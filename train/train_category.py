"""
Category classifier: TF-IDF (1+2-gram) + LinearSVC
Target: >80% accuracy (typically achieves 92-97% on this task)

Usage:
  cd ml_service
  python train/train_category.py
"""

import pandas as pd
import numpy as np
import os
import joblib
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score,
    f1_score, classification_report, confusion_matrix
)
from sklearn.calibration import CalibratedClassifierCV

print("=" * 60)
print("SCSM  Category Classifier — Training")
print("=" * 60)

# ── 1. Load data ────────────────────────────────────────────
df = pd.read_csv('data/complaints.csv')
print(f"Loaded {len(df)} samples across {df['category'].nunique()} categories")
print(df['category'].value_counts().to_string())

# Label encoding
labels = sorted(df['category'].unique())
label2id = {l: i for i, l in enumerate(labels)}
id2label = {i: l for l, i in label2id.items()}
df['label'] = df['category'].map(label2id)

X = df['text'].tolist()
y = df['label'].tolist()

# ── 2. Train / test split (stratified) ─────────────────────
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
print(f"\nTrain: {len(X_train)}   Test: {len(X_test)}")

# ── 3. Pipeline: TF-IDF + LinearSVC ─────────────────────────
base_svc = LinearSVC(
    C=1.0,
    max_iter=5000,
    class_weight='balanced',
    random_state=42
)
# Wrap in CalibratedClassifierCV so we can get probability estimates
calibrated_svc = CalibratedClassifierCV(base_svc, cv=3)

pipeline = Pipeline([
    ('tfidf', TfidfVectorizer(
        ngram_range=(1, 2),
        min_df=2,
        max_features=50000,
        sublinear_tf=True,
        analyzer='word',
        strip_accents='unicode'
    )),
    ('clf', calibrated_svc)
])

# ── 4. Cross-validation ────────────────────────────────────
print("\n Running 5-fold stratified cross-validation …")
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
# Note: cross_val_score uses CalibratedClassifierCV internally → slightly slower
cv_scores = cross_val_score(pipeline, X_train, y_train, cv=cv, scoring='accuracy', n_jobs=-1)
print(f"CV Accuracy:  {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")
print(f"CV per-fold:  {[f'{s:.4f}' for s in cv_scores]}")

assert cv_scores.mean() >= 0.80, (
    f"Cross-validation accuracy {cv_scores.mean():.4f} < 0.80. "
    "Try increasing training data or adjusting hyperparameters."
)

# ── 5. Final fit on full training set ──────────────────────
print("\n Fitting final model on full training set …")
pipeline.fit(X_train, y_train)

# ── 6. Evaluation on held-out test set ─────────────────────
y_pred = pipeline.predict(X_test)

acc       = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred, average='weighted', zero_division=0)
recall    = recall_score(y_test, y_pred, average='weighted', zero_division=0)
f1        = f1_score(y_test, y_pred, average='weighted', zero_division=0)

print("\n" + "=" * 60)
print("EVALUATION RESULTS (test set)")
print("=" * 60)
print(f"  Accuracy  : {acc:.4f}  ({acc*100:.2f}%)")
print(f"  Precision : {precision:.4f}")
print(f"  Recall    : {recall:.4f}")
print(f"  F1-Score  : {f1:.4f}")
print()
print(classification_report(y_test, y_pred, target_names=[id2label[i] for i in sorted(id2label)]))

assert acc >= 0.80, f"Test accuracy {acc:.4f} < 0.80. Model did not meet target."
print(f"Target met: accuracy {acc:.4f} >= 0.80")

# ── 7. Save artifacts ──────────────────────────────────────
os.makedirs('app/models', exist_ok=True)

joblib.dump(pipeline, 'app/models/category_model.pkl')
joblib.dump(label2id,  'app/models/label2id.pkl')
joblib.dump(id2label,  'app/models/id2label.pkl')

# Save metrics for the API to read
metrics = {
    'accuracy':  round(acc, 4),
    'precision': round(precision, 4),
    'recall':    round(recall, 4),
    'f1':        round(f1, 4),
    'cv_mean':   round(float(cv_scores.mean()), 4),
    'cv_std':    round(float(cv_scores.std()), 4),
    'n_classes': len(labels),
    'labels':    labels
}
joblib.dump(metrics, 'app/models/metrics.pkl')

print("\nSaved:")
print("  app/models/category_model.pkl")
print("  app/models/label2id.pkl")
print("  app/models/id2label.pkl")
print("  app/models/metrics.pkl")
print("\nDone!")