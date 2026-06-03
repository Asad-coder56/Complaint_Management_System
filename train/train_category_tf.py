"""
SCSM  Category Classifier  —  TensorFlow / Keras (BiLSTM)
==========================================================
Architecture:
  TextVectorization → Embedding(64) → Bidirectional LSTM(128)
  → Dropout(0.4) → Dense(64, relu) → Dense(n_classes, softmax)

Usage:
  cd ml_service
  python train/train_category_tf.py

Outputs (saved to app/models/):
  category_model_tf/      TF SavedModel
  vocab_category.pkl      Vocabulary list for the TextVectorization layer
  id2label_tf.pkl         id → label mapping
  label2id_tf.pkl         label → id mapping
  metrics_tf.pkl          Accuracy / loss metrics dict
  category_accuracy.png   Training history plot
"""

import os, sys, time
import numpy as np
import pandas as pd
import joblib
import matplotlib
matplotlib.use('Agg')           # headless – no display needed
import matplotlib.pyplot as plt

# ── TensorFlow ─────────────────────────────────────────────────
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    classification_report
)

print("=" * 65)
print("SCSM  Category Classifier  —  TensorFlow BiLSTM  Training")
print(f"TensorFlow version: {tf.__version__}")
print("=" * 65)

# ── Config ──────────────────────────────────────────────────────
VOCAB_SIZE      = 20_000
SEQ_LENGTH      = 100
EMBEDDING_DIM   = 64
LSTM_UNITS      = 128
DROPOUT_RATE    = 0.4
DENSE_UNITS     = 64
EPOCHS          = 20
BATCH_SIZE      = 64
PATIENCE        = 4          # EarlyStopping patience
TEST_SIZE       = 0.20
RANDOM_STATE    = 42
MIN_ACCURACY    = 0.80

MODELS_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    'app', 'models'
)
os.makedirs(MODELS_DIR, exist_ok=True)

# ── 1. Load data ─────────────────────────────────────────────────
print("\n[1/7] Loading data …")
df = pd.read_csv('data/complaints.csv')
print(f"  Loaded {len(df):,} samples across {df['category'].nunique()} categories")

labels  = sorted(df['category'].unique())
label2id = {l: i for i, l in enumerate(labels)}
id2label = {i: l for l, i in label2id.items()}
n_classes = len(labels)

df['label'] = df['category'].map(label2id)
X = df['text'].astype(str).tolist()
y = df['label'].values

print(f"  Classes ({n_classes}): {labels}")

# ── 2. Train / test split ────────────────────────────────────────
print("\n[2/7] Splitting dataset …")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=TEST_SIZE, random_state=RANDOM_STATE, stratify=y
)
print(f"  Train: {len(X_train):,}  |  Test: {len(X_test):,}")

X_train_tf = tf.constant(X_train)
X_test_tf  = tf.constant(X_test)
y_train_tf = tf.constant(y_train, dtype=tf.int32)
y_test_tf  = tf.constant(y_test,  dtype=tf.int32)

# ── 3. TextVectorization layer ───────────────────────────────────
print("\n[3/7] Building TextVectorization layer …")
vectorize_layer = layers.TextVectorization(
    max_tokens    = VOCAB_SIZE,
    output_mode   = 'int',
    output_sequence_length = SEQ_LENGTH,
    standardize   = 'lower_and_strip_punctuation',
    split         = 'whitespace',
)
vectorize_layer.adapt(X_train_tf)
vocab = vectorize_layer.get_vocabulary()
print(f"  Vocabulary size: {len(vocab):,} tokens")

# ── 4. Build model ───────────────────────────────────────────────
print("\n[4/7] Building BiLSTM model …")

inputs = keras.Input(shape=(1,), dtype=tf.string, name='text_input')
x = vectorize_layer(inputs)
x = layers.Embedding(
        input_dim   = len(vocab) + 1,
        output_dim  = EMBEDDING_DIM,
        mask_zero   = True,
        name        = 'embedding'
    )(x)
x = layers.Bidirectional(
        layers.LSTM(LSTM_UNITS, return_sequences=False),
        name='bilstm'
    )(x)
x = layers.Dropout(DROPOUT_RATE, name='dropout')(x)
x = layers.Dense(DENSE_UNITS, activation='relu', name='dense')(x)
outputs = layers.Dense(n_classes, activation='softmax', name='output')(x)

model = keras.Model(inputs=inputs, outputs=outputs, name='category_bilstm')

model.compile(
    optimizer = keras.optimizers.Adam(learning_rate=1e-3),
    loss      = 'sparse_categorical_crossentropy',
    metrics   = ['accuracy']
)
model.summary()

# ── 5. Train ─────────────────────────────────────────────────────
print("\n[5/7] Training …")
callbacks = [
    keras.callbacks.EarlyStopping(
        monitor   = 'val_accuracy',
        patience  = PATIENCE,
        restore_best_weights = True,
        verbose   = 1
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
    callbacks        = callbacks,
    verbose          = 1
)
elapsed = time.time() - t0
print(f"\n  Training complete in {elapsed:.1f}s")

# ── 6. Evaluate ──────────────────────────────────────────────────
print("\n[6/7] Evaluating on held-out test set …")
y_pred_proba = model.predict(X_test_tf, batch_size=BATCH_SIZE, verbose=0)
y_pred = np.argmax(y_pred_proba, axis=1)

acc       = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred, average='weighted', zero_division=0)
recall    = recall_score(y_test, y_pred, average='weighted', zero_division=0)
f1        = f1_score(y_test, y_pred, average='weighted', zero_division=0)

print("\n" + "=" * 65)
print("EVALUATION RESULTS (test set)")
print("=" * 65)
print(f"  Accuracy  : {acc:.4f}  ({acc*100:.2f}%)")
print(f"  Precision : {precision:.4f}")
print(f"  Recall    : {recall:.4f}")
print(f"  F1-Score  : {f1:.4f}")
print()
print(classification_report(y_test, y_pred, target_names=labels))

assert acc >= MIN_ACCURACY, (
    f"Accuracy {acc:.4f} < {MIN_ACCURACY}.  "
    "Try increasing EPOCHS or VOCAB_SIZE."
)
print(f"  [OK]  Target met: accuracy {acc:.4f} >= {MIN_ACCURACY}")

# ── 7. Save ──────────────────────────────────────────────────────
print("\n[7/7] Saving artifacts …")

# 7a. TF SavedModel
save_path = os.path.join(MODELS_DIR, 'category_model_tf.keras')
model.save(save_path)
print(f"  Saved model  -> {save_path}")

# 7b. Vocabulary (needed to rebuild vectorizer if required)
vocab_path = os.path.join(MODELS_DIR, 'vocab_category.pkl')
joblib.dump(vocab, vocab_path)
print(f"  Saved vocab  -> {vocab_path}")

# 7c. Label mappings
joblib.dump(label2id, os.path.join(MODELS_DIR, 'label2id_tf.pkl'))
joblib.dump(id2label, os.path.join(MODELS_DIR, 'id2label_tf.pkl'))
print(f"  Saved label maps")

# 7d. Metrics dict (read by /category/metrics endpoint)
metrics = {
    'model'     : 'TensorFlow BiLSTM',
    'accuracy'  : round(acc, 4),
    'precision' : round(precision, 4),
    'recall'    : round(recall, 4),
    'f1'        : round(f1, 4),
    'n_classes' : n_classes,
    'labels'    : labels,
    'epochs_run': len(history.history['accuracy']),
    'train_time': round(elapsed, 1),
}
joblib.dump(metrics, os.path.join(MODELS_DIR, 'metrics_tf.pkl'))
print(f"  Saved metrics")

# 7e. Training history plot
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4))
ax1.plot(history.history['accuracy'],     label='Train')
ax1.plot(history.history['val_accuracy'], label='Validation')
ax1.set_title('Category Model — Accuracy')
ax1.set_xlabel('Epoch')
ax1.set_ylabel('Accuracy')
ax1.legend()
ax1.grid(True, alpha=0.3)

ax2.plot(history.history['loss'],     label='Train')
ax2.plot(history.history['val_loss'], label='Validation')
ax2.set_title('Category Model — Loss')
ax2.set_xlabel('Epoch')
ax2.set_ylabel('Loss')
ax2.legend()
ax2.grid(True, alpha=0.3)

plt.suptitle(f'TF BiLSTM Category Classifier  |  Test Accuracy: {acc*100:.2f}%', fontsize=13, fontweight='bold')
plt.tight_layout()
plot_path = os.path.join(MODELS_DIR, 'category_accuracy.png')
plt.savefig(plot_path, dpi=120, bbox_inches='tight')
print(f"  Saved plot   -> {plot_path}")

print("\n" + "=" * 65)
print("✅  DONE  —  TensorFlow Category Model trained & saved!")
print("=" * 65)
