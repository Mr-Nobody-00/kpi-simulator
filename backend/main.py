from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from asammdf import MDF
import tempfile

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Store last uploaded MF4 temporarily (for demo purpose)
mdf_store = {}

@app.post("/upload-mf4")
async def upload_mf4(file: UploadFile = File(...)):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".mf4") as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name

    mdf = MDF(tmp_path)
    mdf_store["mdf"] = mdf
    mdf_store["filename"] = file.filename

    # Filter out time-like channels
    signals = [
        s for s in mdf.channels_db.keys()
        if s.lower() not in ["time"]
    ]

    return {
        "filename": file.filename,
        "signals": signals
    }

@app.post("/get-signal")
async def get_signal(signal_name: str = Form(...)):
    mdf = mdf_store.get("mdf")

    if not mdf:
        return {"error": "No MF4 file loaded"}

    signal = mdf.get(signal_name)

    return {
        "signal": signal_name,
        "time": signal.timestamps.tolist(),
        "values": signal.samples.tolist(),
    }
