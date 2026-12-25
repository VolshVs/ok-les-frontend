# === Django CORS настройки для окскиелеса.рф ===
# Добавить в settings.py

INSTALLED_APPS = [
    # ...
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # Должен быть В НАЧАЛЕ
    # ...
]

# Разрешаем фронтенд
CORS_ALLOWED_ORIGINS = [
    "https://okskielesa.rf",
    "http://okskielesa.rf",
    "https://mailrufn.beget.tech",
    "http://5.101.152.75",
]

# Для разработки — разрешаем всё
CORS_ALLOW_ALL_ORIGINS = False

# Разрешаем куки и авторизацию
CORS_ALLOW_CREDENTIALS = True

# Разрешённые заголовки
CORS_ALLOW_HEADERS = [
    'accept',
    'accept-encoding',
    'authorization',
    'content-type',
    'dnt',
    'origin',
    'user-agent',
    'x-csrftoken',
    'x-requested-with',
]
