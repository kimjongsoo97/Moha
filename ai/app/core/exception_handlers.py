# ai/app/core/exception_handlers.py

import logging
import traceback
from datetime import datetime
from fastapi import Request, HTTPException
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError

logger = logging.getLogger(__name__)


async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """
    Pydantic 유효성 검사 에러 핸들러
    """
    status_code = 422
    error_details = exc.errors()
    
    # Extract Pydantic error summary
    detail_messages = []
    for error in error_details:
        loc = ".".join(map(str, error["loc"]))
        detail_messages.append(f"{loc}: {error['msg']}")
    detail = "; ".join(detail_messages)

    log_message = (
        f"N/A | {request.method} {request.url.path} | "
        f"{status_code} | {detail}"
    )
    logger.error(log_message)
    
    return JSONResponse(
        status_code=status_code,
        content={
            "detail": "Validation failed",
            "errors": error_details,
            "error_type": "validation_error"
        }
    )


async def http_exception_handler(request: Request, exc: HTTPException):
    """
    HTTP 예외 핸들러
    """
    status_code = exc.status_code
    log_level = "ERROR" if status_code >= 500 else "WARNING"
    
    log_message = (
        f"N/A | {request.method} {request.url.path} | "
        f"{status_code} | {exc.detail}"
    )
    logger.log(getattr(logging, log_level), log_message)
    
    return JSONResponse(
        status_code=status_code,
        content={
            "detail": exc.detail,
            "error_type": "http_error"
        }
    )


async def general_exception_handler(request: Request, exc: Exception):
    """
    일반 예외 핸들러
    """
    status_code = 500
    
    # Get traceback for 5xx errors
    detail = traceback.format_exc()

    log_message = (
        f"N/A | {request.method} {request.url.path} | "
        f"{status_code} | {detail}"
    )
    logger.error(log_message)
    
    return JSONResponse(
        status_code=status_code,
        content={
            "detail": "An internal server error occurred",
            "error_type": "internal_server_error"
        }
    )