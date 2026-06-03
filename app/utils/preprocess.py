import re

def clean_text(text):
    """Basic text cleaning."""
    text = text.lower()
    text = re.sub(r'[^a-zA-Z0-9\s]', '', text)
    return text.strip()