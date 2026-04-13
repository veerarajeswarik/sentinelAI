from fastapi import APIRouter, HTTPException
from app.services.both_service import BothService
from app.config.settings import settings
from app.models.response_models import BothResult, ErrorResponse
from app.utils.logger import logger
import os

router = APIRouter()

@router.post("/process/both", response_model=list[BothResult], responses={400: {"model": ErrorResponse}})
def process_both(processing_id: str):
    video_path = None
    for fname in os.listdir(settings.UPLOAD_DIR):
        if fname.startswith(processing_id):
            video_path = os.path.join(settings.UPLOAD_DIR, fname)
            break
    if not video_path or not os.path.exists(video_path):
        raise HTTPException(status_code=400, detail="Video not found.")
    try:
        service = BothService()
        results = service.process(video_path)
        logger.info(f"Both mode processed for {processing_id}")
        return results
    except Exception as e:
        logger.error(f"Both mode processing failed: {e}")
        raise HTTPException(status_code=500, detail="Processing failed.")
