import pandas as pd
import numpy as np
from sentence_transformers import SentenceTransformer
import faiss
import joblib
import os

df = pd.read_csv('data/complaints.csv')
texts = df['text'].tolist()

# Use a smaller, faster model
model = SentenceTransformer('all-MiniLM-L6-v2')
embeddings = model.encode(texts, show_progress_bar=True)

dimension = embeddings.shape[1]
index = faiss.IndexFlatIP(dimension)
faiss.normalize_L2(embeddings)
index.add(embeddings)

os.makedirs('app/models', exist_ok=True)
faiss.write_index(index, 'app/models/duplicate.index')
joblib.dump(texts, 'app/models/duplicate_texts.pkl')
model.save('app/models/embedding_model')
# Note: We still keep a dummy pkl for backwards compatibility if needed, 
# but the router now loads directly via name.
joblib.dump("all-MiniLM-L6-v2", 'app/models/embedding_model.pkl')
print("Duplicate detection index saved to app/models/duplicate.index")