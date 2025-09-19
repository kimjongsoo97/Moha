# ai/app/utils/logging_decorators.py

import functools
import time
import logging
import traceback
import asyncio
from typing import Callable, Any
from app.core.config import LOG_LEVEL

logger = logging.getLogger(__name__)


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
            if log_args:
                # 요청 파라미터를 더 자세히 로깅
                request_info = ""
                if args and hasattr(args[0], 'dict'):
                    # Pydantic 모델인 경우
                    request_data = args[0].dict()
                    request_info = f" - 요청: {request_data}"
                elif args:
                    request_info = f" - args: {len(args)}"
                if kwargs:
                    request_info += f" - kwargs: {list(kwargs.keys())}"
                
                logger.info(f"[API] {function_name} 시작{request_info}")
            else:
                logger.info(f"[API] {function_name} 시작")
            
            try:
                result = await func(*args, **kwargs)
                execution_time = time.time() - start_time
                
                logger.info(f"[API] {function_name} 완료 - 소요시간: {execution_time:.3f}초")
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                
                # 에러 로깅
                logger.error(
                    f"[API] {function_name} 실패 - 소요시간: {execution_time:.3f}초, "
                    f"에러: {type(e).__name__}: {str(e)}"
                )
                
                # 상세 에러 정보 (DEBUG 레벨에서만)
                if LOG_LEVEL == 'DEBUG':
                    logger.error(f"[API] {function_name} 스택 트레이스:\n{traceback.format_exc()}")
                
                raise
        
        @functools.wraps(func)
        def sync_wrapper(*args, **kwargs):
            start_time = time.time()
            function_name = func_name or f"{func.__module__}.{func.__name__}"
            
            if log_args:
                logger.info(f"[API] {function_name} 시작 - args: {len(args)}, kwargs: {list(kwargs.keys())}")
            else:
                logger.info(f"[API] {function_name} 시작")
            
            try:
                result = func(*args, **kwargs)
                execution_time = time.time() - start_time
                
                logger.info(f"[API] {function_name} 완료 - 소요시간: {execution_time:.3f}초")
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                
                logger.error(
                    f"[API] {function_name} 실패 - 소요시간: {execution_time:.3f}초, "
                    f"에러: {type(e).__name__}: {str(e)}"
                )
                
                if LOG_LEVEL == 'DEBUG':
                    logger.error(f"[API] {function_name} 스택 트레이스:\n{traceback.format_exc()}")
                
                raise
        
        # 함수가 async인지 확인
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
            
            if log_args:
                logger.info(f"[SERVICE] {function_name} 시작 - args: {len(args)}, kwargs: {list(kwargs.keys())}")
            else:
                logger.info(f"[SERVICE] {function_name} 시작")
            
            try:
                result = await func(*args, **kwargs)
                execution_time = time.time() - start_time
                
                logger.info(f"[SERVICE] {function_name} 완료 - 소요시간: {execution_time:.3f}초")
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                
                logger.error(
                    f"[SERVICE] {function_name} 실패 - 소요시간: {execution_time:.3f}초, "
                    f"에러: {type(e).__name__}: {str(e)}"
                )
                
                if LOG_LEVEL == 'DEBUG':
                    logger.error(f"[SERVICE] {function_name} 스택 트레이스:\n{traceback.format_exc()}")
                
                raise
        
        @functools.wraps(func)
        def sync_wrapper(*args, **kwargs):
            start_time = time.time()
            function_name = f"{service_name}.{func.__name__}" if service_name else f"{func.__module__}.{func.__name__}"
            
            if log_args:
                logger.info(f"[SERVICE] {function_name} 시작 - args: {len(args)}, kwargs: {list(kwargs.keys())}")
            else:
                logger.info(f"[SERVICE] {function_name} 시작")
            
            try:
                result = func(*args, **kwargs)
                execution_time = time.time() - start_time
                
                logger.info(f"[SERVICE] {function_name} 완료 - 소요시간: {execution_time:.3f}초")
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                
                logger.error(
                    f"[SERVICE] {function_name} 실패 - 소요시간: {execution_time:.3f}초, "
                    f"에러: {type(e).__name__}: {str(e)}"
                )
                
                if LOG_LEVEL == 'DEBUG':
                    logger.error(f"[SERVICE] {function_name} 스택 트레이스:\n{traceback.format_exc()}")
                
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
            
            if log_args:
                logger.info(f"[REPO] {function_name} 시작 - args: {len(args)}, kwargs: {list(kwargs.keys())}")
            else:
                logger.info(f"[REPO] {function_name} 시작")
            
            try:
                result = await func(*args, **kwargs)
                execution_time = time.time() - start_time
                
                logger.info(f"[REPO] {function_name} 완료 - 소요시간: {execution_time:.3f}초")
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                
                logger.error(
                    f"[REPO] {function_name} 실패 - 소요시간: {execution_time:.3f}초, "
                    f"에러: {type(e).__name__}: {str(e)}"
                )
                
                if LOG_LEVEL == 'DEBUG':
                    logger.error(f"[REPO] {function_name} 스택 트레이스:\n{traceback.format_exc()}")
                
                raise
        
        @functools.wraps(func)
        def sync_wrapper(*args, **kwargs):
            start_time = time.time()
            function_name = f"{repo_name}.{func.__name__}" if repo_name else f"{func.__module__}.{func.__name__}"
            
            if log_args:
                logger.info(f"[REPO] {function_name} 시작 - args: {len(args)}, kwargs: {list(kwargs.keys())}")
            else:
                logger.info(f"[REPO] {function_name} 시작")
            
            try:
                result = func(*args, **kwargs)
                execution_time = time.time() - start_time
                
                logger.info(f"[REPO] {function_name} 완료 - 소요시간: {execution_time:.3f}초")
                return result
                
            except Exception as e:
                execution_time = time.time() - start_time
                
                logger.error(
                    f"[REPO] {function_name} 실패 - 소요시간: {execution_time:.3f}초, "
                    f"에러: {type(e).__name__}: {str(e)}"
                )
                
                if LOG_LEVEL == 'DEBUG':
                    logger.error(f"[REPO] {function_name} 스택 트레이스:\n{traceback.format_exc()}")
                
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
