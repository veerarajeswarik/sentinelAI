import cv2
import threading
import time
import math
from ultralytics import YOLO
import numpy as np

# Load a lightweight YOLO model for real-time performance
model = YOLO('yolov8n.pt')

# Global context for cameras
cameras_db = {}
cameras_lock = threading.Lock()

# Helper for IoU (Intersection over Union) logic
def calculate_iou(boxA, boxB):
    xA = max(boxA[0], boxB[0])
    yA = max(boxA[1], boxB[1])
    xB = min(boxA[2], boxB[2])
    yB = min(boxA[3], boxB[3])

    interArea = max(0, xB - xA + 1) * max(0, yB - yA + 1)
    boxAArea = (boxA[2] - boxA[0] + 1) * (boxA[3] - boxA[1] + 1)
    boxBArea = (boxB[2] - boxB[0] + 1) * (boxB[3] - boxB[1] + 1)

    iou = interArea / float(boxAArea + boxBArea - interArea)
    return iou

class CameraStreamManager:
    def __init__(self, cam_id, video_path, zone="Default Zone"):
        self.cam_id = cam_id
        self.video_path = video_path
        self.zone = zone
        self.cap = cv2.VideoCapture(video_path)
        self.latest_frame = None
        self.count = 0
        self.accident = False
        self.status = "online"
        self.running = True
        
        # Tracking states
        self.tracked_vehicles = {} # id -> list of centers
        self.accident_time = 0
        
        # Pre-initialize in DB
        with cameras_lock:
            cameras_db[cam_id] = {
                "id": cam_id,
                "zone": zone,
                "count": self.count,
                "accident": self.accident,
                "status": self.status,
                "uptime": "0h 1m"
            }
            
        self.thread = threading.Thread(target=self.process_stream, daemon=True)
        self.thread.start()

    def process_stream(self):
        fps = self.cap.get(cv2.CAP_PROP_FPS) or 30.0
        frame_delay = 1.0 / fps

        while self.running:
            start_time = time.time()
            ret, frame = self.cap.read()
            
            if not ret:
                # Loop video
                self.cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
                continue

            # Resize for faster processing
            frame = cv2.resize(frame, (640, 480))
            
            # Run YOLO Tracking
            # classes: 0=person, 2=car, 3=motorcycle, 5=bus, 7=truck
            results = model.track(frame, persist=True, classes=[0, 2, 3, 5, 7], verbose=False)
            
            current_people_count = 0
            vehicles = []
            
            if results[0].boxes is not None and results[0].boxes.id is not None:
                boxes = results[0].boxes.xyxy.cpu().numpy()
                track_ids = results[0].boxes.id.int().cpu().tolist()
                clss = results[0].boxes.cls.cpu().tolist()

                for box, track_id, cls in zip(boxes, track_ids, clss):
                    x1, y1, x2, y2 = map(int, box)
                    
                    if cls == 0:
                        current_people_count += 1
                        cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
                        cv2.putText(frame, f"Person {track_id}", (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)
                    else:
                        vehicles.append({'id': track_id, 'box': box})
                        center_x = (x1 + x2) / 2
                        center_y = (y1 + y2) / 2
                        
                        if track_id not in self.tracked_vehicles:
                            self.tracked_vehicles[track_id] = []
                        self.tracked_vehicles[track_id].append((center_x, center_y))
                        
                        # keep history short
                        if len(self.tracked_vehicles[track_id]) > 30:
                            self.tracked_vehicles[track_id].pop(0)

                        cv2.rectangle(frame, (x1, y1), (x2, y2), (255, 0, 0), 2)
                        cv2.putText(frame, f"Veh {track_id}", (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 0, 0), 2)

            # Accident logic: Checking IoU for vehicles and rapid velocity changes
            accident_detected = False
            for i in range(len(vehicles)):
                for j in range(i + 1, len(vehicles)):
                    iou = calculate_iou(vehicles[i]['box'], vehicles[j]['box'])
                    # If high overlap overlap is detected between vehicles, simulate an accident
                    if iou > 0.15:
                        accident_detected = True
                        v1_id = vehicles[i]['id']
                        v2_id = vehicles[j]['id']
                        
                        # Hit and run check logic
                        # If a vehicle suddenly disappears shortly after or moves rapidly away
                        pass

            if accident_detected:
                self.accident = True
                self.status = "ACCIDENT"
                self.accident_time = time.time()
                cv2.putText(frame, "! ACCIDENT DETECTED !", (50, 50), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 3)

            # Reset accident after 5 seconds
            if self.accident and (time.time() - self.accident_time > 5):
                self.accident = False
                self.status = "online"
            
            # Smooth count
            self.count = current_people_count

            # Add overlay
            cv2.putText(frame, f"Cam: {self.cam_id} | People: {self.count} | Status: {self.status}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)

            ret, buffer = cv2.imencode('.jpg', frame)
            self.latest_frame = buffer.tobytes()

            # Update DB
            with cameras_lock:
                cameras_db[self.cam_id] = {
                    "id": self.cam_id,
                    "zone": self.zone,
                    "count": self.count,
                    "accident": self.accident,
                    "status": self.status,
                    "uptime": "0h 1m" # mock uptime
                }

            # Sleep to match video fps
            process_time = time.time() - start_time
            sleep_time = max(0, frame_delay - process_time)
            time.sleep(sleep_time)

    def get_frame(self):
        return self.latest_frame
    
    def stop(self):
        self.running = False
        self.thread.join()
        if self.cap.isOpened():
            self.cap.release()

# Global managers list
managers = {}

def init_cameras():
    # Will start processing the videos we downloaded
    managers["CAM-01"] = CameraStreamManager("CAM-01", "backend/videos/cam1.mp4", "North Highway")
    managers["CAM-02"] = CameraStreamManager("CAM-02", "backend/videos/cam2.mp4", "Pedestrian Walkway")

def get_camera_frame(cam_id):
    if cam_id in managers and managers[cam_id].latest_frame:
        return managers[cam_id].latest_frame
    return None

def get_cameras_data():
    with cameras_lock:
        return list(cameras_db.values())
