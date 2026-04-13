from fastapi import APIRouter, HTTPException
from app.services.headcount_service import HeadCountService
from app.config.settings import settings
from app.models.response_models import HeadCountResult, ErrorResponse
from app.utils.logger import logger
import os

router = APIRouter()

@router.post("/process/headcount", response_model=list[HeadCountResult], responses={400: {"model": ErrorResponse}})
def process_headcount(processing_id: str):
    video_path = None
    for fname in os.listdir(settings.UPLOAD_DIR):
        if fname.startswith(processing_id):
            video_path = os.path.join(settings.UPLOAD_DIR, fname)
            break
    if not video_path or not os.path.exists(video_path):
        raise HTTPException(status_code=400, detail="Video not found.")
    try:
        service = HeadCountService()
        results, _ = service.process(video_path)
        logger.info(f"Headcount processed for {processing_id}")
        return results
    except Exception as e:
        logger.error(f"Headcount processing failed: {e}")
        raise HTTPException(status_code=500, detail="Processing failed.")
from fastapi import APIRouter, UploadFile, File, HTTPException
from uuid import uuid4
import os
from app.utils.file_utils import validate_file_upload, save_upload_file
from app.config.settings import settings
from app.models.response_models import UploadResponse
from app.utils.logger import logger

router = APIRouter()

@router.post("/upload-video", response_model=UploadResponse)
def upload_video(file: UploadFile = File(...)):
    validate_file_upload(file)
    if file.spool_max_size > settings.MAX_FILE_SIZE_MB * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large.")
    processing_id = str(uuid4())
    upload_path = os.path.join(settings.UPLOAD_DIR, f"{processing_id}_{file.filename}")
    try:
        save_upload_file(file, upload_path)
        logger.info(f"File uploaded: {upload_path}")
    except Exception as e:
        logger.error(f"File upload failed: {e}")
        raise HTTPException(status_code=500, detail="File upload failed.")
    return UploadResponse(processing_id=processing_id, status="uploaded")
