from flask import Flask, jsonify, request, Response
from flask_cors import CORS
import os
from ai.detector import init_cameras, get_camera_frame, get_cameras_data

app = Flask(__name__)
CORS(app) # Enable CORS for frontend

# Initialize AI detection streams
init_cameras()

@app.route('/cameras', methods=['GET'])
def get_cameras():
    """Returns the list of cameras with current counts and accident statuses."""
    data = get_cameras_data()
    return jsonify(data), 200

@app.route('/camera/<id>', methods=['GET'])
def get_single_camera(id):
    """Returns details of a single camera."""
    data = get_cameras_data()
    for cam in data:
        if cam['id'] == id:
            return jsonify(cam), 200
    return jsonify({'error': 'Camera not found'}), 404

def generate_video_stream(cam_id):
    """Generator function to yield MJPEG frames."""
    while True:
        frame = get_camera_frame(cam_id)
        if frame is None:
            continue
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')

@app.route('/camera/<id>/stream', methods=['GET'])
def video_stream(id):
    """Streams MJPEG frames for the frontend <img> tag."""
    return Response(generate_video_stream(id),
                    mimetype='multipart/x-mixed-replace; boundary=frame')

@app.route('/upload', methods=['POST'])
def upload_video():
    """Allows uploading new videos."""
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
        
    save_path = os.path.join('videos', file.filename)
    file.save(save_path)
    # Could optionally spawn a new camera manager thread here
    return jsonify({'message': 'File uploaded successfully', 'path': save_path}), 201

if __name__ == '__main__':
    # Start flask app
    app.run(host='0.0.0.0', port=5000, threaded=True)
