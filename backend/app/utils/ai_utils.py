import cv2
import numpy as np
from ultralytics import YOLO
from app.utils.logger import logger

# Placeholder for model loading
class AIModelLoader:
    _yolo_model = None

    @classmethod
    def get_yolo_model(cls):
        if cls._yolo_model is None:
            try:
                cls._yolo_model = YOLO("yolov8n.pt")
            except Exception as e:
                logger.error(f"YOLO model loading failed: {e}")
                raise
        return cls._yolo_model

# Frame processing utilities

def resize_frame(frame, width=640):
    h, w = frame.shape[:2]
    if w > width:
        ratio = width / w
        return cv2.resize(frame, (width, int(h * ratio)))
    return frame
