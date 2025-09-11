# ai/app/core/embedding_service.py

import numpy as np
from typing import List, Dict, Any
from ml_models.embedding.embedding_processor import embedding_processor
import asyncio

class EmbeddingService:
    def __init__(self):
        self.processor = embedding_processor
    
    async def generate_text_embedding(self, text: str) -> List[float]:
        """텍스트 임베딩 생성 (PCA 적용)"""
        try:
            embedding = await self.processor.process_text_async(text)
            return embedding.tolist()
        except Exception as e:
            print(f"텍스트 임베딩 생성 실패: {e}")
            return []
    
    async def generate_user_embedding(self, ratings_data: List[Dict[str, Any]]) -> List[float]:
        """사용자 평점 데이터를 기반으로 임베딩 생성"""
        try:
            # 사용자 평점 데이터를 텍스트로 변환
            user_text = self._format_user_ratings(ratings_data)
            
            # 임베딩 생성
            embedding = await self.generate_text_embedding(user_text)
            return embedding
        except Exception as e:
            print(f"사용자 임베딩 생성 실패: {e}")
            return []
    
    def _format_user_ratings(self, ratings_data: List[Dict[str, Any]]) -> str:
        """사용자 평점 데이터를 텍스트로 포맷팅"""
        formatted_texts = []
        
        for rating in ratings_data:
            movie_title = rating.get('movie_title', '')
            genres = ', '.join(rating.get('genres', []))
            rating_score = rating.get('rating', 0)
            keywords = ', '.join(rating.get('keywords', []))
            
            text = f"title: {movie_title}\ngenres: {genres}\nrating: {rating_score}\nkeywords: {keywords}"
            formatted_texts.append(text)
        
        return "\n\n".join(formatted_texts)
    
    async def get_movie_recommendations(
        self, 
        user_embedding: List[float], 
        limit: int = 10
    ) -> List[Dict[str, Any]]:
        """사용자 임베딩을 기반으로 영화 추천"""
        try:
            # 실제 구현에서는 데이터베이스에서 영화 임베딩을 조회하고
            # 코사인 유사도를 계산하여 추천 영화를 반환
            # 여기서는 임시 데이터 반환
            
            recommendations = []
            for i in range(min(limit, 5)):  # 임시로 5개만 반환
                recommendations.append({
                    "movie_id": i + 1,
                    "title": f"추천 영화 {i + 1}",
                    "score": 0.8 - (i * 0.1),
                    "reason": "사용자 취향과 유사한 장르"
                })
            
            return recommendations
        except Exception as e:
            print(f"영화 추천 실패: {e}")
            return []
    
    async def calculate_similarity(
        self, 
        embedding1: List[float], 
        embedding2: List[float]
    ) -> float:
        """두 임베딩 간의 코사인 유사도 계산"""
        try:
            vec1 = np.array(embedding1)
            vec2 = np.array(embedding2)
            
            # 코사인 유사도 계산
            dot_product = np.dot(vec1, vec2)
            norm1 = np.linalg.norm(vec1)
            norm2 = np.linalg.norm(vec2)
            
            if norm1 == 0 or norm2 == 0:
                return 0.0
            
            similarity = dot_product / (norm1 * norm2)
            return float(similarity)
        except Exception as e:
            print(f"유사도 계산 실패: {e}")
            return 0.0
    
    async def batch_generate_embeddings(self, texts: List[str]) -> List[List[float]]:
        """여러 텍스트의 임베딩을 배치로 생성"""
        try:
            embeddings = await self.processor.process_texts_async(texts)
            return [embedding.tolist() for embedding in embeddings]
        except Exception as e:
            print(f"배치 임베딩 생성 실패: {e}")
            return []
