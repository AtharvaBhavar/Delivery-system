from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict, Any
import random

app = FastAPI(title="Smart Parcel AI Service")

class WindowRequest(BaseModel):
    senderId: str
    receiverId: str
    pickupPincode: str
    deliveryPincode: str
    preferredPickup: Dict[str, Any]
    preferredDelivery: Dict[str, Any]

class VRPTWRequest(BaseModel):
    parcels: List[Dict[str, Any]]
    couriers: List[Dict[str, Any]]
    date: str
    constraints: Dict[str, Any] = {}

@app.get('/health')
def health():
    return {"status": "ok"}

@app.post('/predict/windows')
def predict_windows(payload: WindowRequest):
    base_pickup = payload.preferredPickup
    base_delivery = payload.preferredDelivery

    def mutate(window, source='AI'):
        slots = []
        for idx in range(3):
            slots.append({
                "date": window["date"],
                "startTime": window["startTime"],
                "endTime": window["endTime"],
                "source": source,
                "confidence": round(0.92 - idx * 0.08 + random.uniform(-0.03, 0.03), 2)
            })
        return slots

    return {
        "pickupRecommendations": mutate(base_pickup),
        "deliveryRecommendations": mutate(base_delivery),
        "featuresUsed": [
            "historical_behavior", "weekday_pattern", "pincode_density", "courier_load", "traffic_mock", "weather_mock"
        ]
    }

@app.post('/optimize/vrptw')
def optimize_vrptw(payload: VRPTWRequest):
    assignments = []
    if not payload.couriers:
        return {"assignments": [], "warning": "No couriers available"}

    for idx, parcel in enumerate(payload.parcels):
        courier = payload.couriers[idx % len(payload.couriers)]
        assignments.append({
            "parcelId": str(parcel.get("_id")),
            "courierId": str(courier.get("_id")),
            "etaMinutes": 30 + (idx * 5),
            "windowViolationMinutes": 0
        })

    return {
        "assignments": assignments,
        "objective": {
            "distanceKm": round(len(assignments) * 3.7, 2),
            "serviceTimeMinutes": len(assignments) * 15,
            "windowViolationMinutes": sum(a["windowViolationMinutes"] for a in assignments)
        }
    }
