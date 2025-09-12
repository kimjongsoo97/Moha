# ai/app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.apis.v1 import movie_routers, user_routers
from app.core.config import API_V1_STR, LOG_LEVEL
from app.ml_models.embedding_processor import embedding_processor
import logging
import os
import uvicorn

# 로그 디렉토리 생성
log_dir = os.path.join(os.path.dirname(__file__), 'logs')
os.makedirs(log_dir, exist_ok=True)

# 로깅 설정
logging.basicConfig(
    level=getattr(logging, LOG_LEVEL.upper()),
    format='%(levelname)s - %(asctime)s - %(name)s - %(message)s',
    handlers=[
        logging.FileHandler(os.path.join(log_dir, 'app.log'), encoding='utf-8'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)

app = FastAPI(
    title="MohaCinema API",
    description="영화 취향 기반 매칭 서비스 API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    """애플리케이션 시작 시 머신러닝 모델 로딩"""
    logger.info("애플리케이션 시작: 모델 초기화 시작")
    try:
        embedding_processor.initialize()
        logger.info("모델 초기화 완료")
    except Exception as e:
        logger.error(f"모델 초기화 실패: {e}")
        raise RuntimeError("모델 초기화 중 치명적인 오류 발생. 애플리케이션을 시작할 수 없습니다.")
        
# API v1 라우터 등록
app.include_router(movie_routers.router, prefix=f"{API_V1_STR}/movies", tags=["movie"])
app.include_router(user_routers.router, prefix=f"{API_V1_STR}/users", tags=["user"])

@app.get("/")
async def root():
    logger.info("루트 엔드포인트 접근")
    return {
        "message": "MohaCinema API 서버가 실행 중입니다.",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    logger.info("헬스 체크 엔드포인트 접근")
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)