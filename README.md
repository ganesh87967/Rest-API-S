# Gym Exercise Library Management System

A full-stack web application designed to manage and organize a library of gym exercises. Users can add, view, update, delete, and search exercises through a simple and user-friendly interface.

## Project Overview

The Gym Exercise Library Management System helps users maintain an organized collection of exercises based on difficulty level, muscle group, and equipment.

The application uses a React frontend, a Spring Boot REST API backend, and a MySQL database.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Vite

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Maven
- REST API

### Database
- MySQL

### Development Tools
- Eclipse IDE
- Visual Studio Code (optional)
- Postman
- Git and GitHub

## Features

- **Add Exercises:** Add new exercises to the library.
- **View Exercises:** Display all available exercises.
- **Update Exercises:** Edit existing exercise information.
- **Delete Exercises:** Remove exercises from the library.
- **Search Exercises:** Search for exercises.
- **Difficulty Levels:** Categorize exercises as Beginner, Intermediate, or Advanced.
- **Muscle Group Filtering:** Organize exercises by muscle group.
- **Equipment Categories:** Categorize exercises based on equipment.
- **Dashboard:** View total exercise counts and difficulty-level statistics.

## Project Structure

```text
Rest-API-S/
│
├── gym-api/
│   └── Spring Boot Backend
│
├── gym-frontend/
│   └── React Frontend
│
├── .gitignore
└── README.md
```

## REST API Endpoints

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/exercises` | Retrieve all exercises |
| GET | `/api/exercises/{id}` | Retrieve an exercise by ID |
| POST | `/api/exercises` | Add a new exercise |
| PUT | `/api/exercises/{id}` | Update an exercise |
| DELETE | `/api/exercises/{id}` | Delete an exercise |

## Database Configuration

This project uses MySQL.

1. Install and start MySQL Server.
2. Create a database named `gym_db`.
3. Configure your database connection in the backend's `application.properties` file.
4. Provide your local database username and password.

Do not upload actual database passwords or other sensitive credentials to GitHub.

## How to Run the Project Locally

### 1. Start the Backend

1. Open the `gym-api` project in Eclipse.
2. Make sure MySQL Server is running.
3. Check your database configuration.
4. Run the main Spring Boot application class.
5. The backend will start at:

   `http://localhost:8080`

### 2. Start the Frontend

1. Open a terminal inside the `gym-frontend` folder.
2. Install the project dependencies:

```bash
npm install
```

3. Start the React development server:

```bash
npm run dev
```

4. Open the application in your browser:

   `http://localhost:5173`

## Application Architecture

The application follows a three-layer architecture:

- **Frontend:** React provides the user interface and communicates with the backend using Axios.
- **Backend:** Spring Boot exposes REST API endpoints and handles CRUD operations.
- **Database:** MySQL stores exercise information, accessed through Spring Data JPA.

## Project Purpose

This project was developed to gain practical experience in full-stack web development, REST API development, database integration, and connecting a React frontend with a Spring Boot backend.

## Author

**Ganesh**

GitHub: https://github.com/ganesh87967

Developed as a Full-Stack Development Project.
