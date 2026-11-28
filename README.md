# FormFlow – Full-Stack Form Submission Management System

FormFlow is a full-stack web application that allows users to submit information through a web form and enables the backend to manage those submissions through a RESTful API.

The project demonstrates backend development, database integration, frontend-to-backend communication, and Docker-based deployment.

## Features

- Submit form data through a web interface.
- Retrieve all submissions.
- Retrieve individual submissions by ID.
- Update existing submissions.
- Delete submissions using soft deletion.
- Validate incoming data.
- Handle errors with consistent API responses.
- Store submission data in PostgreSQL.
- Automatically maintain record update timestamps.
- Run the application using Docker Compose.
- Serve the frontend through Nginx with API reverse proxying.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript
- Fetch API

**Backend**
- Node.js
- Express.js
- Zod
- PostgreSQL
- pg

**DevOps and Infrastructure**
- Docker
- Docker Compose
- Nginx

## Application Architecture

The application uses three main services:

1. **Frontend:** Provides the form interface and communicates with the backend.
2. **Backend:** Handles HTTP requests, validation, application logic, and database operations.
3. **Database:** PostgreSQL stores form submissions.

Nginx serves the frontend and forwards API requests to the Express backend.

## Project Structure

```text
formflow/
├── backend/
│   ├── src/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── .env.example
├── database/
│   └── init.sql
├── frontend/
│   ├── css/
│   ├── js/
│   ├── index.html
│   ├── Dockerfile
│   ├── .dockerignore
│   └── nginx.conf
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Requirements

To run the application locally using Docker:

- Docker Desktop
- Docker Compose

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sammytextex/formflow.git
cd formflow
```

### 2. Configure environment variables

Create the required environment configuration using the example file:

```bash
cp backend/.env.example backend/.env
```

Configure the required values in `backend/.env` and the root `.env` file according to the application's configuration.

Do not commit real passwords, credentials, or environment secrets.

### 3. Start the application

```bash
docker compose up --build -d
```

### 4. Access the application

Open your browser and visit:

http://localhost:8080

### 5. Stop the application

```bash
docker compose down
```

The PostgreSQL database uses a persistent Docker volume to retain data across container restarts. Do not use `docker compose down -v` unless you intentionally want to remove the database volume.

## API Endpoints

The API base path is `/api/submissions`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/submissions` | Create a submission |
| GET | `/api/submissions` | Retrieve submissions |
| GET | `/api/submissions/:id` | Retrieve one submission |
| PUT | `/api/submissions/:id` | Replace/update a submission |
| PATCH | `/api/submissions/:id` | Partially update a submission |
| DELETE | `/api/submissions/:id` | Soft-delete a submission |

## Database

FormFlow uses PostgreSQL to store submission records.

The submissions table contains:

- `id`
- `name`
- `email`
- `message`
- `created_at`
- `updated_at`
- `deleted_at`

Soft-deleted submissions are retained in the database rather than permanently removed.

## Docker Services

Docker Compose orchestrates three services:

- **Frontend:** Nginx
- **Backend:** Node.js and Express
- **Database:** PostgreSQL

The services communicate through Docker networks, and PostgreSQL data is stored in a persistent named volume.

## Security and Best Practices

- Environment variables are used for configuration.
- Sensitive environment files are excluded from Git.
- SQL queries use parameterized statements.
- Request data is validated before database operations.
- Centralized error handling provides consistent responses.
- Database backups are excluded from the public repository.

## Author

**Samuel Okolie**

GitHub: https://github.com/sammytextex

## Project Purpose

FormFlow was developed as a practical backend engineering and DevOps project to demonstrate the integration of a REST API, relational database, frontend application, Docker, Docker Compose, and Nginx.
