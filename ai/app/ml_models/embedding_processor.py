# ai/app/ml_models/embedding_processor.py

from transformers import AutoTokenizer, AutoModel
from app.core.config import EMBEDDING_MODEL_NAME
from typing import Optional, Any
import numpy as np
import torch
import joblib
import os
import logging

logger = logging.getLogger(__name__)

class EmbeddingProcessor:
    def __init__(self, model_name: str = EMBEDDING_MODEL_NAME, models_dir: str = "app/ml_models/saved"):
        self.model_name: str = model_name
        self.device: torch.device = torch.device("cpu")
        self.tokenizer: Optional[AutoTokenizer] = None
        self.model: Optional[AutoModel] = None
        self.pca: Optional[Any] = None
        self.scaler: Optional[Any] = None
        self.max_norm: Optional[float] = None
        self.is_initialized: bool = False
        self.models_dir: str = models_dir

    def initialize(self):
        """모델 초기화 및 저장된 PCA/Scaler/MaxNorm 로딩"""
        if self.is_initialized:
            logger.info("Model already initialized.")
            return

        self._initialize_model()
        self._load_saved_models()
        self.is_initialized = True

    def _initialize_model(self):
        """임베딩 모델 로딩"""
        try:
            logger.info("Loading embedding model...")
            self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
            self.model = AutoModel.from_pretrained(self.model_name).to(self.device)
            logger.info("Embedding model loaded successfully.")
        except Exception as e:
            logger.error(f"Failed to load embedding model: {e}")
            raise RuntimeError(f"임베딩 모델 로딩 중 오류 발생: {e}")

    def _load_saved_models(self):
        """PCA 로딩"""
        try:
            pca_path = os.path.join(self.models_dir, "pca256.pkl")

            if os.path.exists(pca_path):
                self.pca = joblib.load(pca_path)
                logger.info("PCA loaded successfully.")

        except Exception as e:
            logger.error(f"Failed to load saved models: {e}")
            raise RuntimeError(f"저장된 모델 로딩 중 오류 발생: {e}")

    def _get_raw_embedding(self, text: str) -> np.ndarray:
        """단일 텍스트에서 임베딩 추출"""
        if self.tokenizer is None or self.model is None:
            raise ValueError("임베딩 모델이 초기화되지 않았습니다.")

        inputs = self.tokenizer([text], padding=True, truncation=True, return_tensors="pt", max_length=512)
        inputs = {k: v.to(self.device) for k, v in inputs.items()}

        with torch.no_grad():
            outputs = self.model(**inputs)
            embedding = outputs.last_hidden_state.mean(dim=1)  # mean pooling

        return embedding.cpu().numpy()[0]

    def embedding(self, text: str) -> np.ndarray:
        """단일 텍스트 전체 처리: 임베딩 -> PCA"""
        raw = self._get_raw_embedding(text)
        scaled = self.pca.transform(raw.reshape(1, -1))
        result = scaled[0] / np.linalg.norm(scaled[0])
        return result

embedding_processor = EmbeddingProcessor()