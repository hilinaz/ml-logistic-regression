from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
from fastapi.middleware.cors import CORSMiddleware

# ------------------------------
# 1. Initialize FastAPI app
# ------------------------------
app = FastAPI()

# Allow frontend to access API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------------
# 2. Load Logistic Regression Model & Preprocessors
# ------------------------------
log_model = joblib.load("models/logistic_regression_model.pkl")
scaler = joblib.load("models/scaler.pkl")
label_encoder = joblib.load("models/label_encoder.pkl")  # Converts numeric back to species

# ------------------------------
# 3. Define Input Schema
# ------------------------------
class Features(BaseModel):
    features: list  # [sepal_length, sepal_width, petal_length, petal_width]

# ------------------------------
# 4. Prediction Endpoint
# ------------------------------
@app.post("/predict")
def predict(data: Features):
    # Convert input to numpy array
    arr = np.array(data.features).reshape(1, -1)
    
    # Scale for logistic regression
    arr_scaled = scaler.transform(arr)
    
    # Make prediction
    log_pred = log_model.predict(arr_scaled)[0]
    
    # Convert numeric prediction back to species
    log_species = label_encoder.inverse_transform([log_pred])[0]
    
    # Return JSON response
    return {
        "logistic_prediction": int(log_pred),
        "species": log_species
    }
