from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Aquarium AI Backend")

# CORS setup (Allow Next.js frontend)
origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Hello from FastAPI Universal Template!"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/analyze")
async def analyze_aquarium():
    """
    Mock endpoint for Aquarium Analysis.
    In the future, this will accept file uploads.
    """
    from .services.ai_service import ai_service
    result = await ai_service.analyze_image(b"", "")
    return result

@app.post("/create-checkout-session")
async def create_checkout_session(data: dict):
    """
    Mock endpoint for creating a Stripe Checkout Session.
    """
    from .services.payment_service import payment_service
    # Extract user_id and price_id from request body (simplified for mock)
    user_id = data.get("user_id", "anonymous")
    price_id = data.get("price_id", "price_default")
    
    result = await payment_service.create_checkout_session(user_id, price_id)
    return result

@app.post("/compatibility")
async def check_compatibility(data: dict):
    from .services.ai_service import ai_service
    fish_list = data.get("fish_list", [])
    result = await ai_service.check_compatibility(fish_list)
    return result
