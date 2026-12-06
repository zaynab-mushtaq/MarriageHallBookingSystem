# Marriage Hall Booking Management System

A full-stack mini-project developed according to **Project 7: Marriage Hall Booking Management System** in the supplied mini-project specifications.

## Project Overview

The Marriage Hall Booking Management System is a web-based application developed to simplify and manage marriage hall booking operations. It allows users to add, view, update, delete, search and filter booking records through a user-friendly interface.

The application uses Spring Boot for backend processing, an embedded H2 database for storing booking records, and HTML, CSS, Bootstrap and JavaScript for the frontend.

## Live Website

**Live Application:** [Marriage Hall Booking Management System](https://marriagehallbookingsystem-production-d5ef96c7.up.railway.app/)

The application is deployed using Railway with persistent storage for booking records.

## Technology Used

- Java 17
- Spring Boot 3.3.5
- Spring Web (REST API)
- Spring Data JPA / Hibernate
- Embedded H2 file database
- HTML5, Bootstrap 5, CSS3 and Vanilla JavaScript (`fetch()`)
- Maven
- Railway (Cloud Deployment)

## Features

- Add, view, edit and delete marriage hall bookings.
- Select the hall name from a dropdown list.
- Customer name validation using JavaScript `addEventListener()` and Spring validation.
- Search bookings by event date range, minimum hall capacity and booking status.
- Validate required fields, future event date, capacity greater than 50 and rent greater than zero.
- Prevent double booking of the same hall on the same date.
- Cancelled bookings do not reserve a hall.
- Booking reports for event date range, minimum capacity and booking status.
- Responsive Bootstrap interface with status labels and delete confirmation.
- Layered backend architecture: REST Controller → Service → Spring Data JPA Repository → H2 Database.

## Booking Information Managed

The application maintains the following booking details:

- **Booking ID:** Unique identification number for each booking.
- **Customer Name:** Name of the person making the booking.
- **Hall Name:** Selected marriage hall.
- **Event Date:** Scheduled date of the event.
- **Hall Capacity:** Maximum number of people the hall can accommodate.
- **Rent Amount:** Amount charged for the hall.
- **Booking Status:** Current status of the booking.

## Validation Rules

The application applies validation to maintain correct booking information:

- All required fields must be filled.
- Customer name is validated using frontend JavaScript and backend validation.
- Event date must be in the future.
- Hall capacity must be greater than 50.
- Rent amount must be greater than 0.
- Booking status is required.
- The same hall cannot be booked for the same date.
- Cancelled bookings do not reserve the hall.

## Application Architecture

The application follows a layered architecture to separate responsibilities and make the project easier to maintain.

1. **Controller Layer:** Handles incoming HTTP requests and returns responses through REST API endpoints.
2. **Service Layer:** Contains the main business logic and booking validation.
3. **Repository Layer:** Uses Spring Data JPA to perform database operations.
4. **Entity Layer:** Defines the booking entity and its database mapping.
5. **DTO Layer:** Helps transfer booking data between different application layers.
6. **Exception Layer:** Handles application errors and exceptions.
7. **Frontend Layer:** Provides the user interface using HTML, CSS, Bootstrap and JavaScript.

## 1. Requirements

Install JDK 17 (or later compatible JDK) and Eclipse IDE with Maven support.

MySQL installation is **not required**, because the project uses an embedded H2 database.

Internet is required the first time Maven downloads dependencies and when the page loads Bootstrap from its CDN.

## 2. Database Behaviour

This project uses **H2 in file mode** with Spring Data JPA.

- H2 runs inside the Spring Boot application; no separate database server is required.
- The database file is created automatically when the application starts.
- Hibernate/JPA creates or updates the `MarriageHallBookings` table from the `MarriageHallBooking` entity because `spring.jpa.hibernate.ddl-auto=update` is configured.
- By default, the local database file is stored at `./data/marriagehall.mv.db` relative to the application's working directory.
- Records remain after a normal application restart because this is file-based H2, not in-memory H2.
- Do not delete the `data` folder or the `.mv.db` file if you want to keep local booking records.

The `DB_FILE_PATH` environment variable can override the database file location.

## 3. Import into Eclipse

1. Extract the project ZIP file.
2. Open Eclipse and choose **File → Import → Maven → Existing Maven Projects**.
3. Browse to the extracted `marriage-hall-booking` folder.
4. Select the project and click **Finish**.
5. Wait for Maven dependencies to finish downloading.
6. Open `MarriageHallBookingApplication.java` and choose **Run As → Java Application** (or Spring Boot App if Spring Tools is installed).

The application starts at:

`http://localhost:8080`

## 4. Open the Frontend

For local execution, visit:

`http://localhost:8080/`

Spring Boot serves `index.html` from `src/main/resources/static/`.

For the deployed application, visit:

[https://marriagehallbookingsystem-production-d5ef96c7.up.railway.app/](https://marriagehallbookingsystem-production-d5ef96c7.up.railway.app/)

## 5. REST API Endpoints

The application provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/hall-bookings` | Retrieve all bookings |
| POST | `/api/v1/hall-bookings` | Add a new booking |
| GET | `/api/v1/hall-bookings/{id}` | Retrieve a booking by ID |
| PUT | `/api/v1/hall-bookings/{id}` | Update an existing booking |
| DELETE | `/api/v1/hall-bookings/{id}` | Delete a booking |
| GET | `/api/v1/hall-bookings/reports/dates?start=...&end=...` | Generate report by event date range |
| GET | `/api/v1/hall-bookings/reports/capacity?minCapacity=...` | Generate report by minimum capacity |
| GET | `/api/v1/hall-bookings/reports/status?status=...` | Generate report by booking status |

Use the frontend or Postman to test the REST API.

For sample JSON requests and additional API details, refer to [`docs/API_ENDPOINTS.md`](docs/API_ENDPOINTS.md).

Example booking details:

- Event date: A future date
- Hall capacity: 500
- Rent: 50000.00

## 6. Cloud Deployment and Persistent Data

The application is deployed on **Railway**.

**Live URL:** [Marriage Hall Booking Management System](https://marriagehallbookingsystem-production-d5ef96c7.up.railway.app/)

The project uses an H2 file database. A persistent volume is configured in Railway to protect booking records from being lost during application restarts or redeployments.

### Railway Database Configuration

- Volume mount path: `/var/data`
- Environment variable: `DB_FILE_PATH`
- Database path: `/var/data/marriagehall`
- Database file: `/var/data/marriagehall.mv.db`

The mounted directory must be writable by the application.

**Important:** The database files are stored on Railway's persistent volume and should not be uploaded to GitHub. The `.gitignore` file excludes database files and other unnecessary generated files.

## 7. GitHub Repository

**GitHub Repository:** [MarriageHallBookingSystem](https://github.com/zaynab-mushtaq/MarriageHallBookingSystem)

The source code is maintained in GitHub and connected to Railway for deployment.

Never commit database files, passwords or other confidential information.

## 8. Demonstration Checklist

- Show the home page and booking form.
- Add a booking with a future date, capacity above 50 and positive rent.
- Show the saved record in the booking table.
- Edit a booking and delete a booking.
- Demonstrate date-range, minimum-capacity and status reports.
- Try invalid customer names, a past date, capacity of 50 or less, zero rent and duplicate hall/date bookings to demonstrate validation.
- Restart the deployed application and confirm that booking records remain saved.
- Explain Controller, Service, Repository, Entity, DTO, JPA and H2 database during the viva.

## 9. Project Structure

```text
marriage-hall-booking/
├── pom.xml
├── README.md
├── database/schema.sql
├── docs/
│   └── API_ENDPOINTS.md
└── src/main/
    ├── java/com/aiet/marriagehall/
    │   ├── MarriageHallBookingApplication.java
    │   ├── controller/
    │   ├── dto/
    │   ├── entity/
    │   ├── exception/
    │   ├── repository/
    │   └── service/
    └── resources/
        ├── application.properties
        └── static/
            ├── index.html
            ├── css/style.css
            └── js/app.js
```

## 10. Screenshots

### Home Page

![Home Page](screenshots/HomePage.png)

### Booking Form

![Booking Form](screenshots/BookingForm.png)

### Booking List

![Booking List](screenshots/BookingReports.png)

### Edit Booking

![Edit Booking](screenshots/EditBooking.png)

### Booking Reports

![Booking Reports](screenshots/SavedRecords.png)

## Future Enhancements

The following features can be considered for future development:

- User authentication and role-based access.
- Online payment integration.
- Email notifications for booking confirmations.
- Advanced booking analytics and reporting.
- Calendar-based booking availability.

## Author

**Zaynab Mushtaq**

Computer Science and Engineering  
Alva's Institute of Engineering and Technology

**GitHub:** [zaynab-mushtaq](https://github.com/zaynab-mushtaq)
