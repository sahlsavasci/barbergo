## BarberGo Frontend MVP

BarberGo is a clean, mobile-first booking frontend for customers who want to find barbers and reserve a haircut slot without waiting in line.

### MVP Features

- Authentication: login and register
- Home page with barber discovery and basic search
- Barber detail page with services, pricing, and booking flow
- My Bookings page with booking statuses
- API service layer using `axios`
- Auth/session state with `zustand`

### Project Structure

```bash
app/
  (auth)/
  (main)/
components/
lib/
services/
store/
styles/
```

### Environment

Create a local env file from the example:

```bash
cp .env.local.example .env.local
```

Set:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### API Endpoints Used

- `POST /auth/login`
- `POST /auth/register`
- `GET /barbers`
- `GET /barbers/:id`
- `POST /bookings`
- `GET /bookings`

### Run Locally

Install dependencies and start the app:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Notes

- This repo did not include a `docs/` API folder in the current workspace, so the integration layer is built from the endpoint contract in the PRD.
- The service layer includes tolerant response unwrapping so it can adapt to common backend payload wrappers such as `data`, `items`, `barbers`, and `bookings`.
# barbergo
