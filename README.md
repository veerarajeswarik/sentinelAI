# SentinelAI

SentinelAI is a computer-vision prototype with a React dashboard and Python video-processing code. The repository contains a FastAPI API for uploaded-video processing and a separate Flask demo for bundled video streams. These pieces are not fully connected to each other or to the frontend, so the project should be treated as an early prototype rather than a complete monitoring system.

## Problem statement

This project explores how video frames might be used to estimate people counts and flag possible incidents. It includes a YOLO-based people-detection path and a simple image-motion heuristic for accident-like events. These are prototype techniques; the repository does not establish that they are accurate or suitable for real-world safety decisions.

## Implemented features

**Frontend**

- A React single-page interface with pages for mode selection, head count, accident monitoring, cameras, alerts, reports, and profile settings.
- A file picker that loads selected videos into the browser as local object URLs.
- A cameras page that requests camera data from the separate Flask server and displays fallback sample data if that request fails.

**Python code**

- A FastAPI endpoint to accept video uploads and return a processing ID.
- FastAPI endpoints to process a saved upload for head count, accident heuristics, or both.
- Head-count processing using Ultralytics YOLO, with frame skipping and a configurable threshold.
- Accident processing using frame-to-frame image differences and a heuristic threshold.
- A status endpoint that checks whether an upload file exists, and a results endpoint that reads an existing JSON file.
- A separate Flask demo that reads two bundled videos, runs YOLO tracking, exposes camera status and MJPEG streams, and accepts video uploads.

The UI also contains mock alerts, reports, camera entries, and other demonstration data. The browser’s video picker creates local previews; it does not upload those files to the FastAPI processing endpoints.

## Technology stack

- **Frontend:** React 19, TypeScript, Vite, React Router, and Lucide React icons.
- **Python APIs and processing:** FastAPI, Flask, OpenCV, Ultralytics YOLO, Pydantic, and `python-multipart`.
- **Dependencies:** `package.json` and `package-lock.json` define the frontend dependencies. `backend/requirements.txt` lists FastAPI, Uvicorn, OpenCV, Ultralytics, Pydantic, and `python-multipart`. It does not list Flask or Flask-CORS, which are imported by `backend/app.py`.

## Architecture

```mermaid
flowchart TD
    Browser["Browser"]
    React["React and TypeScript UI"]
    Context["CameraContext<br/>local browser video URLs"]
    Flask["Flask demo<br/>port 5000"]
    Detector["backend/ai/detector.py<br/>YOLO tracking and video streams"]
    FastAPI["FastAPI app<br/>port 8000"]
    Routes["Upload, processing,<br/>status, and results routes"]
    Services["Head-count and accident services"]
    Files[("Local uploads and results directories")]
    Model["YOLO model file"]

    Browser --> React
    React --> Context
    React -->|"GET /cameras and MJPEG streams"| Flask
    Flask --> Detector
    Detector --> Model
    React -. "Requests /api/cameras/...;<br/>these routes are not defined in FastAPI" .-> FastAPI
    FastAPI --> Routes
    Routes --> Services
    Services --> Model
    Routes --> Files
```

### How to explain the architecture

The React application runs in the browser and renders the dashboard pages. `CameraContext` keeps selected video files as browser-local object URLs; it does not send those files to a server.

There are two distinct Python backend paths. The Flask app in `backend/app.py` starts the bundled-video camera demo and exposes camera status and video streams. The FastAPI app in `backend/app/main.py` exposes upload and batch-processing routes. Those FastAPI routes use services for head counting, accident heuristics, and combined processing, and use local directories for uploaded files and results.

The frontend currently calls Flask for camera status, but its head-count and accident pages call `/api/cameras/...` endpoints that are not defined by the FastAPI app. The FastAPI upload and processing routes are not wired into the browser file picker. As a result, the frontend and backend code should not be described as a completed end-to-end application.

## Project structure

```text
.
├── backend/
│   ├── ai/
│   │   └── detector.py              Flask demo's YOLO camera processing
│   ├── app.py                       Separate Flask video-stream demo
│   ├── app/
│   │   ├── config/settings.py       Processing and directory defaults
│   │   ├── models/                  Pydantic response models
│   │   ├── routes/                  FastAPI endpoints
│   │   ├── services/                Head-count and accident processing
│   │   ├── utils/                   Upload, model, and logging helpers
│   │   └── main.py                  FastAPI application
│   ├── requirements.txt             Listed Python dependencies
│   └── videos/                      Bundled demo videos
├── public/                           Static browser assets
├── src/
│   ├── components/                   Shared UI components
│   ├── context/CameraContext.tsx     Browser-local video feed state
│   ├── pages/                        Dashboard pages
│   ├── App.tsx                        Routes
│   └── main.tsx                       Frontend entry point
├── package.json                      Frontend scripts and dependencies
├── package-lock.json                 Locked frontend dependency tree
├── vite.config.ts                    Vite configuration
└── yolov8n.pt                        YOLO model weights used by the code
```

The repository also tracks Python `__pycache__` files; these are generated artifacts and are omitted from the structure above.

## Prerequisites

- Node.js **20.19 or newer**, or **22.12 or newer**, as required by the Vite version in the lockfile.
- npm.
- Python 3 and pip. The repository does not specify a supported Python version.
- Sufficient disk space and memory for the Python computer-vision dependencies and model.

## Installation and setup

Clone the repository and install frontend dependencies:

```sh
git clone https://github.com/veerarajeswarik/sentinelAI.git
cd sentinelAI
npm ci
```

Create a Python virtual environment and install the listed backend dependencies:

```sh
python -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements.txt
```

On Windows PowerShell, activate the environment with:

```powershell
.venv\Scripts\Activate.ps1
```

The Flask demo imports Flask and Flask-CORS, which are not listed in `backend/requirements.txt`. To run that separate demo, install those dependencies in the active environment:

```sh
python -m pip install flask flask-cors
```

The YOLO weight file is stored at the repository root, and the detector code refers to it by a relative path. Run the Python commands below from the repository root.

## Run the application

Start the React development server:

```sh
npm run dev
```

Open the local URL printed by Vite. The landing page and UI can be explored without a backend, but several pages use demo data or expect backend endpoints that are not currently implemented.

To start the FastAPI backend from the repository root:

```sh
uvicorn app.main:app --app-dir backend --reload
```

The FastAPI API is available at `http://127.0.0.1:8000`; its interactive API documentation is at `http://127.0.0.1:8000/docs`. Its routes include `/upload-video`, `/process/headcount`, `/process/accident`, `/process/both`, `/status/{processing_id}`, and `/results/{processing_id}`. These routes do not use an `/api` prefix.

To start the separate Flask camera-stream demo, first install Flask and Flask-CORS as described above, then run:

```sh
python backend/app.py
```

That demo uses the bundled videos and serves camera endpoints on port `5000`. It is independent of the FastAPI processing API.

## Run and test

The frontend scripts defined in `package.json` are:

```sh
npm run lint
npm run build
```

The build currently has a TypeScript error in `src/pages/Accident.tsx`: the code references `setSimulateAccident`, which is not defined.

There is a draft file at `backend/app/test_requests.py`, but the repository does not provide a complete runnable backend test setup. The file refers to `tests/sample.mp4`, which is not present in the tracked tree, and the Python requirements do not list a test runner. Backend test results are therefore not documented here.

## Environment variables

No API keys or credentials are required by the checked-in configuration. The FastAPI settings and logger support these optional variables; defaults are relative to the process working directory:

| Variable | Default | Purpose |
| --- | --- | --- |
| `UPLOAD_DIR` | `uploads` | Directory used for uploaded videos. |
| `RESULTS_DIR` | `results` | Directory where the results endpoint looks for JSON files. |
| `LOG_LEVEL` | `INFO` | Python logger level. |
| `LOG_FILE` | `sentinelai.log` | Python log file path. |

Do not put credentials in source files or commit local `.env` files. The current code does not load a `.env` file.

## Development status

This is an early prototype. The repository contains a React dashboard, two distinct Python backend implementations, local video samples, and YOLO model weights. Some backend processing logic exists, but the frontend is not integrated with the FastAPI processing routes, and multiple UI sections rely on mock data. The repository has two commits, both attributed to one author. It has no documented deployment, CI workflow, or license file.

## Known limitations

- The login and registration screens do not authenticate users; submitting the form navigates to the dashboard.
- The frontend uses local object URLs for selected videos instead of sending them to the FastAPI upload endpoint.
- The frontend’s head-count and accident pages request camera endpoints that are not defined by the FastAPI application.
- Alerts, report entries, parts of the camera UI, and other displayed information are mock or placeholder data.
- The FastAPI accident detector uses a frame-difference threshold, not a trained accident-classification model. The Flask demo uses vehicle overlap as a rough incident signal. Neither method is validated for real-world safety decisions.
- The status endpoint reports whether an upload file exists; it does not report processing progress. The results endpoint reads a JSON file but the processing routes do not write one.
- The FastAPI upload size check does not reliably measure the uploaded file size. The Flask upload route does not provide equivalent upload validation.
- Both apps allow broad cross-origin access in their current configurations. There is no authentication or authorization.
- The Flask app requires dependencies absent from `backend/requirements.txt`.
- The build has a known TypeScript error, and the included backend test file is incomplete.
- The root `.gitignore` does not exclude Python caches, virtual environments, uploaded files, generated results, or local environment files.
- The repository does not include a license file. The terms for redistributing the model weights and video samples are not documented.

## Future improvements

These are planned ideas, not implemented features:

- Choose one backend architecture or clearly separate the Flask and FastAPI applications and their dependency sets.
- Connect the browser upload flow and dashboard pages to the actual backend routes.
- Replace mock UI data with persisted API results and add real processing status.
- Implement real authentication and authorization before handling user accounts or camera access.
- Add validated upload size limits, safe file handling, and restrictive CORS settings.
- Evaluate and document the detection methods and their limitations before making safety-related claims.
- Add automated tests with fixtures, a supported Python version, and a documented test command.
- Fix the frontend TypeScript error and verify the build and lint checks.
- Add production configuration, logging guidance, and deployment documentation.
- Add Python-specific ignore rules and document the licenses for model and video assets.

## Contributors and credits

The two commits in the repository history are attributed to Veerarajeswari K. No additional contributors, contribution roles, or external project credits are documented in the repository.
