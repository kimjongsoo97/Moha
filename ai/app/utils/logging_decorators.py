# ai/app/utils/logging_decorators.py

import functools
import time
import logging
import traceback
import asyncio
from typing import Callable, Any
from datetime import datetime
from app.core.config import LOG_LEVEL

logger = logging.getLogger(__name__)

def _format_log_message(latency: float, func_type: str, func_name: str, status: str, detail: str = "") -> str:
    return (
        f"{latency:.3f}s | {func_type} {func_name} | "
        f"{status} | {detail}"
    )

def api_logger(func_name: str = None, log_args: bool = False):
    """
    API 함수 실행 시간과 에러를 로깅하는 데코레이터
    
    Args:
        func_name (str): 로그에 표시할 함수명 (None이면 실제 함수명 사용)
        log_args (bool): 함수 인자를 로그에 포함할지 여부
    """
    def decorator(func: Callable) -> Callable:
        @functools.wraps(func)
        async def async_wrapper(*args, **kwargs):
            start_time = time.time()
            function_name = func_name or f"{func.__module__}.{func.__name__}"
            
            # 함수 인자 로깅 (선택적)
            request_info = ""
            if log_args:
                if args and hasattr(args[0], 'dict'):
                    request_data = args[0].dict()
                    request_info = f"요청: {request_data}"
                elif args:
                    request_info = f"args: {len(args)}"
                if kwargs:
                    request_info += f" kwargs: {list(kwargs.keys())}"
            
            logger.info(_format_log_message(0.0, "API", function_name, "START", request_info.strip()))
            
            try:
                result = await func(*args, **kwargs)
                execution_time = time.time() - start_time
                logger.info(_format_log_message(execution_time, "API", function_name, "COMPLETE"))
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                error_detail = f"에러: {type(e).__name__}: {str(e)}"
                if LOG_LEVEL == 'DEBUG':
                    error_detail += f"\n{traceback.format_exc()}"
                
                tb = traceback.extract_tb(e.__traceback__)
                if tb:
                    last_frame = tb[-1]
                    error_location = f"{last_frame.filename}:{last_frame.lineno} in {last_frame.name}"
                    error_detail += f" 에러 발생 위치: {error_location}"
                
                logger.error(_format_log_message(execution_time, "API", function_name, "FAILED", error_detail))
                raise
        
        @functools.wraps(func)
        def sync_wrapper(*args, **kwargs):
            start_time = time.time()
            function_name = func_name or f"{func.__module__}.{func.__name__}"
            
            request_info = ""
            if log_args:
                if args and hasattr(args[0], 'dict'):
                    request_data = args[0].dict()
                    request_info = f"요청: {request_data}"
                elif args:
                    request_info = f"args: {len(args)}"
                if kwargs:
                    request_info += f" kwargs: {list(kwargs.keys())}"
            
            logger.info(_format_log_message(0.0, "API", function_name, "START", request_info.strip()))
            
            try:
                result = func(*args, **kwargs)
                execution_time = time.time() - start_time
                logger.info(_format_log_message(execution_time, "API", function_name, "COMPLETE"))
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                error_detail = f"에러: {type(e).__name__}: {str(e)}"
                if LOG_LEVEL == 'DEBUG':
                    error_detail += f"\n{traceback.format_exc()}"
                
                tb = traceback.extract_tb(e.__traceback__)
                if tb:
                    last_frame = tb[-1]
                    error_location = f"{last_frame.filename}:{last_frame.lineno} in {last_frame.name}"
                    error_detail += f" 에러 발생 위치: {error_location}"
                
                logger.error(_format_log_message(execution_time, "API", function_name, "FAILED", error_detail))
                raise
                raise
        
        if asyncio.iscoroutinefunction(func):
            return async_wrapper
        else:
            return sync_wrapper
    
    return decorator


def service_logger(service_name: str = None, log_args: bool = False):
    """
    서비스 함수 실행 시간과 에러를 로깅하는 데코레이터
    
    Args:
        service_name (str): 서비스명
        log_args (bool): 함수 인자를 로그에 포함할지 여부
    """
    def decorator(func: Callable) -> Callable:
        @functools.wraps(func)
        async def async_wrapper(*args, **kwargs):
            start_time = time.time()
            function_name = f"{service_name}.{func.__name__}" if service_name else f"{func.__module__}.{func.__name__}"
            
            request_info = ""
            if log_args:
                request_info = f"args: {len(args)}"
                if kwargs:
                    request_info += f" kwargs: {list(kwargs.keys())}"
            
            logger.info(_format_log_message(0.0, "SERVICE", function_name, "START", request_info.strip()))
            
            try:
                result = await func(*args, **kwargs)
                execution_time = time.time() - start_time
                logger.info(_format_log_message(execution_time, "SERVICE", function_name, "COMPLETE"))
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                error_detail = f"에러: {type(e).__name__}: {str(e)}"
                if LOG_LEVEL == 'DEBUG':
                    error_detail += f"\n{traceback.format_exc()}"
                
                logger.error(_format_log_message(execution_time, "SERVICE", function_name, "FAILED", error_detail))
                raise
        
        @functools.wraps(func)
        def sync_wrapper(*args, **kwargs):
            start_time = time.time()
            function_name = f"{service_name}.{func.__name__}" if service_name else f"{func.__module__}.{func.__name__}"
            
            request_info = ""
            if log_args:
                request_info = f"args: {len(args)}"
                if kwargs:
                    request_info += f" kwargs: {list(kwargs.keys())}"
            
            logger.info(_format_log_message(0.0, "SERVICE", function_name, "START", request_info.strip()))
            
            try:
                result = func(*args, **kwargs)
                execution_time = time.time() - start_time
                logger.info(_format_log_message(execution_time, "SERVICE", function_name, "COMPLETE"))
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                error_detail = f"에러: {type(e).__name__}: {str(e)}"
                if LOG_LEVEL == 'DEBUG':
                    error_detail += f"\n{traceback.format_exc()}"
                
                logger.error(_format_log_message(execution_time, "SERVICE", function_name, "FAILED", error_detail))
                raise
        
        if asyncio.iscoroutinefunction(func):
            return async_wrapper
        else:
            return sync_wrapper
    
    return decorator


def repository_logger(repo_name: str = None, log_args: bool = False):
    """
    Repository 함수 실행 시간과 에러를 로깅하는 데코레이터
    
    Args:
        repo_name (str): Repository명
        log_args (bool): 함수 인자를 로그에 포함할지 여부
    """
    def decorator(func: Callable) -> Callable:
        @functools.wraps(func)
        async def async_wrapper(*args, **kwargs):
            start_time = time.time()
            function_name = f"{repo_name}.{func.__name__}" if repo_name else f"{func.__module__}.{func.__name__}"
            
            request_info = ""
            if log_args:
                request_info = f"args: {len(args)}"
                if kwargs:
                    request_info += f" kwargs: {list(kwargs.keys())}"
            
            logger.info(_format_log_message(0.0, "REPO", function_name, "START", request_info.strip()))
            
            try:
                result = await func(*args, **kwargs)
                execution_time = time.time() - start_time
                logger.info(_format_log_message(execution_time, "REPO", function_name, "COMPLETE"))
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                error_detail = f"에러: {type(e).__name__}: {str(e)}"
                if LOG_LEVEL == 'DEBUG':
                    error_detail += f"\n{traceback.format_exc()}"
                
                logger.error(_format_log_message(execution_time, "REPO", function_name, "FAILED", error_detail))
                raise
        
        @functools.wraps(func)
        def sync_wrapper(*args, **kwargs):
            start_time = time.time()
            function_name = f"{repo_name}.{func.__name__}" if repo_name else f"{func.__module__}.{func.__name__}"
            
            request_info = ""
            if log_args:
                request_info = f"args: {len(args)}"
                if kwargs:
                    request_info += f" kwargs: {list(kwargs.keys())}"
            
            logger.info(_format_log_message(0.0, "REPO", function_name, "START", request_info.strip()))
            
            try:
                result = func(*args, **kwargs)
                execution_time = time.time() - start_time
                logger.info(_format_log_message(execution_time, "REPO", function_name, "COMPLETE"))
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                error_detail = f"에러: {type(e).__name__}: {str(e)}"
                if LOG_LEVEL == 'DEBUG':
                    error_detail += f"\n{traceback.format_exc()}"
                
                logger.error(_format_log_message(execution_time, "REPO", function_name, "FAILED", error_detail))
                raise
        
        if asyncio.iscoroutinefunction(func):
            return async_wrapper
        else:
            return sync_wrapper
    
    return decorator


# 편의를 위한 단축 데코레이터들
api_timer = api_logger
service_timer = service_logger
repo_timer = repository_logger
