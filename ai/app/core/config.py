# ai/app/core/config.py

import os
from dotenv import load_dotenv
import urllib.parse

load_dotenv()

# Database Configuration
DB_CONFIG = {
    'host': os.getenv('DB_HOST'),
    'port': int(os.getenv('DB_PORT')),
    'database': os.getenv('DB_DATABASE'),
    'user': os.getenv('DB_USER'),
    'password': os.getenv('DB_PASSWORD')
}

# Database URL 생성
DATABASE_URL = f"postgresql+asyncpg://{DB_CONFIG['user']}:{urllib.parse.quote_plus(DB_CONFIG['password'])}@{DB_CONFIG['host']}:{DB_CONFIG['port']}/{DB_CONFIG['database']}"

# API Configuration
API_V1_STR = os.getenv('API_V1_STR', '/v1')

# Logging Configuration
LOG_LEVEL = os.getenv('LOG_LEVEL', 'INFO')

# GMS Key Configuration
GMS_KEY = os.getenv('GMS_KEY')

GMS_API_URL = os.getenv('GMS_API_URL')

GMS_HEADER = {
  "Content-Type": "application/json",
  "Authorization": f"Bearer {GMS_KEY}"
              }

# Embedding Model Name
EMBEDDING_MODEL_NAME = os.getenv('EMBEDDING_MODEL_NAME')

# SPRING URL
SPRING_URL = os.getenv("SPRING_URL")

# IMG_PREFIX
IMG_PREFIX = "https://image.tmdb.org/t/p/original"