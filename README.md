# Credit Card Fraud Detection

### Machine Learning | Fraud Detection | FastAPI | Web Application

An end-to-end Machine Learning project designed to identify potentially fraudulent credit card transactions. The project combines ML experimentation, a trained classification model, backend prediction APIs, and a frontend interface to make fraud detection accessible through a web application.

## Overview

Credit card fraud detection is a challenging classification problem because fraudulent transactions represent a very small proportion of all transactions. A model must identify suspicious activity while minimizing false alarms and maintaining reliable performance on highly imbalanced data.

This project explores multiple Machine Learning approaches to fraud detection, evaluates their performance, and integrates a trained model into a backend application.

## Features

- Machine Learning-based credit card fraud classification
- Exploratory Data Analysis (EDA) and data preprocessing
- Imbalanced dataset handling using SMOTE
- Experimentation with multiple classification algorithms
- Model evaluation using fraud-focused performance metrics
- Trained model integration for prediction
- FastAPI backend for transaction prediction
- Frontend interface for interacting with the fraud detection system
- Modular project structure separating ML, backend, and frontend components

## Machine Learning Workflow

1. Data loading and exploratory analysis
2. Data preprocessing and feature preparation
3. Analysis of class imbalance
4. Model training and experimentation
5. Handling class imbalance using SMOTE
6. Model evaluation and comparison
7. Selection and serialization of the final model
8. Integration with the backend prediction pipeline

## Algorithms & Techniques

The project includes experimentation with:

- Support Vector Machine (SVM)
- Random Forest Classifier
- XGBoost
- Logistic Regression
- Stacking Ensemble Learning

### Techniques

- SMOTE for imbalanced classification
- Feature engineering and preprocessing
- Model comparison and evaluation
- Ensemble learning
- Probability-based fraud prediction

## Evaluation Metrics

Fraud detection requires more than overall accuracy, since a model can achieve high accuracy while failing to detect fraudulent transactions.

The project focuses on metrics such as:

- Precision
- Recall
- F1-Score
- ROC-AUC
- PR-AUC
- Confusion Matrix

These metrics help evaluate fraud detection capability, false positives, and overall classification performance.

## Tech Stack

| Category | Technologies |
|---|---|
| Language | Python |
| Machine Learning | Scikit-learn, XGBoost |
| Data Processing | Pandas, NumPy |
| Visualization | Matplotlib, Seaborn |
| Imbalanced Learning | imbalanced-learn (SMOTE) |
| Model Storage | Joblib |
| Backend | FastAPI |
| Frontend | JavaScript, HTML, CSS |
| Experimentation | Jupyter Notebook |
| Version Control | Git, GitHub |

## Project Structure

```text
Credit-Card-Fraud-Detection/
│
├── ML/
│   ├── artifacts/
│   │   └── credit_card_fraud_detection2.pkl
│   │
│   ├── notebooks/
│   │   └── Final_fraud_detection_GitHub.ipynb
│   │
│   └── prediction.py
│
├── backend/
│   ├── main.py
│   ├── schemas.py
│   │
│   ├── routes/
│   │   └── transactions.py
│   │
│   └── services/
│       ├── api.js
│       └── feature_builder.py
│
├── frontend/
│   └── fraudguard-frontend/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── README.md
│
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/tk273907-lgtm/credit-card-fraud-detection.git
cd credit-card-fraud-detection
```

### 2. Create a Python Virtual Environment

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

### 3. Install Backend Dependencies

Install the required Python packages:

```bash
pip install fastapi uvicorn pandas numpy scikit-learn joblib xgboost imbalanced-learn
```

If the project has a backend `requirements.txt`, use it instead:

```bash
pip install -r backend/requirements.txt
```

### 4. Run the Backend

```bash
uvicorn backend.main:app --reload
```

The API should be available at:

```text
http://127.0.0.1:8000
```

FastAPI interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Run the Frontend

Navigate to the frontend directory:

```bash
cd frontend/fraudguard-frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Use the local URL displayed in the terminal to access the application.

## Project Goals

- Explore practical Machine Learning approaches to imbalanced classification
- Understand model evaluation beyond accuracy
- Build a complete ML prediction pipeline
- Integrate a trained model with a backend API
- Connect Machine Learning functionality to a frontend application

## Future Improvements

- Improve fraud detection recall while controlling false positives
- Experiment with advanced ensemble methods
- Add transaction risk scoring and explainability
- Improve API validation and error handling
- Add automated testing and monitoring
- Enhance frontend visualization and prediction insights

## Author

**Tanveer Khan**

Computer Science Student | Machine Learning & Deep Learning Enthusiast

GitHub: [tk273907-lgtm](https://github.com/tk273907-lgtm)

---

*This project was developed as a practical exploration of Machine Learning, imbalanced classification, and end-to-end model deployment.*
