# Digital Wallet & Payment Transaction System

A portfolio-grade simulated digital wallet and payment transaction system built with **FastAPI**, **PostgreSQL**, **React + TypeScript**, and **Docker**.

## Architecture

- **Backend**: FastAPI, SQLAlchemy 2, Alembic, PostgreSQL
- **Frontend**: React, TypeScript, Vite
- **Payments**: Provider adapter pattern (Mock / Sandbox + Stripe-compatible interface)
- **Infrastructure**: Docker Compose

## Quick Start

```bash
docker compose up --build
```
