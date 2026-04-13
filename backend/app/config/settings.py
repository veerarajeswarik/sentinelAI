import os

class Settings:
    MAX_FILE_SIZE_MB = 100
    ALLOWED_EXTENSIONS = {"mp4", "avi", "mov", "mkv"}
    FRAME_SKIP = 5
    CROWD_ALERT_THRESHOLD = 30
    CROWD_ALERT_WINDOW = 10 * 60  # 10 minutes in seconds
    UPLOAD_DIR = os.getenv("UPLOAD_DIR", "uploads")
    RESULTS_DIR = os.getenv("RESULTS_DIR", "results")
    # Add more config as needed

settings = Settings()
