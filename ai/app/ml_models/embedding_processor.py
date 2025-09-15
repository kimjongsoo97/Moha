# ai/app/ml_models/embedding_processor.py

from transformers import AutoTokenizer, AutoModel
import numpy as np
import torch
import asyncio
import os
import joblib
import json
import logging
from typing import List, Optional

logger = logging.getLogger(__name__)

class EmbeddingProcessor:
    def __init__(self, model_name: str = "intfloat/multilingual-e5-small"):
        self.model_name = model_name
        self.device = torch.device("cpu")
        self.tokenizer: Optional[AutoTokenizer] = None
        self.model: Optional[AutoModel] = None
        self.pca: Optional[joblib.BaggingRegressor] = None
        self.scaler: Optional[joblib.BaggingRegressor] = None
        self.movie_embeddings: Optional[np.ndarray] = None
        self.movie_metadata: Optional[List[dict]] = None
        self.is_initialized = False

    def initialize(self):
        """애플리케이션 시작 시 호출될 초기화 메서드"""
        if not self.is_initialized:
            self._initialize_model()
            self._load_saved_models()
            self.is_initialized = True
        else:
            logger.info("모델이 이미 초기화되었습니다.")

    def _initialize_model(self):
        """임베딩 모델 초기화"""
        try:
            logger.info("임베딩 모델 로딩 중...")
            self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
            self.model = AutoModel.from_pretrained(self.model_name).to(self.device)
            logger.info("임베딩 모델 로딩 완료")
        except Exception as e:
            logger.error(f"임베딩 모델 로딩 실패: {e}")
            raise RuntimeError(f"임베딩 모델 로딩 중 치명적인 오류 발생: {e}")

    def _load_saved_models(self):
        """저장된 PCA, 스케일러, 영화 임베딩 로딩"""
        try:
            models_dir = "app/ml_models/saved"
            
            # PCA 모델 로딩
            # TODO : 임베딩 이후에 차원을 고정시키고 property에 할당?
            pca_path = os.path.join(models_dir, "pca_model_50d.pkl")
            if os.path.exists(pca_path):
                self.pca = joblib.load(pca_path)
                logger.info("PCA 모델 로딩 완료")
            
            # StandardScaler 로딩
            scaler_path = os.path.join(models_dir, "scaler_model.pkl")
            if os.path.exists(scaler_path):
                self.scaler = joblib.load(scaler_path)
                logger.info("StandardScaler 로딩 완료")
            
            # 영화 임베딩 로딩
            # embeddings_path = os.path.join(models_dir, "movie_embeddings.npy")
            # if os.path.exists(embeddings_path):
            #     self.movie_embeddings = np.load(embeddings_path)
            #     logger.info(f"영화 임베딩 로딩 완료: {self.movie_embeddings.shape}")
            
            # 영화 메타데이터 로딩
            # metadata_path = os.path.join(models_dir, "movie_metadata.json")
            # if os.path.exists(metadata_path):
            #     with open(metadata_path, "r", encoding="utf-8") as f:
            #         self.movie_metadata = json.load(f)
            #     logger.info(f"영화 메타데이터 로딩 완료: {len(self.movie_metadata)}개")
                
        except Exception as e:
            logger.error(f"저장된 모델 로딩 실패: {e}")
            raise RuntimeError(f"저장된 모델 로딩 중 치명적인 오류 발생: {e}")

    def _get_raw_embeddings(self, texts: List[str]) -> np.ndarray:
        """원본 텍스트에서 임베딩 추출"""
        if self.tokenizer is None or self.model is None:
            raise ValueError("임베딩 모델이 초기화되지 않았습니다.")
        
        inputs = self.tokenizer(texts, padding=True, truncation=True, return_tensors="pt", max_length=512)
        inputs = {k: v.to(self.device) for k, v in inputs.items()}
        
        with torch.no_grad():
            outputs = self.model(**inputs)
            embeddings = outputs.last_hidden_state.mean(dim=1)
        
        return embeddings.cpu().numpy()

    def _apply_pca_and_scaler(self, embeddings: np.ndarray) -> np.ndarray:
        """PCA와 StandardScaler 적용"""
        if self.pca is None or self.scaler is None:
            logger.warning("PCA 또는 스케일러가 로딩되지 않았습니다. 원본 임베딩을 반환합니다.")
            return embeddings
        
        transformed_embeddings = self.pca.transform(embeddings)
        scaled_embeddings = self.scaler.transform(transformed_embeddings)
        
        return scaled_embeddings

    async def process_text_async(self, text: str) -> np.ndarray:
        """단일 텍스트 임베딩 처리"""
        loop = asyncio.get_running_loop()
        
        raw_embedding = await loop.run_in_executor(None, self._get_raw_embeddings, [text])
        processed_embedding = self._apply_pca_and_scaler(raw_embedding)
        
        return processed_embedding[0]

# 파일 하단에 전역 객체 인스턴스 생성
embedding_processor = EmbeddingProcessor()