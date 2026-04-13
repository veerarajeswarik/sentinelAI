from fastapi import APIRouter, HTTPException
from app.config.settings import settings
from app.models.response_models import ErrorResponse
import os
import json

router = APIRouter()

@router.get("/results/{processing_id}", responses={400: {"model": ErrorResponse}})
def get_results(processing_id: str):
    # For demo: look for a results file
    results_path = os.path.join(settings.RESULTS_DIR, f"{processing_id}.json")
    if not os.path.exists(results_path):
        raise HTTPException(status_code=400, detail="Results not found.")
    with open(results_path, "r") as f:
        data = json.load(f)
    return data
