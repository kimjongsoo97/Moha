# ai/app/main.py

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from fastapi import HTTPException
from app.apis.v1 import movie_routers, user_routers
from app.core.config import API_V1_STR, LOG_LEVEL, SPRING_URL
from app.core.exception_handlers import (
    validation_exception_handler, 
    http_exception_handler, 
    general_exception_handler
)
from logging.handlers import RotatingFileHandler
import logging
import uvicorn
import os

# ----------------------------------------
# 로깅 설정
# ----------------------------------------
log_dir = os.path.join(os.path.dirname(__file__), 'logs')
os.makedirs(log_dir, exist_ok=True)
log_path = os.path.join(log_dir, 'app.log')

root_logger = logging.getLogger()
root_logger.setLevel(getattr(logging, LOG_LEVEL.upper(), logging.INFO))

# 기존 핸들러 제거 (uvicorn 기본 핸들러 등과의 중복 방지)
for handler in root_logger.handlers[:]:
    root_logger.removeHandler(handler)

formatter = logging.Formatter('%(levelname)s | %(asctime)s | %(name)s | %(message)s')

# 파일 핸들러
file_handler = RotatingFileHandler(
    log_path,
    maxBytes=5 * 1024 * 1024,
    backupCount=3,
    encoding='utf-8'
)
file_handler.setFormatter(formatter)
root_logger.addHandler(file_handler)

# 콘솔 핸들러
stream_handler = logging.StreamHandler()
stream_handler.setFormatter(formatter)
root_logger.addHandler(stream_handler)

# Uvicorn 액세스 로거 비활성화 (커스텀 미들웨어에서 처리)
logging.getLogger("uvicorn.access").handlers = []
logging.getLogger("uvicorn.access").propagate = False

# ----------------------------------------
# FastAPI 앱 생성
# ----------------------------------------
app = FastAPI(title="MohaCinema API")

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080",
                    SPRING_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 예외 핸들러 등록
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(HTTPException, http_exception_handler)
app.add_exception_handler(Exception, general_exception_handler)

# 라우터 등록
app.include_router(movie_routers.router, prefix=f"{API_V1_STR}/movies", tags=["movies"])
app.include_router(user_routers.router, prefix=f"{API_V1_STR}/users", tags=["users"])

# ----------------------------------------
# Startup 이벤트
# ----------------------------------------
@app.on_event("startup")
async def startup_event():
    from app.ml_models.embedding_processor import embedding_processor
    try:
        if not embedding_processor.is_initialized:
            logging.getLogger(__name__).info("Initializing embedding processor on startup...")
            embedding_processor.initialize()
            logging.getLogger(__name__).info("Embedding processor initialized")
    except Exception as e:
        logging.getLogger(__name__).error(f"Embedding init failed: {e}", exc_info=True)
        # 필요 시 부트 실패 처리
        # raise
    logging.getLogger(__name__).info("Application startup complete")


# ----------------------------------------
# Health 체크 엔드포인트
# ----------------------------------------
@app.get("/health", tags=["system"])
async def health_check():
    return {"status": "ok"}

# ----------------------------------------
# 앱 실행
# ----------------------------------------
if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
