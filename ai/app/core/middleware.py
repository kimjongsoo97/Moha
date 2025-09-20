
# ai/app/core/middleware.py

import time
import logging
from datetime import datetime
from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware
# from app.utils.logging_decorators import log_error # This import is no longer needed here

logger = logging.getLogger(__name__)

class LoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        start_time = time.time()
        
        try:
            response = await call_next(request)
            process_time = time.time() - start_time
            
            # Desired format: LEVEL | TIME | LATENCY | METHOD ENDPOINT | STATUS | DETAIL
            log_message = (
                f"{process_time:.4f}s | {request.method} {request.url.path} | "
                f"{response.status_code} | OK"
            )
            logger.info(log_message)
            
            return response
        
        except Exception as e:
            process_time = time.time() - start_time
            # Unhandled exceptions will be caught by general_exception_handler
            # in app/core/exception_handlers.py, which will format the log.
            # So, we just re-raise here.
            raise
