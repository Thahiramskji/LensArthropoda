# MACHINE LEARNING SERVICE

import json
import numpy as np

from PIL import Image

from tensorflow.keras.models import load_model


MODEL_PATH = "artifacts/insect_model.h5"

CLASS_PATH = "artifacts/metadata.json"


model = None
class_names = None


def load_artifacts():

    global model
    global class_names

    model = load_model(MODEL_PATH)

    with open(CLASS_PATH, "r") as f:

        class_names = json.load(f)


def preprocess_image(image):

    image = image.resize((224, 224))

    image = np.array(image)

    image = image / 255.0

    image = np.expand_dims(image, axis=0)

    return image


def predict_image(image):

    processed = preprocess_image(image)

    prediction = model.predict(processed)[0]

    class_id = np.argmax(prediction)

    confidence = float(np.max(prediction) * 100)

    predicted_class = class_names[class_id]

    top_indices = prediction.argsort()[-3:][::-1]

    top_predictions = []

    for idx in top_indices:

        top_predictions.append({
            "name": class_names[idx],
            "confidence": round(float(prediction[idx] * 100), 2)
        })

    return {
        "prediction": predicted_class,
        "confidence": round(confidence, 2),
        "top_predictions": top_predictions
    }