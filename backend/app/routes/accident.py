from fastapi import APIRouter, HTTPException
from app.services.accident_service import AccidentService
from app.config.settings import settings
from app.models.response_models import AccidentResult, ErrorResponse
from app.utils.logger import logger
import os

router = APIRouter()

@router.post("/process/accident", response_model=list[AccidentResult], responses={400: {"model": ErrorResponse}})
def process_accident(processing_id: str):
    video_path = None
    for fname in os.listdir(settings.UPLOAD_DIR):
        if fname.startswith(processing_id):
            video_path = os.path.join(settings.UPLOAD_DIR, fname)
            break
    if not video_path or not os.path.exists(video_path):
        raise HTTPException(status_code=400, detail="Video not found.")
    try:
        service = AccidentService()
        results = service.process(video_path)
        logger.info(f"Accident processed for {processing_id}")
        return results
    except Exception as e:
        logger.error(f"Accident processing failed: {e}")
        raise HTTPException(status_code=500, detail="Processing failed.")
