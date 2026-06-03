import os

BASE_DIR    = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR  = os.path.join(BASE_DIR, 'app', 'models')

# TensorFlow SavedModel directories
TF_CATEGORY_MODEL_DIR = os.path.join(MODELS_DIR, 'category_model_tf.keras')
TF_FAKE_MODEL_DIR     = os.path.join(MODELS_DIR, 'fake_model_tf.keras')

# Vocabulary files for TextVectorization layer reconstruction
VOCAB_CATEGORY_PATH = os.path.join(MODELS_DIR, 'vocab_category.pkl')
VOCAB_FAKE_PATH     = os.path.join(MODELS_DIR, 'vocab_fake.pkl')