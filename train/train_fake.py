import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline, FeatureUnion
from sklearn.base import BaseEstimator, TransformerMixin
import joblib
import os
import re
from faker import Faker

fake = Faker()

# Load real complaints
df_real = pd.read_csv('data/complaints.csv')
real_texts = df_real['text'].tolist()

# Generate more realistic fake texts (spam, nonsense, very short, ALL CAPS)
fake_texts = []
for _ in range(len(real_texts) // 4):
    fake_texts.append(fake.sentence()) # Normal fake sentence
    fake_texts.append("A" * np.random.randint(10, 50)) # Gibberish characters
    fake_texts.append(fake.text().upper() + "!!! BUY NOW http://spam.com") # Spam/Caps
    fake_texts.append("test") # Too short

X = real_texts + fake_texts
y = [0]*len(real_texts) + [1]*len(fake_texts)

import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from app.utils.ml_utils import TextFeatureExtractor

model = Pipeline([
    ('features', FeatureUnion([
        ('tfidf', TfidfVectorizer(max_features=10000, ngram_range=(1,2))),
        ('text_stats', TextFeatureExtractor())
    ])),
    ('clf', RandomForestClassifier(n_estimators=100, max_depth=20, random_state=42))
])

model.fit(X, y)

os.makedirs('app/models', exist_ok=True)
joblib.dump(model, 'app/models/fake_model.pkl')
print("Fake detection model saved")