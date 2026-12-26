export const FIELD_OPTIONS = {
  merchant_category: ["Crypto Exchange", "Electronics", "Fuel", "Gaming", "Gift Cards", "Groceries", "Healthcare", "Online Retail", "Restaurants", "Streaming", "Travel", "Utilities"],
  card_type: ["Amex", "Discover", "Mastercard", "RuPay", "Visa"],
  channel: ["ATM", "Contactless", "In-App", "Online", "POS"],
  auth_method: ["3D Secure", "Biometric", "No Authentication", "OTP", "PIN"],
  device_type: ["ATM Machine", "Android Phone", "Mac", "POS Terminal", "Smart Watch", "Tablet", "Windows PC", "iPhone"],
};

export const FIELD_META = {
  amount_usd: { label: "Transaction amount (USD)", help: "Value of the transaction in US dollars." },
  merchant_category: { label: "Merchant category", help: "The type of business receiving the payment." },
  card_type: { label: "Card type", help: "The card network used for the payment." },
  channel: { label: "Transaction channel", help: "Where or how the transaction was made." },
  auth_method: { label: "Authentication method", help: "How the cardholder was verified." },
  device_type: { label: "Device type", help: "The device the transaction came from." },
};
