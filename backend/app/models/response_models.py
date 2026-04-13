from pydantic import BaseModel
from typing import Optional

class UploadResponse(BaseModel):
    processing_id: str
    status: str

class HeadCountResult(BaseModel):
    frame_id: int
    person_count: int
    status: str

class AccidentResult(BaseModel):
    frame_id: int
    accident: bool
    confidence: float

class BothResult(BaseModel):
    person_count: int
    crowd_status: str
    accident: bool

class StatusResponse(BaseModel):
    processing_id: str
    status: str
    progress: Optional[float]

class ErrorResponse(BaseModel):
    detail: str
