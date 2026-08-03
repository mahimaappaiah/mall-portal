# AXIONIX Smart Mall Captive WiFi & Brand Discovery Engine

A production-grade Node.js / Express backend with PostgreSQL (via Prisma ORM), automated network gateway middleware, personalized brand ranking engine, streaming QR code generation, guest check-in authentication, tenant inventory management, and telemetry dashboards.

## Features

- **Captive Portal Gateway (`/portal`):** White-themed luxury guest WiFi landing page inspired by Phoenix Marketcity, Lulu Mall, Apple, and Marriott guest WiFi portals. Includes guest check-in modal with automatic JWT generation.
- **Smart Brand Discovery Engine (`/discovery`):** White-themed store catalog featuring store tiering (Platinum, Gold, Silver, Basic), location floor maps, real-time activity ranking scores, category filtering, and instant QR code ordering popups.
- **Backend Architecture:**
  - Node.js 18+ & Express 4.x
  - PostgreSQL & Prisma ORM
  - JSON Web Tokens (JWT Auth)
  - ESP32 / Gateway Mock Middleware (302 redirects for unauthenticated protected traffic, probe telemetry logging)
  - Activity-Window Weighted Ranking Score Engine
  - Streaming PNG QR Code Generation (`/api/brands/:id/qr`)
  - Webhook Notification Fallback with exponential backoff & store retry queues
  - GDPR Data Anonymization Purge & Automated Database Backup Snapshot endpoints

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd server

# Install dependencies
npm install

# Set up environment variables
# Copy .env.example or configure .env:
# PORT=3000
# DATABASE_URL="postgresql://user:password@localhost:5432/mall_db?schema=public"
# JWT_SECRET="your-secret-key"

# Push database schema & seed initial brand data
npx prisma db push
node seed.js

# Start dev server
node index.js
```

### Verification & Testing Suite

Run the 17-point automated API test suite:

```bash
node verify_all_apis.js
```

Run the end-to-end portal check-in flow test:

```bash
node test_portal_flow.js
```

## API Endpoints Overview

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/register` | Register guest check-in profile | No |
| `POST` | `/api/auth/verify` | Issue JWT Bearer token | No |
| `GET`  | `/api/categories` | List store categories | No |
| `GET`  | `/api/brands` | Fetch ranked brand catalog | Yes (JWT) |
| `GET`  | `/api/brands/:id` | Fetch brand details | Yes (JWT) |
| `GET`  | `/api/brands/:id/qr` | Stream QR Code PNG | No |
| `POST` | `/api/orders` | Create store order & update ranking score | Yes (JWT) |
| `POST` | `/api/reservations` | Book table reservation | Yes (JWT) |
| `POST` | `/api/tenant/inventory/update` | Update store offer / inventory | Yes (JWT) |
| `GET`  | `/api/tenant/orders` | View store order queue | Yes (JWT) |
| `GET`  | `/api/dashboard/mall` | Mall operator analytics dashboard | Yes (JWT) |
| `GET`  | `/api/dashboard/store/:id` | Individual store analytics | Yes (JWT) |
| `DELETE` | `/api/user/data` | GDPR user data anonymization | Yes (JWT) |
| `POST` | `/api/admin/backup` | Create database snapshot backup | Yes (JWT) |

## License

ISC
