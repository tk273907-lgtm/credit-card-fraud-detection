import sys
from pathlib import Path
import logging

from fastapi import APIRouter,HTTPException

from schemas import TransactionInput,TransactionPredictionResponse
from services.feature_builder import build_model_features

PROJECT_ROOT = Path(__file__).resolve().parents[2]

if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0,str(PROJECT_ROOT))

from ML.prediction import predict_transaction


router = APIRouter(
    prefix="/transactions",
    tags=["Transactions"]
)


@router.post(
    "/predict",
    response_model=TransactionPredictionResponse
)

def predict_fraud(transaction: TransactionInput):

    try:
        # Step 1: Generate all 24 model features
        features = build_model_features(transaction)

        # Step 2: Send features to trained ML model
        result = predict_transaction(features)

        # Step 3: Return prediction
        return result

    except Exception:
        logging.exception("Prediction failed")
        raise HTTPException(status_code=500, detail="Prediction failed")