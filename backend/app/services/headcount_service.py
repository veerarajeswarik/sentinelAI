import cv2
import numpy as np
from app.utils.ai_utils import AIModelLoader, resize_frame
from app.config.settings import settings
from app.utils.logger import logger

class HeadCountService:
    def __init__(self):
        self.model = AIModelLoader.get_yolo_model()

    def process(self, video_path: str, frame_skip: int = None):
        frame_skip = frame_skip or settings.FRAME_SKIP
        cap = cv2.VideoCapture(video_path)
        if not cap.isOpened():
            logger.error(f"Failed to open video: {video_path}")
            raise RuntimeError("Video read failure.")
        results = []
        frame_id = 0
        rolling_counts = []
        alert_triggered = False
        total_persons = 0
        max_persons = 0
        CONFIDENCE_THRESHOLD = 0.5
        while True:
            ret, frame = cap.read()
            if not ret:
                break
            if frame_id % frame_skip != 0:
                frame_id += 1
                continue
            frame = resize_frame(frame)
            try:
                detections = self.model(frame)
                # Only count detections with class==0 (person) and confidence > threshold
                boxes = detections[0].boxes
                person_count = 0
                if boxes is not None and hasattr(boxes, 'cls') and hasattr(boxes, 'conf'):
                    for c, conf in zip(boxes.cls, boxes.conf):
                        if int(c) == 0 and float(conf) > CONFIDENCE_THRESHOLD:
                            person_count += 1
                else:
                    person_count = 0
            except Exception as e:
                logger.error(f"Detection error: {e}")
                person_count = 0
            total_persons += person_count
            if person_count > max_persons:
                max_persons = person_count
            rolling_counts.append(person_count)
            if len(rolling_counts) > settings.CROWD_ALERT_WINDOW:
                rolling_counts.pop(0)
            status = "normal"
            if len(rolling_counts) == settings.CROWD_ALERT_WINDOW and all(c > settings.CROWD_ALERT_THRESHOLD for c in rolling_counts):
                status = "alert"
                alert_triggered = True
                logger.warning(f"Crowd alert triggered at frame {frame_id}")
            elif person_count > settings.CROWD_ALERT_THRESHOLD:
                status = "warning"
            results.append({
                "frame_id": frame_id,
                "person_count": person_count,
                "status": status
            })
            frame_id += 1
        cap.release()
        # Add summary result for frontend: total and max persons detected
        summary = {
            "frame_id": -1,
            "person_count": max_persons,
            "status": "summary"
        }
        results.append(summary)
        return results, alert_triggered
