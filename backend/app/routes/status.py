from fastapi import APIRouter, HTTPException
from app.models.response_models import StatusResponse, ErrorResponse
from app.config.settings import settings
import os

router = APIRouter()

@router.get("/status/{processing_id}", response_model=StatusResponse, responses={400: {"model": ErrorResponse}})
def get_status(processing_id: str):
    # For demo: just check if file exists
    for fname in os.listdir(settings.UPLOAD_DIR):
        if fname.startswith(processing_id):
            return StatusResponse(processing_id=processing_id, status="uploaded", progress=0.0)
    raise HTTPException(status_code=400, detail="Processing ID not found.")
