# 📩 SMS Project (Full Stack Application)

A full-stack SMS management system built with a Java backend, frontend interface, and database integration.
This project demonstrates end-to-end development including API creation, UI integration, and database handling.

---

## 🚀 Features

- 📤 Send and manage SMS records
- 📋 View all messages
- 🔍 Search or filter messages
- ✏️ Update message details
- ❌ Delete messages
- 🌐 Full-stack integration (Frontend + Backend + Database)

---

## 🛠️ Tech Stack

### Backend
- Java
- Spring Boot
- REST API

### Frontend
- HTML
- CSS
- JavaScript

### Database
- MySQL (or your DB)
- SQL scripts (`schema.sql`)

### Tools
- Postman (API testing)
- Maven
- Docker
---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------------|------------------------|
| GET | /messages | Get all messages |
| GET | /messages/{id} | Get message by ID |
| POST | /messages | Send a new message |
| PUT | /messages/{id} | Update message |
| DELETE | /messages/{id} | Delete message |

---

## 📥 Sample Request

### ➤ Create Message

POST `/messages`

```json
{
"sender": "John",
"receiver": "Alice",
"content": "Hello, how are you?"
}
