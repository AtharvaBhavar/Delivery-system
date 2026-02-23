# AI-Based Smart Parcel Pickup & Delivery Platform (India)

Production-ready starter architecture for a nationwide parcel network with AI-powered pickup/delivery slot prediction, intelligent dispatch with VRPTW constraints, and Uber-like live tracking.

## 1) System Architecture

- **Backend API (Node.js + Express + MongoDB GeoJSON)**
  - Auth, pickup-delivery scheduling, OTP verification, AI window recommendation, auto-dispatch orchestration, live tracking ingestion, analytics APIs.
  - GeoJSON + `2dsphere` indices for parcels, couriers, substations, and PIN centroids.
- **AI Microservice (Python + FastAPI)**
  - `/predict/windows`: top-3 recommended windows for pickup and delivery.
  - `/optimize/vrptw`: time-window-constrained assignment response for daily auto assignment.
- **Web Dashboard (React + Vite)**
  - SuperAdmin/SubAdmin control tower scaffolding.
- **Single Mobile App (React Native + Expo)**
  - Role-based dynamic UX for Courier/Sender/Receiver after JWT login.
- **Microservice split roadmap**
  - `dispatch-service`, `tracking-service`, `pin-routing-service`, `parcel-service`, `analytics-service`, `notification-service`.

## 2) India PIN Code Strategy

1. Ingest India PIN dataset with centroid coordinates (CSV/GeoJSON) into `pincodes` collection.
2. Build service-center mapping using nearest substation and zone-aware constraints.
3. Validate sender/receiver PIN on schedule request against `pincodes` collection.
4. Re-cluster PIN to substation mapping periodically based on load and courier density.

## 3) Core Constraints Implemented

- **Constraint A:** honor preferred/AI windows with minimal violations.
- **Constraint B:** minimize route distance + total service time using VRPTW optimizer.
- Daily dispatch flow: pull substation tasks -> request AI optimizer -> write courier assignments.

## 4) Live Tracking

- Courier app pushes GPS every 5 seconds to `/api/tracking/location`.
- Backend persists `TrackingEvent` and broadcasts via Socket.IO room `parcel:{parcelId}`.
- Dashboards + sender + receiver consume updates for map and ETA.

## 5) OTP, SLA, and Analytics

- Pickup OTP (sender-facing) and delivery OTP (receiver-facing) verification endpoint.
- SLA breach marker on parcels.
- KPI endpoint includes total/delivered/SLAs; extend for pincode-level trends, AI accuracy, and courier efficiency.

## 6) Monorepo Layout

- `backend/` - Express API with Mongo models and services.
- `ai-service/` - FastAPI AI service.
- `app-dashboard/` - React admin dashboard.
- `mobile-app/` - Expo role-based mobile app.
- `docker-compose.yml` - local orchestration.

## 7) Local Setup

### Backend
```bash
cd backend
npm install
npm run dev
```

### AI service
```bash
cd ai-service
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

### Dashboard
```bash
cd app-dashboard
npm install
npm run dev
```

### Mobile
```bash
cd mobile-app
npm install
npm start
```

## 8) Docker Deployment (local/prod baseline)

```bash
docker compose up --build
```

For production: place services behind API Gateway + load balancer, use managed MongoDB Atlas with sharding, Redis for caching/rate limiting, Kafka for event streaming, and Kubernetes HPA for horizontal scaling.

## 9) Recommended Production Hardening

- RBAC + refresh tokens + secret rotation.
- Idempotent scheduling and dispatch operations.
- Observability: OpenTelemetry traces + centralized logs + SLO dashboards.
- Data retention/TTL for high-volume tracking telemetry.
- Circuit breakers and retries between backend and AI service.
- Blue/green deploy strategy.
