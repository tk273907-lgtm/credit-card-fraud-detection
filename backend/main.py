
from fastapi import FastAPI
from routes.transactions import router as transaction_router



app = FastAPI(
    title="FraudGuard API",
    description="Intelligent Transaction Monitoring System",
    version="1.0.0"
)

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to FraudGuard API",
        "status": "Running"
    }





# Register transaction routes
app.include_router(transaction_router)
