# ai/app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.apis.v1 import movie_routers, user_routers
from app.core.config import API_V1_STR, LOG_LEVEL
from logging.handlers import RotatingFileHandler
import logging
import uvicorn
import os

# 로그 디렉토리 생성
log_dir = os.path.join(os.path.dirname(__file__), 'logs')
os.makedirs(log_dir, exist_ok=True)
log_path = os.path.join(log_dir, 'app.log')

# 로깅 설정 (Rotating)
root_logger = logging.getLogger()
root_logger.setLevel(getattr(logging, LOG_LEVEL.upper(), logging.INFO))

# 동일 핸들러 중복 추가 방지
def _has_handler(target_logger: logging.Logger, handler_type) -> bool:
    return any(isinstance(h, handler_type) for h in target_logger.handlers)

# 포맷터
formatter = logging.Formatter('%(levelname)s - %(asctime)s - %(name)s - %(message)s')

# 파일 핸들러 (5MB, 백업 3개)
if not _has_handler(root_logger, RotatingFileHandler):
    file_handler = RotatingFileHandler(
        log_path,
        maxBytes=5 * 1024 * 1024,
        backupCount=3,
        encoding='utf-8'
    )
    file_handler.setFormatter(formatter)
    root_logger.addHandler(file_handler)

# 콘솔 핸들러
if not _has_handler(root_logger, logging.StreamHandler):
    stream_handler = logging.StreamHandler()
    stream_handler.setFormatter(formatter)
    root_logger.addHandler(stream_handler)

# uvicorn/fastapi 로거가 루트로 전파되도록 설정 (uvicorn 기본 설정이 덮어쓰는 문제 방지)
for name in ["uvicorn", "uvicorn.error", "uvicorn.access", "fastapi"]:
    lg = logging.getLogger(name)
    lg.setLevel(getattr(logging, LOG_LEVEL.upper(), logging.INFO))
    lg.propagate = True

app = FastAPI(title="MohaCinema API")

# CORS 설정 (필요 시 도메인 조정)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 라우터 등록
app.include_router(movie_routers.router, prefix=f"{API_V1_STR}/movies", tags=["movie"])
app.include_router(user_routers.router, prefix=f"{API_V1_STR}/users", tags=["user"])

# 애플리케이션 시작 로그
logging.getLogger(__name__).info("Application startup complete")

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)