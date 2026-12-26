
from pathlib import Path
import math

import joblib
import pandas as pd
from sklearn.preprocessing import OneHotEncoder

# ==========================================
# CONFIGURATION
# ==========================================

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "artifacets" / "credit_card_fraud_detection2.pkl"

# ==========================================
# FEATURE CONFIGURATION
# ==========================================

FEATURE_COLUMNS = [
    "amount_usd",
    "merchant_category",
    "card_type",
    "auth_method",
    "channel",
    "device_type",
    "is_foreign_transaction",
    "is_new_merchant",
    "used_vpn",
    "ip_country_mismatch",
    "billing_shipping_mismatch",
    "is_ai_generated_scam_attempt",
    "hours_since_last_txn",
    "txn_count_last_24h",
    "distance_from_home_km",
    "card_age_months",
    "customer_age",
    "account_balance_usd",
    "cvv_retry_count",
    "velocity_score",
    "time_of_day_hour",
    "day_of_week",
    "merchant_risk_score",
    "prior_disputes",
]


BOOLEAN_COLUMNS = [
    "is_foreign_transaction",
    "is_new_merchant",
    "used_vpn",
    "ip_country_mismatch",
    "billing_shipping_mismatch",
    "is_ai_generated_scam_attempt",
]


NUMERIC_COLUMNS = [
    "amount_usd",
    "hours_since_last_txn",
    "txn_count_last_24h",
    "distance_from_home_km",
    "card_age_months",
    "customer_age",
    "account_balance_usd",
    "cvv_retry_count",
    "velocity_score",
    "time_of_day_hour",
    "day_of_week",
    "merchant_risk_score",
    "prior_disputes",
]


CATEGORICAL_COLUMNS = [
    "merchant_category",
    "card_type",
    "auth_method",
    "channel",
    "device_type",
]


# ==========================================
# RISK THRESHOLDS (PROVISIONAL)
# ==========================================

LOW_RISK = 0.30
MEDIUM_RISK_MAX = 0.70


# ==========================================
# MODEL LOADING
# ==========================================

_model = None





def load_model():

    global _model

    if _model is None:

        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"Model artifact not found: {MODEL_PATH}"
            )

        loaded_model = joblib.load(MODEL_PATH)

        if not hasattr(loaded_model, "predict"):
            raise RuntimeError(
                "Loaded model does not support predict()."
            )

        if not hasattr(loaded_model, "predict_proba"):
            raise RuntimeError(
                "Loaded model does not support predict_proba()."
            )

        model_features = getattr(
            loaded_model,
            "feature_names_in_",
            None
        )

        if model_features is not None:

            actual_features = list(model_features)

            if set(actual_features) != set(FEATURE_COLUMNS):
                raise RuntimeError(
                    "Model feature mismatch!\n"
                    f"Expected: {FEATURE_COLUMNS}\n"
                    f"Actual: {actual_features}"
                )

        _model = loaded_model

    return _model


# ==========================================
# INPUT VALIDATION
# ==========================================

def validate_input(data: dict) -> dict:

    if not isinstance(data, dict):
        raise TypeError(
            "Transaction input must be a dictionary."
        )

    # Check missing features
    missing_features = [
        col for col in FEATURE_COLUMNS
        if col not in data
    ]

    if missing_features:
        raise ValueError(
            f"Missing required features: {missing_features}"
        )

    # Check unexpected features
    extra_features = [
        col for col in data
        if col not in FEATURE_COLUMNS
    ]

    if extra_features:
        raise ValueError(
            f"Unexpected features: {extra_features}"
        )

    validated_data = {}

    # Numeric validation
    for col in NUMERIC_COLUMNS:

        value = data[col]

        if isinstance(value, bool):
            raise ValueError(
                f"{col} must be numeric, not boolean."
            )

        try:
            numeric_value = float(value)

        except (TypeError, ValueError):
            raise ValueError(
                f"{col} must contain a numeric value."
            )

        if not math.isfinite(numeric_value):
            raise ValueError(
                f"{col} must contain a finite number."
            )

        validated_data[col] = numeric_value

    # Boolean validation
    for col in BOOLEAN_COLUMNS:

        value = data[col]

        if not isinstance(value, bool):
            raise ValueError(
                f"{col} must be True or False."
            )

        validated_data[col] = value

    # Categorical validation
    for col in CATEGORICAL_COLUMNS:

        value = data[col]

        if not isinstance(value, str) or not value.strip():
            raise ValueError(
                f"{col} must be a non-empty string."
            )

        validated_data[col] = value.strip()

    # Maintain exact training feature order
    return {
        col: validated_data[col]
        for col in FEATURE_COLUMNS
    }


# ==========================================
# DATA PREPARATION
# ==========================================

def prepare_input(data: dict) -> pd.DataFrame:

    validated_data = validate_input(data)

    input_df = pd.DataFrame(
        [validated_data],
        columns=FEATURE_COLUMNS
    )

    return input_df


# ==========================================
# RISK LEVEL
# ==========================================

def get_risk_level(fraud_probability: float) -> str:

    if fraud_probability < LOW_RISK:
        return "Low"

    elif fraud_probability <= MEDIUM_RISK_MAX:
        return "Medium"

    else:
        return "High"


# ==========================================
# SINGLE TRANSACTION PREDICTION
# ==========================================

def predict_transaction(data: dict) -> dict:

    # Prepare input
    input_df = prepare_input(data)

    # Load trained pipeline
    model = load_model()

    # Predict class
    prediction = int(model.predict(input_df)[0])

    # Predict probabilities
    probabilities = model.predict_proba(input_df)[0]

    # Identify fraud class
    classes = list(model.classes_)

    if 1 not in classes:
        raise RuntimeError(
            "Fraud class (1) not found in model classes."
        )

    fraud_index = classes.index(1)

    fraud_probability = float(
        probabilities[fraud_index]
    )

    # Final response
    return {
        "prediction": prediction,

        "prediction_label": (
            "Fraud" if prediction == 1 else "Non-Fraud"
        ),

        "fraud_probability": round(
            fraud_probability, 4
        ),

        "risk_level": get_risk_level(
            fraud_probability
        )
    }


# ==========================================
# TESTING
# ==========================================

if __name__ == "__main__":

    sample_transaction = {

        "amount_usd": 250.50,
        "merchant_category": "electronics",
        "card_type": "credit",
        "auth_method": "chip",
        "channel": "POS",
        "device_type": "mobile",

        "is_foreign_transaction": False,
        "is_new_merchant": False,
        "used_vpn": False,
        "ip_country_mismatch": False,
        "billing_shipping_mismatch": False,
        "is_ai_generated_scam_attempt": False,

        "hours_since_last_txn": 5.5,
        "txn_count_last_24h": 3,
        "distance_from_home_km": 10.2,
        "card_age_months": 24,
        "customer_age": 25,
        "account_balance_usd": 5000,
        "cvv_retry_count": 0,
        "velocity_score": 0.2,
        "time_of_day_hour": 14,
        "day_of_week": 2,
        "merchant_risk_score": 0.3,
        "prior_disputes": 0,
    }
    
    
    
sample_transaction = {
    "amount_usd": 250.50,
    "merchant_category": "Electronics",
    "card_type": "Visa",
    "auth_method":  "OTP",  
    "channel": "POS",
    "device_type": "Android Phone",

    "is_foreign_transaction": False,
    "is_new_merchant": False,
    "used_vpn": False,
    "ip_country_mismatch": False,
    "billing_shipping_mismatch": False,
    "is_ai_generated_scam_attempt": False,

    "hours_since_last_txn": 5.5,
    "txn_count_last_24h": 3,
    "distance_from_home_km": 10.2,
    "card_age_months": 24,
    "customer_age": 25,
    "account_balance_usd": 5000,
    "cvv_retry_count": 0,
    "velocity_score": 0.2,
    "time_of_day_hour": 14,
    "day_of_week": 2,
    "merchant_risk_score": 0.3,
    "prior_disputes": 0
}


if __name__ == "__main__":
    result = predict_transaction(sample_transaction)
    print(result)