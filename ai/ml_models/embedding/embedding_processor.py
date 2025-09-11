# ai/ml_models/embedding/embedding_processor.py

import numpy as np
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
from transformers import AutoTokenizer, AutoModel
import torch
import asyncio

class EmbeddingProcessor:
    def __init__(self, model_name: str = "intfloat/multilingual-e5-small"):
        self.model_name = model_name
        self.tokenizer = None
        self.model = None
        self.pca = None
        self.scaler = None

embedding_processor = EmbeddingProcessor()