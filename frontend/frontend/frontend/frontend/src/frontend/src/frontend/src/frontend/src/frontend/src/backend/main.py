
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="ORBIT OS API",
    description="Backend API for ORBIT OS",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "name": "ORBIT OS",
        "version": "1.0.0",
        "status": "online"
    }

@app.get("/api/system")
def system_info():
    return {
        "system": "ORBIT OS",
        "api_status": "running",
        "features": [
            "notes",
            "tasks",
            "terminal",
            "calculator",
            "file explorer"
        ]
    }

@app.get("/api/health")
def health():
    return {"status": "healthy"}
