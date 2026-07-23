# 🎓 Student Management System

A full-stack web application for managing students, courses, and attendance — built end-to-end with a Spring Boot REST API, an Angular front end, and a MySQL database.

Built as a portfolio project to demonstrate practical full-stack development: REST API design, JWT authentication, relational data modeling, and a responsive Angular UI.

**Tech:** Java 21 · Spring Boot 3 · Spring Security (JWT) · Angular 18 · Angular Material · MySQL · Maven

---

## ✨ Features

- 🔐 **Authentication** — register/login with JWT, passwords hashed with BCrypt, role-based access (Admin / Student)
- 👨‍🎓 **Student management** — add, edit, delete, search, paginate, and sort student records
- 📚 **Course management** — create courses, assign multiple students to a course
- 📅 **Attendance tracking** — mark daily attendance, view monthly history, auto-calculated attendance percentage
- 📊 **Dashboard** — live stats: total students, total courses, today's present/absent, average attendance
- 📄 **API documentation** — interactive Swagger UI for every endpoint

---

## 🛠️ Tech Stack

**Backend**
- Java 21, Spring Boot 3.3
- Spring Web, Spring Data JPA (Hibernate), Spring Security
- JWT authentication (jjwt), Bean Validation, Lombok
- Maven, springdoc-openapi (Swagger UI)
- JUnit 5 + Mockito for unit testing

**Frontend**
- Angular 18 (standalone components)
- Angular Material, Bootstrap
- Reactive Forms, RxJS, HttpClient with a JWT interceptor + route guard

**Database**
- MySQL 8

---

## 🏗️ Architecture

```
Angular Frontend  ⇄  REST API (Spring Boot)  ⇄  MySQL Database
   localhost:4200        localhost:8080
```

```
├── backend/                     Spring Boot API (Maven)
│   └── src/main/java/com/sms/backend/
│       ├── controller/           REST endpoints
│       ├── service/               Business logic
│       ├── repository/          Spring Data JPA repositories
│       ├── entity/               JPA entities
│       ├── dto/                    Request / response objects
│       ├── security/            JWT filter, JwtUtil, UserDetailsService
│       ├── config/               Security & Swagger config, data seeder
│       └── exception/           Global exception handling
├── frontend/                    Angular app
│   └── src/app/
│       ├── core/                  services, guards, interceptors, models
│       └── features/            auth, dashboard, students, courses, attendance
├── database/schema.sql          Table definitions + sample data
└── postman/                     Postman collection for the API
```

---

## 🚀 Getting Started

### Prerequisites
- Java 21+, Maven
- Node.js 18+, npm
- MySQL 8 (or skip this — see the H2 option below)

### 1. Database
```bash
mysql -u root -p < database/schema.sql
```
Or run the backend with the `h2` profile for a zero-setup in-memory database:
```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=h2
```

### 2. Backend
```bash
cd backend
mvn spring-boot:run
```
- API: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

A default admin account is seeded on first startup:
```
email: admin@sms.com
password: Admin@123
```

### 3. Frontend
```bash
cd frontend
npm install
ng serve
```
App runs at `http://localhost:4200`.

### Or run everything with Docker
```bash
docker-compose up --build
```

---

## 📡 API Overview

| Module | Endpoints |
|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login` |
| Students | `GET/POST /api/students`, `GET/PUT/DELETE /api/students/{id}` |
| Courses | `GET/POST /api/courses`, `GET/PUT/DELETE /api/courses/{id}`, `POST /api/courses/{id}/assign-students` |
| Attendance | `POST /api/attendance`, `GET /api/attendance/student/{id}`, `/monthly`, `/percentage` |
| Dashboard | `GET /api/dashboard/stats` |

All endpoints except `/api/auth/**` require an `Authorization: Bearer <token>` header. Import [`postman/SMS-API.postman_collection.json`](./postman/SMS-API.postman_collection.json) to try it out.

---

## 📌 Notes

This project is a source-code portfolio piece — GitHub Pages can only serve static files, so it can't host the live backend or database. To see it running, clone the repo and follow the steps above, or deploy the backend to a Java-friendly host (Render, Railway) and the frontend to GitHub Pages.

---

## 👤 Author

**Dharshan**
Final-year B.Tech CSBS student | Java Full Stack Developer
[GitHub](https://github.com/dharshan-005-bit) · [LinkedIn](#)
