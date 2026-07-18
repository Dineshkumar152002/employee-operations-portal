# Employee Operations Portal

A RESTful backend application developed using **Node.js**, **Express.js**, and **MongoDB** for managing employee information.

This project demonstrates backend API development, RESTful architecture, request validation, centralized error handling, MongoDB integration, and containerization using **Docker** and **Docker Compose**.

The primary objective of this project is to strengthen backend development and DevOps fundamentals through hands-on implementation.

---

# Features

- Employee CRUD Operations
- RESTful API Design
- MongoDB Integration
- Request Validation
- Centralized Error Handling
- Docker Support
- Docker Compose Support
- Postman API Testing
- Environment Variable Configuration

---

# Tech Stack

## Backend

- Node.js
- Express.js

## Database

- MongoDB

## Containerization

- Docker
- Docker Compose

## API Development & Testing

- Postman
- Swagger / OpenAPI

## Version Control

- Git
- GitHub

---

# Project Structure

```text
employee-operations-portal/
│
├── config/
├── controllers/
├── data/
├── middleware/
├── models/
├── postman/
├── routes/
│
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

# Prerequisites

Before running this project, ensure you have installed:

- Node.js (v18 or later recommended)
- npm
- Docker Desktop
- Git

---

# Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/<your-github-username>/employee-operations-portal.git
```

## 2. Navigate to the Project

```bash
cd employee-operations-portal
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Configure Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

## 5. Start the Application

```bash
npm start
```

or

```bash
node server.js
```

---

# Running with Docker

## Build Docker Image

```bash
docker build -t employee-operations-portal .
```

## Run Docker Container

```bash
docker run -p 3000:3000 employee-operations-portal
```

---

# Running with Docker Compose

Start the application

```bash
docker compose up
```

Run in detached mode

```bash
docker compose up -d
```

Stop the application

```bash
docker compose down
```

---

# API Endpoints

| Method | Endpoint | Description |
|----------|----------------|-------------------------|
| GET | /employees | Retrieve all employees |
| GET | /employees/:id | Retrieve employee by ID |
| POST | /employees | Create a new employee |
| PUT | /employees/:id | Update employee details |
| DELETE | /employees/:id | Delete an employee |

---

# Testing

API testing can be performed using:

- Postman
- Swagger UI (if enabled)

---

# Future Enhancements

The following enhancements are planned as part of the project's DevOps learning journey:

- Kubernetes Deployment
- GitHub Actions CI/CD
- Argo CD GitOps
- Terraform
- Ansible Automation
- AWS Deployment
- Production-grade Logging
- Monitoring & Observability

---

# Learning Objectives

This project was built to gain practical experience in:

- Backend Development
- REST API Design
- Docker
- Docker Compose
- MongoDB
- Git & GitHub
- DevOps Best Practices

---

# Author

**Dineshkumar Saravanan**

Site Reliability Engineer | Aspiring DevOps Engineer

GitHub:
https://github.com/Dineshkumar152002
LinkedIn:
https://www.linkedin.com/in/dineshkumar-saravanan-97217a194
---

# License

This project is intended for learning and demonstration purposes.