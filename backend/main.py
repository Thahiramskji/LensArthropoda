# FASTAPI MAIN APP

from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from fastapi import UploadFile
from fastapi import File

from PIL import Image

from ml_service import (
    load_artifacts,
    predict_image
)

from gemini_service import (
    generate_insect_insight
)


app = FastAPI(
    title="Lens Arthropoda API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup():

    load_artifacts()


@app.get("/")
def home():

    return {
        "message": "Lens Arthropoda API Running"
    }


@app.post("/predict")
async def predict(
    file: UploadFile = File(...)
):

    image = Image.open(file.file).convert("RGB")

    prediction_result = predict_image(image)

    prediction_name = prediction_result["prediction"]

    insight = generate_insect_insight(
        prediction_name
    )

    return {
    "prediction": prediction_name,
    "confidence": prediction_result["confidence"],
    "top_predictions": prediction_result["top_predictions"],
    "insight": insight
}