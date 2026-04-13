from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_upload_video():
    with open("tests/sample.mp4", "rb") as f:
        response = client.post("/upload-video", files={"file": ("sample.mp4", f, "video/mp4")})
    assert response.status_code == 200
    data = response.json()
    assert "processing_id" in data
    assert data["status"] == "uploaded"

def test_headcount_process():
    # This test assumes a video has been uploaded and processing_id is known
    processing_id = "test-id"  # Replace with actual id
    response = client.post(f"/process/headcount", params={"processing_id": processing_id})
    assert response.status_code in (200, 400)

# Add similar tests for accident and both endpoints
