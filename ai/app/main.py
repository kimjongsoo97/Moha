# ai/app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.apis.v1 import movie, user, matching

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
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # 프론트엔드 URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API v1 라우터 등록
app.include_router(movie.router, prefix="/api/v1/movies", tags=["movies"])
app.include_router(user.router, prefix="/api/v1/users", tags=["users"])

@app.get("/")
async def root():
    return {
        "message": "MohaCinema API 서버가 실행 중입니다.",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)