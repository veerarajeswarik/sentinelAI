import cv2
import numpy as np
from app.utils.logger import logger
from app.config.settings import settings

class AccidentService:
    def __init__(self):
        pass

    def process(self, video_path: str, frame_skip: int = None):
        frame_skip = frame_skip or settings.FRAME_SKIP
        cap = cv2.VideoCapture(video_path)
        if not cap.isOpened():
            logger.error(f"Failed to open video: {video_path}")
            raise RuntimeError("Video read failure.")
        results = []
        frame_id = 0
        prev_frame = None
        accident_alert = False
        for_alert = 0
        while True:
            ret, frame = cap.read()
            if not ret:
                break
            if frame_id % frame_skip != 0:
                frame_id += 1
                continue
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            if prev_frame is not None:
                diff = cv2.absdiff(prev_frame, gray)
                motion_score = np.sum(diff) / diff.size
                accident = motion_score > 50  # Heuristic threshold
                confidence = min(motion_score / 100, 1.0)
                if accident:
                    accident_alert = True
                    for_alert += 1
            else:
                accident = False
                confidence = 0.0
            results.append({
                "frame_id": frame_id,
                "accident": accident,
                "confidence": confidence
            })
            prev_frame = gray
            frame_id += 1
        cap.release()
        # Add summary result for frontend: accident_alert flag
        summary = {
            "frame_id": -1,
            "accident": accident_alert,
            "confidence": 1.0 if accident_alert else 0.0,
            "alert": accident_alert
        }
        results.append(summary)
        return results
