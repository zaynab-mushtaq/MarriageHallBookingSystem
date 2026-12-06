# Marriage Hall Booking Management System

A full-stack mini-project developed according to **Project 7: Marriage Hall Booking Management System** in the supplied mini-project specifications.

## Technology used
- Java 17
- Spring Boot 3.3.5
- Spring Web (REST API)
- Spring Data JPA / Hibernate
- Embedded H2 file database
- HTML5, Bootstrap 5, CSS3 and Vanilla JavaScript (`fetch()`)
- Maven

## Features
- Add, view, edit and delete marriage hall bookings.
- Select the hall name from a dropdown list.
- Customer name validation is handled by JavaScript `addEventListener()` and validated again by Spring.
- Search bookings by event date range, minimum hall capacity and booking status.
- Validate required fields, future event date, capacity greater than 50 and rent greater than zero.
- Prevent double booking of the same hall on the same date. Cancelled bookings do not reserve a hall.
- Administrator login page protecting the booking interface and REST API.
- Booking reports for event date range, minimum capacity and booking status.
- Responsive Bootstrap interface with status labels and delete confirmation.
- Layered backend: REST Controller → Service → Spring Data JPA Repository → H2 database.

## Administrator login
The local demonstration login is:
- Username: `admin`
- Password: `admin123`

For deployment, set `APP_ADMIN_USERNAME` and `APP_ADMIN_PASSWORD` to your own strong credentials. Do not keep the demonstration password on a public deployment. The REST API is protected with Spring Security HTTP Basic authentication. The browser keeps the encoded credentials in `sessionStorage` for the current browser session.

The report filters are available after login: date range, minimum hall capacity and booking status.

## 1. Requirements
Install JDK 17 (or later compatible JDK) and Eclipse IDE with Maven support. MySQL installation is **not required**. Internet is required the first time Maven downloads dependencies and when the page loads Bootstrap from its CDN.

## 2. Database behaviour
This project uses **H2 in file mode** with Spring Data JPA.

- H2 runs inside the Spring Boot application; no separate database server is required.
- The database file is created automatically when the application starts.
- Hibernate/JPA creates or updates the `MarriageHallBookings` table from the `MarriageHallBooking` entity because `spring.jpa.hibernate.ddl-auto=update` is configured.
- By default, the database file is stored at `./data/marriagehall.mv.db` relative to the application's working directory.
- Records remain after a normal application restart because this is file-based H2, not in-memory H2.
- Do not delete the `data` folder or the `.mv.db` file if you want to keep local booking records.

The `DB_FILE_PATH` environment variable can override the database file location. Set it to a writable persistent storage path in the cloud.

## 3. Import into Eclipse
1. Extract the ZIP file.
2. Open Eclipse and choose **File → Import → Maven → Existing Maven Projects**.
3. Browse to the extracted `marriage-hall-booking` folder.
4. Select the project and click **Finish**.
5. Wait for Maven dependencies to finish downloading.
6. Open `MarriageHallBookingApplication.java` and choose **Run As → Java Application** (or Spring Boot App if Spring Tools is installed).

The application starts at `http://localhost:8080`.

## 4. Open the frontend
Visit `http://localhost:8080/` in a browser. Spring Boot serves `index.html` from `src/main/resources/static/`.

## 5. Test the REST API
Use the frontend or Postman. Endpoint details and a sample JSON payload are in [`docs/API_ENDPOINTS.md`](docs/API_ENDPOINTS.md).

Example booking date must be a future date. Example capacity: 500. Example rent: 75000.00.

## 6. Cloud deployment and persistent data
The application is configured to use the cloud platform's `PORT` environment variable for its HTTP port.

**Important:** A file-based H2 database only persists across deployments/restarts if its database file is stored on persistent disk storage provided by the hosting platform. The default `./data` directory may be temporary on some cloud hosts.

For a host that provides a persistent disk:
1. Attach a persistent disk to the service (for example, mounted at `/var/data`).
2. Add an environment variable:
   - `DB_FILE_PATH=/var/data/marriagehall`
3. Deploy the application. H2 will create/use `/var/data/marriagehall.mv.db`.

The mounted directory must be writable by the application. Do not use an ephemeral filesystem path if booking data must survive redeployments. Keep database files out of GitHub; `.gitignore` excludes them.

## 7. GitHub submission
From the project folder, run:

```bash
git init
git add .
git commit -m "Add marriage hall booking management system"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/marriage-hall-booking.git
git push -u origin main
```

Create the repository on GitHub first and replace the URL with your own repository URL. Never commit database files or secrets.

## 8. Demonstration checklist
- Show the home page and booking form.
- Add a booking with a future date, capacity above 50 and positive rent.
- Show the saved record in the table.
- Edit a booking and delete a booking.
- Demonstrate date-range, minimum-capacity and status reports.
- Try a customer name containing numbers, spaces or symbols, an invalid past date, capacity of 50 or less, zero rent, and a duplicate hall/date booking to show validation.
- Restart the application and confirm that file-based H2 records remain.
- Explain the Controller, Service, Repository, Entity, DTO, JPA and H2 database during viva.

## Project structure

```text
marriage-hall-booking/
├── pom.xml
├── README.md
├── database/schema.sql
├── docs/API_ENDPOINTS.md
└── src/main/
    ├── java/com/aiet/marriagehall/
    │   ├── MarriageHallBookingApplication.java
    │   ├── controller/MarriageHallController.java
    │   ├── dto/HallBookingDTO.java
    │   ├── entity/MarriageHallBooking.java
    │   ├── exception/...
    │   ├── repository/MarriageHallRepository.java
    │   └── service/MarriageHallService.java, MarriageHallServiceImpl.java
    └── resources/
        ├── application.properties
        └── static/index.html, css/style.css, js/app.js
```
