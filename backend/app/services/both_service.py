import threading
from app.services.headcount_service import HeadCountService
from app.services.accident_service import AccidentService
from app.utils.logger import logger

class BothService:
    def __init__(self):
        self.headcount_service = HeadCountService()
        self.accident_service = AccidentService()

    def process(self, video_path: str, frame_skip: int = None):
        headcount_results = []
        accident_results = []
        def run_headcount():
            nonlocal headcount_results
            headcount_results, _ = self.headcount_service.process(video_path, frame_skip)
        def run_accident():
            nonlocal accident_results
            accident_results = self.accident_service.process(video_path, frame_skip)
        t1 = threading.Thread(target=run_headcount)
        t2 = threading.Thread(target=run_accident)
        t1.start()
        t2.start()
        t1.join()
        t2.join()
        # Combine results by frame_id
        combined = []
        for h, a in zip(headcount_results, accident_results):
            combined.append({
                "frame_id": h["frame_id"],
                "person_count": h["person_count"],
                "crowd_status": h["status"],
                "accident": a["accident"]
            })
        # Add summary for frontend
        summary = {
            "frame_id": -1,
            "person_count": headcount_results[-1]["person_count"] if headcount_results else 0,
            "crowd_status": headcount_results[-1]["status"] if headcount_results else "normal",
            "accident": accident_results[-1]["accident"] if accident_results else False,
            "alert": accident_results[-1]["accident"] if accident_results else False
        }
        combined.append(summary)
        return combined
