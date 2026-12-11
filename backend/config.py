import os
from pathlib import Path
from dotenv import load_dotenv

# Explicitly load backend/.env
env_file = Path(__file__).resolve().parent / '.env'
if env_file.exists():
    load_dotenv(dotenv_path=env_file)
else:
    load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'soft-growth-secret-key-2026-locality')
    # Support both MONGODB_URI (standard Atlas env) and MONGO_URI
    MONGO_URI = os.environ.get('MONGODB_URI') or os.environ.get('MONGO_URI') or 'mongodb://localhost:27017/softgrowth'
    PORT = int(os.environ.get('PORT', 5000))
    DEBUG = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'admin@softgrowth.com')
    ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'admin123')

