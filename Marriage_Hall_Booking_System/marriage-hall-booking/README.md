# Marriage Hall Booking Management System

A full-stack mini-project developed according to **Project 7: Marriage Hall Booking Management System** in the supplied mini-project specifications.

## Technology used
- Java 17
- Spring Boot 3.3.5
- Spring Web (REST API)
- Spring Data JPA / Hibernate
- MySQL
- HTML5, Bootstrap 5, CSS3 and Vanilla JavaScript (`fetch()`)
- Maven

## Features
- Add, view, edit and delete marriage hall bookings.
- Search bookings by event date range, minimum hall capacity and booking status.
- Validate required fields, future event date, capacity greater than 50 and rent greater than zero.
- Prevent double booking of the same hall on the same date. Cancelled bookings do not reserve a hall.
- Responsive Bootstrap interface with status labels and confirmation before deletion.
- Layered backend: REST Controller → Service → Spring Data JPA Repository → MySQL.

## 1. Requirements
Install JDK 17 (or later compatible JDK), MySQL Server, and Eclipse IDE with Spring Tools / Maven support. Internet is required the first time Maven downloads dependencies and when the page loads Bootstrap from its CDN.

## 2. Create the database
Option A: Run `database/schema.sql` in MySQL Workbench.

Option B: The JDBC URL is configured with `createDatabaseIfNotExist=true`, so MySQL can create the database automatically when the configured user has permission. Hibernate creates/updates the table.

Database name: `marriage_hall_db`  
Table name: `MarriageHallBookings`

## 3. Configure MySQL password
Open `src/main/resources/application.properties` and replace:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

with the username and password configured on your own MySQL installation. Do not upload a real database password to GitHub. For a public repository, use environment variables or a local uncommitted configuration.

## 4. Import into Eclipse
1. Extract the ZIP file.
2. Open Eclipse and choose **File → Import → Maven → Existing Maven Projects**.
3. Browse to the extracted `marriage-hall-booking` folder.
4. Select the project and click **Finish**.
5. Wait for Maven dependencies to finish downloading.
6. Ensure MySQL is running and the database credentials are correct.
7. Open `MarriageHallBookingApplication.java` and choose **Run As → Java Application** (or Spring Boot App if Spring Tools is installed).

The application starts at `http://localhost:8080`.

## 5. Open the frontend
Visit `http://localhost:8080/` in a browser. Spring Boot serves `index.html` from `src/main/resources/static/`.

## 6. Test the REST API
Use the frontend or Postman. Endpoint details and a sample JSON payload are in [`docs/API_ENDPOINTS.md`](docs/API_ENDPOINTS.md).

Example booking date must be a future date. Example capacity: 500. Example rent: 75000.00.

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

Create the repository on GitHub first and replace the URL with your own repository URL. Add the GitHub repository link to your college assignment. Never commit your actual MySQL password.

## 8. Demonstration checklist
- Show the home page and booking form.
- Add a booking with a future date, capacity above 50 and positive rent.
- Show the saved record in the table and in MySQL Workbench.
- Edit a booking and delete/cancel a booking.
- Demonstrate date-range, minimum-capacity and status reports.
- Try an invalid past date, capacity of 50 or less, zero rent, and a duplicate hall/date booking to show validation.
- Explain the Controller, Service, Repository, Entity, DTO and database table during viva.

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
