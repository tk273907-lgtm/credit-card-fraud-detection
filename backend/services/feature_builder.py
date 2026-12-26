from schemas import TransactionInput


def build_model_features(transaction: TransactionInput) -> dict:

    # Frontend se aaye 6 features
    features = transaction.model_dump()

    # Remaining 18 demo features
    # Ye values simulated hain, actual bank/customer data nahi.

    features.update({

        # Boolean features
        "is_foreign_transaction": False,
        "is_new_merchant": False,
        "used_vpn": False,
        "ip_country_mismatch": False,
        "billing_shipping_mismatch": False,
        "is_ai_generated_scam_attempt": False,

        # Numeric features
        "hours_since_last_txn": 24.0,
        "txn_count_last_24h": 1,
        "distance_from_home_km": 5.0,
        "card_age_months": 24,
        "customer_age": 25,
        "account_balance_usd": 5000.0,
        "cvv_retry_count": 0,
        "velocity_score": 10.0,
        "time_of_day_hour": 14,
        "day_of_week": 2,

        # Merchant risk score
        "merchant_risk_score": get_merchant_risk(
            transaction.merchant_category
        ),

        "prior_disputes": 0
    })

    return features


def get_merchant_risk(category: str) -> float:

    risk_scores = {
        "Crypto Exchange": 0.85,
        "Gift Cards": 0.80,
        "Gaming": 0.65,
        "Electronics": 0.55,
        "Travel": 0.50,
        "Online Retail": 0.45,
        "Fuel": 0.30,
        "Restaurants": 0.20,
        "Groceries": 0.15,
        "Healthcare": 0.15,
        "Streaming": 0.20,
        "Utilities": 0.10
    }

    return risk_scores.get(category, 0.30)