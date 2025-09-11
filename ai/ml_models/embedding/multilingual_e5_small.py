# ai_backend/ml_models/embedding/multilingual_e5_small.py

from transformers import AutoTokenizer, AutoModel

model_name = "intfloat/multilingual-e5-small"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModel.from_pretrained(model_name)