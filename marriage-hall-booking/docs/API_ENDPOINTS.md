# REST API Documentation

Base URL: `http://localhost:8080/api/v1/hall-bookings`

## Login endpoint

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/auth/session` | Verify administrator credentials and return the signed-in username |

All `/api/**` endpoints require HTTP Basic authentication. For local demonstration, the default credentials are `admin` / `admin123`. Override them using `APP_ADMIN_USERNAME` and `APP_ADMIN_PASSWORD` environment variables before public cloud deployment. The frontend keeps the encoded credentials in session storage only until the browser tab/session is closed.

| Method | Endpoint | Purpose | Success status |
|---|---|---|---|
| POST | `/api/v1/hall-bookings` | Create a booking | 201 Created |
| GET | `/api/v1/hall-bookings` | List all bookings | 200 OK |
| GET | `/api/v1/hall-bookings/{id}` | Get one booking | 200 OK |
| PUT | `/api/v1/hall-bookings/{id}` | Update a booking | 200 OK |
| DELETE | `/api/v1/hall-bookings/{id}` | Delete/cancel a booking | 204 No Content |
| GET | `/api/v1/hall-bookings/reports/dates?start=YYYY-MM-DD&end=YYYY-MM-DD` | Filter by event date range | 200 OK |
| GET | `/api/v1/hall-bookings/reports/capacity?minCapacity=100` | Filter by minimum hall capacity | 200 OK |
| GET | `/api/v1/hall-bookings/reports/status?status=CONFIRMED` | Filter by booking status | 200 OK |

## Sample JSON request

```json
{
  "customerName": "AyeshaKhan",
  "hallName": "Royal Palace Hall",
  "eventDate": "2027-02-15",
  "hallCapacity": 500,
  "rentAmount": 75000.00,
  "bookingStatus": "CONFIRMED"
}
```

Allowed status values: `CONFIRMED`, `PENDING`, `CANCELLED`.

Validation rules: event date must be in the future; hall capacity must be greater than 50; rent must be greater than zero; customer and hall names are required. The same hall cannot have two non-cancelled bookings on the same date. A cancelled booking does not block that hall/date.

Errors return a JSON body with `status`, `error`, and `message` fields. Common status codes are 400 (invalid input/conflict), 404 (booking not found), 201 (created), 200 (successful read/update), and 204 (deleted).
