from __future__ import annotations

import re
import sqlite3
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field


BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
DATABASE_PATH = BASE_DIR / "daily_table.db"

MENU = [
    {
        "id": "market-bowl",
        "name": "Breakfast · Syrniki",
        "description": "Soft cottage cheese pancakes with sour cream and berry sauce.",
        "dietary": ["Breakfast", "Cottage cheese and berries"],
        "allergens": ["Dairy, eggs, gluten"],
        "color": "sage",
        "symbol": "01",
        "meal": "Завтрак",
        "image": "/img/syrniki-300x200.png",
    },
    {
        "id": "garden-plate",
        "name": "Lunch · Spaghetti Bolognese",
        "description": "Spaghetti with a hearty tomato and meat sauce.",
        "dietary": ["Lunch", "Hearty meal"],
        "allergens": ["Gluten"],
        "color": "orange",
        "symbol": "02",
        "meal": "Обед",
        "image": "/img/spagetti-boloneze-300x200.png",
    },
    {
        "id": "slow-lunch",
        "name": "Dinner · Chicken Noodle Soup",
        "description": "Light chicken broth with chicken, vegetables and noodles.",
        "dietary": ["Dinner", "Chicken and vegetables"],
        "allergens": ["Gluten"],
        "color": "pink",
        "symbol": "03",
        "meal": "Ужин",
        "image": "/img/kurinyj-sup-lapsha-300x200.png",
    },
]

PLANS = {
    "lunch": {"label": "Lunch", "daily_price": 3650},
    "full-ration": {"label": "Full day · 3 meals", "daily_price": 5200},
}
PLAN_DISCOUNTS = {1: 0.0, 5: 0.03, 10: 0.05, 20: 0.07}


def initialize_database() -> None:
    with sqlite3.connect(DATABASE_PATH) as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                phone TEXT NOT NULL,
                email TEXT NOT NULL,
                plan TEXT NOT NULL,
                weekdays INTEGER NOT NULL,
                delivery_zone TEXT NOT NULL,
                delivery_window TEXT NOT NULL,
                total_kzt INTEGER NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )


@asynccontextmanager
async def lifespan(_: FastAPI):
    initialize_database()
    yield


app = FastAPI(title="Daily Table API", version="1.0.0", lifespan=lifespan)
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
app.mount("/img", StaticFiles(directory=BASE_DIR / "img"), name="img")


class OrderRequest(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    phone: str = Field(min_length=7, max_length=24)
    email: str = Field(min_length=5, max_length=120)
    plan: Literal["lunch", "full-ration"]
    weekdays: Literal[1, 5, 10, 20]
    delivery_zone: Literal["central", "outer"]
    delivery_window: Literal["11:30–12:00", "12:00–12:30", "12:30–13:00"]


def calculate_total(plan: str, weekdays: int, delivery_zone: str) -> int:
    if plan not in PLANS or weekdays not in PLAN_DISCOUNTS:
        raise HTTPException(status_code=422, detail="Choose a valid plan and duration.")
    # Match the browser's conventional half-up rounding for displayed KZT totals.
    food_total = int(PLANS[plan]["daily_price"] * weekdays * (1 - PLAN_DISCOUNTS[weekdays]) + 0.5)
    delivery_total = 1100 * weekdays if delivery_zone == "outer" else 0
    return food_total + delivery_total


@app.get("/")
def home() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/api/menu")
def get_menu() -> list[dict]:
    return MENU


@app.get("/api/pricing")
def get_pricing() -> dict:
    return {
        "plans": PLANS,
        "discounts": {str(days): discount for days, discount in PLAN_DISCOUNTS.items()},
        "delivery": {"central": 0, "outer_per_drop": 1100},
        "currency": "KZT",
    }


@app.post("/api/orders", status_code=201)
def create_order(order: OrderRequest) -> dict:
    digits = "".join(character for character in order.phone if character.isdigit())
    if len(digits) < 7:
        raise HTTPException(status_code=422, detail="Enter a valid phone number.")
    if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", order.email.strip()):
        raise HTTPException(status_code=422, detail="Enter a valid email address.")

    total = calculate_total(order.plan, order.weekdays, order.delivery_zone)
    created_at = datetime.now(timezone.utc).isoformat()
    with sqlite3.connect(DATABASE_PATH) as connection:
        cursor = connection.execute(
            """INSERT INTO orders
            (name, phone, email, plan, weekdays, delivery_zone, delivery_window, total_kzt, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                order.name.strip(),
                order.phone.strip(),
                order.email.strip().lower(),
                order.plan,
                order.weekdays,
                order.delivery_zone,
                order.delivery_window,
                total,
                created_at,
            ),
        )
        order_id = cursor.lastrowid

    return {"id": order_id, "status": "received", "total_kzt": total}


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
