from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import category, duplicate, fake, suggest

app = FastAPI(title="SCMS AI Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict to your backend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(category.router, prefix="/category", tags=["category"])
app.include_router(duplicate.router, prefix="/duplicate", tags=["duplicate"])
app.include_router(fake.router, prefix="/fake", tags=["fake"])
app.include_router(suggest.router, prefix="/suggest", tags=["suggest"])

@app.get("/")
def root():
    return {"message": "SCMS AI Service is running"}