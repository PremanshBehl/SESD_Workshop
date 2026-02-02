# Student Management System Backend (TypeScript)

This is a RESTful API for a Student Management System built with Node.js, Express, and MongoDB, now migrated to **TypeScript**. It follows Object-Oriented Programming (OOP) principles and implements a layered architecture (Controller-Service-Repository).

## Features

- **CRUD Operations**: Create, Read, Update, Delete students.
- **Advanced Query Features**:
  - Search (by name, email, course)
  - Filtering
  - Sorting
  - Pagination
- **Authentication**: JWT-based authentication middleware (Bonus).
- **Architecture**: Clean OOP structure (Controllers -> Services -> Repositories).
- **Type Safety**: Full TypeScript implementation with interfaces and strict typing.

## Tech Stack

- Node.js & Express.js
- TypeScript
- Mongoose (MongoDB)
- JWT (JSON Web Tokens)

## Project Structure

```
src/
  ├── config/         # Database connection
  ├── controllers/    # Request handlers (Class-based)
  ├── services/       # Business logic (Class-based)
  ├── repositories/   # Database interactions (Class-based)
  ├── models/         # Mongoose schemas & Interfaces
  ├── routes/         # Route definitions
  ├── middlewares/    # Authentication & Middleware
  ├── utils/          # Helper classes (APIFeatures)
  ├── app.ts          # App setup
  └── server.ts       # Entry point
```

## Setup & Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in the root directory:
    ```env
    PORT=3000
    MONGO_URI=mongodb://localhost:27017/sesd-crud
    JWT_SECRET=your_jwt_secret
    ```

3.  **Run Locally (Development)**:
    ```bash
    npm run dev
    ```

4.  **Build & Start (Production)**:
    ```bash
    npm run build
    npm start
    ```

## Verification

Run the verification script to test CRUD operations:
```bash
node verify.js
```
