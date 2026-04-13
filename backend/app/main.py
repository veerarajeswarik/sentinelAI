from fastapi import FastAPI
from app.routes import headcount, accident, both, status, results
from fastapi.middleware.cors import CORSMiddleware
import logging

app = FastAPI(title="SentinelAI Backend", version="1.0.0")

# CORS setup (adjust origins as needed)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(headcount.router)
app.include_router(accident.router)
app.include_router(both.router)
app.include_router(status.router)
app.include_router(results.router)

@app.get("/")
def root():
    return {"message": "SentinelAI Backend is running."}
