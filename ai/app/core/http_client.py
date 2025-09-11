# ai/app/core/http_client.py

import httpx
from typing import Optional
import os
from dotenv import load_dotenv

load_dotenv()

class HTTPClient:
    def __init__(self):
        self.client: Optional[httpx.AsyncClient] = None
    
    async def __aenter__(self):
        self.client = httpx.AsyncClient(
            timeout=30.0,
            limits=httpx.Limits(max_keepalive_connections=20, max_connections=100)
        )
        return self.client
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        if self.client:
            await self.client.aclose()

# 전역 HTTP 클라이언트 인스턴스
http_client = HTTPClient()

# 의존성 주입을 위한 HTTP 클라이언트 생성기
async def get_http_client():
    async with http_client as client:
        yield client
