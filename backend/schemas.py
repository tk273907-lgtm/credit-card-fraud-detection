
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field


class TransactionInput(BaseModel):

    model_config = ConfigDict(extra="forbid")

    amount_usd: float = Field(gt=0, le=1_000_000)

    merchant_category: Literal[
        "Crypto Exchange",
        "Electronics",
        "Fuel",
        "Gaming",
        "Gift Cards",
        "Groceries",
        "Healthcare",
        "Online Retail",
        "Restaurants",
        "Streaming",
        "Travel",
        "Utilities"
    ]

    card_type: Literal[
        "Amex",
        "Discover",
        "Mastercard",
        "RuPay",
        "Visa"
    ]

    channel: Literal[
        "ATM",
        "Contactless",
        "In-App",
        "Online",
        "POS"
    ]

    auth_method: Literal[
        "3D Secure",
        "Biometric",
        "No Authentication",
        "OTP",
        "PIN"
    ]

    device_type: Literal[
        "ATM Machine",
        "Android Phone",
        "Mac",
        "POS Terminal",
        "Smart Watch",
        "Tablet",
        "Windows PC",
        "iPhone"
    ]


class TransactionPredictionResponse(BaseModel):

    prediction: int
    prediction_label: Literal["Fraud", "Non-Fraud"]
    fraud_probability: float
    risk_level: Literal["Low", "Medium", "High"]