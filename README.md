# Hometails -
it is a website designed to adpot and gain information about pets  using html, css, javascript
# HomeTails Backend

Simple FastAPI backend with SQLite + SQLAlchemy.

## Setup

```bash
# From project root
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn backend:app --reload
```

- API runs at http://127.0.0.1:8000
- Interactive docs: http://127.0.0.1:8000/docs

## Endpoints

- GET `/pets` — list pets (optional `?type=Dog|Cat`)
- GET `/pets/{slug}` — get one pet
- POST `/favorites` — body `{ pet_slug, user_id? }`
- GET `/favorites` — list favorite pets for `user_id` (default `guest`)
- POST `/applications` — body `{ pet_slug, name, email, city, message? }`

## Notes

- DB file: `hometails.db` (auto-created). Seed pets are inserted on first run.
- CORS is enabled for all origins to allow the static pages to call the API during development.

