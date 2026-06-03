import numpy as np
import re
from sklearn.base import BaseEstimator, TransformerMixin

class TextFeatureExtractor(BaseEstimator, TransformerMixin):
    def fit(self, x, y=None):
        return self
    def transform(self, texts):
        features = []
        for text in texts:
            length = len(text)
            # Avoid division by zero
            caps = sum(1 for c in text if c.isupper()) / (length + 1)
            exclaims = text.count('!')
            # Simple URL regex
            urls = len(re.findall(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', text))
            features.append([length, caps, exclaims, urls])
        return np.array(features)
