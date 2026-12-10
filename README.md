# Daily Table

Daily Table is a responsive landing page and pilot order-request site for the weekday meal subscription described in the business plan.

The site supports English, Russian, and Kazakh, with plans for 1, 5, 10, or 20 weekdays. The one-day option has no subscription discount.

## Run locally

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). FastAPI serves the site and JSON API from the same process. Order requests are stored in `daily_table.db` in the project directory.

## API

- `GET /api/health` — service status
- `GET /api/menu` — current sample menu and allergen labels
- `GET /api/pricing` — plan prices, duration discounts, and delivery charges
- `POST /api/orders` — create a pilot-plan request
- `GET /docs` — interactive API documentation

The menu is illustrative. Replace the sample menu with approved recipes, ingredient lists, allergen data, and current availability before taking live orders. The form requests a plan and does not charge a customer.
