"""
SCSM  Fake Complaint Detector  —  TensorFlow / Keras (Dense NN)
================================================================
Architecture:
  TextVectorization → Embedding(32) → GlobalAveragePooling1D
  → Dense(64, relu) → Dropout(0.3) → Dense(1, sigmoid)

Binary classification:
  0 = Real complaint
  1 = Fake / spam complaint

Usage:
  cd ml_service
  python train/train_fake_tf.py

Outputs (saved to app/models/):
  fake_model_tf/      TF SavedModel
  vocab_fake.pkl      Vocabulary list for the TextVectorization layer
  metrics_fake_tf.pkl Accuracy / loss metrics dict
  fake_accuracy.png   Training history plot
"""

import os, sys, time
import numpy as np
import pandas as pd
import joblib
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import re

import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    classification_report, confusion_matrix
)
from faker import Faker

print("=" * 65)
print("SCSM  Fake Complaint Detector  —  TensorFlow Dense NN  Training")
print(f"TensorFlow version: {tf.__version__}")
print("=" * 65)

# ── Config ──────────────────────────────────────────────────────
VOCAB_SIZE    = 10_000
SEQ_LENGTH    = 80
EMBEDDING_DIM = 32
DENSE_UNITS   = 64
DROPOUT_RATE  = 0.3
EPOCHS        = 15
BATCH_SIZE    = 64
PATIENCE      = 3
TEST_SIZE     = 0.20
RANDOM_STATE  = 42
MIN_ACCURACY  = 0.85

MODELS_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    'app', 'models'
)
os.makedirs(MODELS_DIR, exist_ok=True)

# ── 1. Build dataset ─────────────────────────────────────────────
print("\n[1/7] Building dataset …")

fake_gen  = Faker()
df_real   = pd.read_csv('data/complaints.csv')
real_texts = df_real['text'].astype(str).tolist()

# Generate fake / spam samples (varied patterns)
fake_texts = []
np.random.seed(RANDOM_STATE)
for _ in range(len(real_texts) // 4):
    fake_texts.append(fake_gen.sentence())                                    # generic sentence
    fake_texts.append("A" * int(np.random.randint(10, 50)))                  # gibberish
    fake_texts.append(
        fake_gen.text().upper() + "!!! BUY NOW http://spam.com"
    )                                                                         # CAPS + URL
    fake_texts.append("test")                                                 # too short
    fake_texts.append("!!!!!!!!!!!!!!!!!!!!!!!!!!!")                          # only symbols
    fake_texts.append(
        "FREE MONEY " * 10 + "http://win.com"
    )                                                                         # repetitive spam

X = real_texts + fake_texts
y = [0] * len(real_texts) + [1] * len(fake_texts)

print(f"  Real samples : {len(real_texts):,}")
print(f"  Fake samples : {len(fake_texts):,}")
print(f"  Total        : {len(X):,}")

# ── 2. Train / test split ────────────────────────────────────────
print("\n[2/7] Splitting dataset …")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=TEST_SIZE, random_state=RANDOM_STATE, stratify=y
)
print(f"  Train: {len(X_train):,}  |  Test: {len(X_test):,}")

X_train_tf = tf.constant(X_train)
X_test_tf  = tf.constant(X_test)
y_train_tf = tf.constant(y_train, dtype=tf.float32)
y_test_tf  = tf.constant(y_test,  dtype=tf.float32)

# ── 3. TextVectorization layer ───────────────────────────────────
print("\n[3/7] Building TextVectorization layer …")
vectorize_layer = layers.TextVectorization(
    max_tokens             = VOCAB_SIZE,
    output_mode            = 'int',
    output_sequence_length = SEQ_LENGTH,
    standardize            = 'lower_and_strip_punctuation',
    split                  = 'whitespace',
)
vectorize_layer.adapt(X_train_tf)
vocab = vectorize_layer.get_vocabulary()
print(f"  Vocabulary size: {len(vocab):,} tokens")

# ── 4. Build model ───────────────────────────────────────────────
print("\n[4/7] Building Dense NN model …")

inputs  = keras.Input(shape=(1,), dtype=tf.string, name='text_input')
x       = vectorize_layer(inputs)
x       = layers.Embedding(
              input_dim  = len(vocab) + 1,
              output_dim = EMBEDDING_DIM,
              mask_zero  = True,
              name       = 'embedding'
          )(x)
x       = layers.GlobalMaxPooling1D(name='pooling')(x)
x       = layers.Dense(DENSE_UNITS, activation='relu', name='dense1')(x)
x       = layers.Dropout(DROPOUT_RATE, name='dropout')(x)
outputs = layers.Dense(1, activation='sigmoid', name='output')(x)

model = keras.Model(inputs=inputs, outputs=outputs, name='fake_dense_nn')

model.compile(
    optimizer = keras.optimizers.Adam(learning_rate=5e-4),
    loss      = 'binary_crossentropy',
    metrics   = ['accuracy']
)
model.summary()

# Calculate class weights to handle any imbalance
from sklearn.utils.class_weight import compute_class_weight
cw = compute_class_weight('balanced', classes=np.unique(y_train), y=y_train)
class_weights = {0: cw[0], 1: cw[1]}

# ── 5. Train ─────────────────────────────────────────────────────
print("\n[5/7] Training …")
callbacks = [
    keras.callbacks.EarlyStopping(
        monitor              = 'val_accuracy',
        patience             = PATIENCE,
        restore_best_weights = True,
        verbose              = 1
    ),
    keras.callbacks.ReduceLROnPlateau(
        monitor  = 'val_loss',
        factor   = 0.5,
        patience = 2,
        min_lr   = 1e-6,
        verbose  = 1
    )
]

t0 = time.time()
history = model.fit(
    X_train_tf, y_train_tf,
    validation_split = 0.15,
    epochs           = EPOCHS,
    batch_size       = BATCH_SIZE,
    class_weight     = class_weights,
    callbacks        = callbacks,
    verbose          = 1
)
elapsed = time.time() - t0
print(f"\n  Training complete in {elapsed:.1f}s")

# ── 6. Evaluate ──────────────────────────────────────────────────
print("\n[6/7] Evaluating on held-out test set …")
y_pred_proba = model.predict(X_test_tf, batch_size=BATCH_SIZE, verbose=0).flatten()
y_pred       = (y_pred_proba >= 0.5).astype(int)

acc       = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred, zero_division=0)
recall    = recall_score(y_test, y_pred, zero_division=0)
f1        = f1_score(y_test, y_pred, zero_division=0)

print("\n" + "=" * 65)
print("EVALUATION RESULTS (test set)")
print("=" * 65)
print(f"  Accuracy  : {acc:.4f}  ({acc*100:.2f}%)")
print(f"  Precision : {precision:.4f}")
print(f"  Recall    : {recall:.4f}")
print(f"  F1-Score  : {f1:.4f}")
print()
print(classification_report(y_test, y_pred, target_names=['Real', 'Fake']))
print("Confusion Matrix:")
print(confusion_matrix(y_test, y_pred))

assert acc >= MIN_ACCURACY, (
    f"Accuracy {acc:.4f} < {MIN_ACCURACY}. "
    "Try increasing EPOCHS or DENSE_UNITS."
)
print(f"  [OK]  Target met: accuracy {acc:.4f} >= {MIN_ACCURACY}")

# ── 7. Save ──────────────────────────────────────────────────────
print("\n[7/7] Saving artifacts …")

# 7a. TF SavedModel
save_path = os.path.join(MODELS_DIR, 'fake_model_tf.keras')
model.save(save_path)
print(f"  Saved model  -> {save_path}")

# 7b. Vocabulary
vocab_path = os.path.join(MODELS_DIR, 'vocab_fake.pkl')
joblib.dump(vocab, vocab_path)
print(f"  Saved vocab  -> {vocab_path}")

# 7c. Metrics dict
metrics = {
    'model'     : 'TensorFlow Dense NN',
    'accuracy'  : round(acc, 4),
    'precision' : round(precision, 4),
    'recall'    : round(recall, 4),
    'f1'        : round(f1, 4),
    'epochs_run': len(history.history['accuracy']),
    'train_time': round(elapsed, 1),
}
joblib.dump(metrics, os.path.join(MODELS_DIR, 'metrics_fake_tf.pkl'))
print(f"  Saved metrics")

# 7d. Training history plot
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4))
ax1.plot(history.history['accuracy'],     label='Train')
ax1.plot(history.history['val_accuracy'], label='Validation')
ax1.set_title('Fake Detector — Accuracy')
ax1.set_xlabel('Epoch')
ax1.set_ylabel('Accuracy')
ax1.legend()
ax1.grid(True, alpha=0.3)

ax2.plot(history.history['loss'],     label='Train')
ax2.plot(history.history['val_loss'], label='Validation')
ax2.set_title('Fake Detector — Loss')
ax2.set_xlabel('Epoch')
ax2.set_ylabel('Loss')
ax2.legend()
ax2.grid(True, alpha=0.3)

plt.suptitle(f'TF Dense NN Fake Detector  |  Test Accuracy: {acc*100:.2f}%', fontsize=13, fontweight='bold')
plt.tight_layout()
plot_path = os.path.join(MODELS_DIR, 'fake_accuracy.png')
plt.savefig(plot_path, dpi=120, bbox_inches='tight')
print(f"  Saved plot   -> {plot_path}")

print("\n" + "=" * 65)
print("[OK]  DONE  —  TensorFlow Fake Detector trained & saved!")
print("=" * 65)
