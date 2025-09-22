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
        """PCA, Scaler, MaxNorm 로딩"""
        try:
            pca_path = os.path.join(self.models_dir, "pca.pkl")
            scaler_path = os.path.join(self.models_dir, "scaler.pkl")
            max_norm_path = os.path.join(self.models_dir, "max_norm.pkl")

            if os.path.exists(pca_path):
                self.pca = joblib.load(pca_path)
                logger.info("PCA loaded successfully.")
            if os.path.exists(scaler_path):
                self.scaler = joblib.load(scaler_path)
                logger.info("Scaler loaded successfully.")
            if os.path.exists(max_norm_path):
                self.max_norm = joblib.load(max_norm_path)
                logger.info("Max Norm loaded successfully.")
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

    def _apply_pca_and_scaler(self, embedding: np.ndarray) -> np.ndarray:
        """StandardScaler + PCA 적용 (순서 변경)"""
        if self.pca is None or self.scaler is None:
            logger.warning("PCA or Scaler not loaded. Returning raw embedding.")
            return embedding.reshape(1, -1)
        
        scaled = self.scaler.transform(embedding.reshape(1, -1))
        transformed = self.pca.transform(scaled)
        return transformed[0]

    def _apply_max_norm(self, embedding: np.ndarray) -> np.ndarray:
        """Max Norm으로 크기 스케일링"""
        if self.max_norm is None or self.max_norm == 0:
            logger.warning("Max Norm is not defined. Returning raw embedding.")
            return embedding
        return embedding / self.max_norm

    def embedding(self, text: str) -> np.ndarray:
        """단일 텍스트 전체 처리: 임베딩 -> PCA/Scaler -> Max Norm"""
        raw = self._get_raw_embedding(text)
        scaled = self._apply_pca_and_scaler(raw)
        unit_scaled = self._apply_max_norm(scaled)
        return unit_scaled


# 전역 객체
embedding_processor = EmbeddingProcessor()
