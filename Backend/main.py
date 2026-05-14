from fastapi import FastAPI
from database import engine, Base
from routes import user_route
from fastapi.middleware.cors import CORSMiddleware
from routes import image_route
from routes import diagnosis_router
from routes import report
from fastapi.staticfiles import StaticFiles
from routes import profile
from routes import admin_router
from routes import history_router
from routes import feedback_route
from routes import dashboard_routes

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "OM Diagnosis API Running Successfully"}


app.include_router(user_route.router)

app.include_router(image_route.router)

app.include_router(diagnosis_router.router)



app.include_router(report.router)

app.include_router(profile.router)

app.include_router(admin_router.router)

app.include_router(history_router.router)

app.include_router(feedback_route.router)

app.include_router(dashboard_routes.router)