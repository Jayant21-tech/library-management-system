# Library Management System

A full-stack **Library Management System** built using **FastAPI**, **PostgreSQL**, and **Next.js** to manage books, members, and borrowing operations.

This project was developed as part of the **Neighborhood Library Service Take-Home Assignment**.

---

# Tech Stack

## Backend

- Python 3.11+
- FastAPI
- SQLAlchemy
- Alembic
- PostgreSQL
- Pydantic
- Uvicorn

## Frontend

- Next.js
- React
- TypeScript
- Axios
- Tailwind CSS

## DevOps

- Docker
- Docker Compose
- Git & GitHub

---

# Project Structure

```
library-management-system
│
├── backend
│   ├── alembic
│   ├── app
│   │   ├── api
│   │   ├── core
│   │   ├── db
│   │   ├── models
│   │   ├── repositories
│   │   ├── schemas
│   │   ├── services
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend
│   ├── app
│   ├── components
│   ├── services
│   ├── types
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

# Features

## Books

- Create Book
- View Books
- Update Book
- Delete Book

---

## Members

- Create Member
- View Members
- Update Member
- Delete Member

---

## Borrowing

- Borrow Book
- Return Book
- View Borrowing History
- Automatic Book Availability Update

---

## Additional Features

- REST APIs
- Swagger Documentation
- Centralized Logging
- Global Exception Handling
- Alembic Database Migration
- Layered Architecture
- Docker Support

---

# Database Design

The application uses PostgreSQL with the following entities:

## Books

- id
- title
- author
- isbn
- category
- published_year
- total_copies
- available_copies

---

## Members

- id
- membership_number
- full_name
- email
- phone
- address
- status

---

## Borrowings

- id
- member_id
- book_id
- borrow_date
- due_date
- return_date

Relationships

```
Member
   │
   │
Borrowing
   │
   │
Book
```

---

# Architecture

```
Next.js Frontend
        │
      Axios
        │
FastAPI REST APIs
        │
Service Layer
        │
Repository Layer
        │
SQLAlchemy ORM
        │
PostgreSQL
```

---

# Prerequisites

Install the following:

- Python 3.12+
- PostgreSQL
- Node.js 20+
- npm
- Docker (Optional)

---

# Backend Setup

Navigate to backend directory

```bash
cd backend
```

Create virtual environment

```bash
python -m venv venv
```

Activate virtual environment

Windows

```bash
venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

---

## Configure Environment

Create a `.env` file inside the backend directory.

Example:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/library_db
```

---

## Run Alembic Migration

```bash
alembic upgrade head
```

---

## Start Backend Server

```bash
uvicorn app.main:app --reload
```

Backend runs on

```
http://localhost:8000
```

Swagger Documentation

```
http://localhost:8000/docs
```

---

# Frontend Setup

Navigate to frontend

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run development server

```bash
npm run dev
```

Frontend runs on

```
http://localhost:3000
```

---

# Docker

Build and start services

```bash
docker-compose up --build
```

Stop services

```bash
docker-compose down
```

---

# REST API Endpoints

## Books

| Method | Endpoint |
|----------|----------------|
| GET | /books |
| GET | /books/{id} |
| POST | /books |
| PUT | /books/{id} |
| DELETE | /books/{id} |

---

## Members

| Method | Endpoint |
|----------|----------------|
| GET | /members |
| GET | /members/{id} |
| POST | /members |
| PUT | /members/{id} |
| DELETE | /members/{id} |

---

## Borrowings

| Method | Endpoint |
|----------|--------------------------|
| GET | /borrowings |
| GET | /borrowings/{id} |
| POST | /borrowings/borrow |
| POST | /borrowings/return |

---

## Health Check

```
GET /health
```

---

# Testing Workflow

1. Create Books
2. Create Members
3. Borrow a Book
4. Verify available copies decrease
5. Return the Book
6. Verify available copies increase
7. View Borrowing History

---

# Application Modules

- Dashboard
- Books Management
- Members Management
- Borrowing Management

---

# Future Enhancements

- JWT Authentication
- Role Based Access Control (RBAC)
- Pagination
- Search & Filtering
- Redis Caching
- Email Notifications
- Fine Management
- Overdue Tracking
- Dashboard Analytics

---

# Author

**Jayant Jadhav**

GitHub

https://github.com/Jayant21-tech

---

# 📄 License

This project was developed for educational and evaluation purposes as part of the Neighborhood Library Service Take-Home Assignment.